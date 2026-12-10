import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { opportunities, opportunityInterests } from "@/db/schema";
import { ensureSeeded } from "@/lib/seed";

const interestSchema = z.object({
  opportunityId: z.string().min(1),
  name: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().email("Valid email required").max(200),
  municipality: z.string().trim().max(120).optional(),
  note: z.string().trim().min(5, "Please share a short note").max(2000),
});

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim().toLowerCase() || "";
  const type = searchParams.get("type")?.trim() || "";

  const db = await getDb();
  await ensureSeeded(db);

  const rows = await db
    .select()
    .from(opportunities)
    .where(eq(opportunities.status, "open"))
    .orderBy(desc(opportunities.createdAt))
    .all();

  const filtered = rows.filter((o) => {
    if (type && type !== "all" && o.callType !== type) return false;
    if (!q) return true;
    const skills = (JSON.parse(o.skillsJson) as string[]).join(" ").toLowerCase();
    return (
      o.title.toLowerCase().includes(q) ||
      o.municipality.toLowerCase().includes(q) ||
      o.roleTag.toLowerCase().includes(q) ||
      o.description.toLowerCase().includes(q) ||
      skills.includes(q)
    );
  });

  return NextResponse.json({ opportunities: filtered });
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = interestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid submission" },
      { status: 400 }
    );
  }

  const db = await getDb();
  const opp = await db
    .select()
    .from(opportunities)
    .where(eq(opportunities.id, parsed.data.opportunityId))
    .get();
  if (!opp) {
    return NextResponse.json({ error: "Opportunity not found" }, { status: 404 });
  }

  await db.insert(opportunityInterests).values({
    id: crypto.randomUUID(),
    opportunityId: opp.id,
    name: parsed.data.name,
    email: parsed.data.email.toLowerCase(),
    municipality: parsed.data.municipality || null,
    note: parsed.data.note,
    createdAt: Date.now(),
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}
