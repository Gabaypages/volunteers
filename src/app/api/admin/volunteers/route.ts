import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { opportunityInterests, volunteers } from "@/db/schema";
import { getVolunteerContext } from "@/lib/auth";
import { ensureSeeded } from "@/lib/seed";

const patchSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["pending", "approved", "rejected"]).optional(),
  role: z.enum(["admin", "member"]).optional(),
});

export async function GET() {
  const ctx = await getVolunteerContext();
  if (ctx.status !== "authenticated" || !ctx.isAdmin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const db = await getDb();
  await ensureSeeded(db);

  const [allVolunteers, interests] = await Promise.all([
    db.select().from(volunteers).orderBy(desc(volunteers.createdAt)).all(),
    db
      .select()
      .from(opportunityInterests)
      .orderBy(desc(opportunityInterests.createdAt))
      .all(),
  ]);

  return NextResponse.json({ volunteers: allVolunteers, interests });
}

export async function PATCH(req: Request) {
  const ctx = await getVolunteerContext();
  if (ctx.status !== "authenticated" || !ctx.isAdmin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const db = await getDb();
  const updates: Partial<typeof volunteers.$inferInsert> = {
    updatedAt: Date.now(),
  };
  if (parsed.data.status) updates.status = parsed.data.status;
  if (parsed.data.role) updates.role = parsed.data.role;

  await db
    .update(volunteers)
    .set(updates)
    .where(eq(volunteers.id, parsed.data.id));

  return NextResponse.json({ ok: true });
}
