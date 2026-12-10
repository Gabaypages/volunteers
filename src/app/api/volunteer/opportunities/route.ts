import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { opportunities } from "@/db/schema";
import { getVolunteerContext } from "@/lib/auth";

const createOppSchema = z.object({
  title: z.string().trim().min(4).max(160),
  callType: z.enum(["volunteer", "venue_resource", "good_first_task"]),
  municipality: z.string().trim().min(2).max(120),
  roleTag: z.string().trim().min(2).max(100),
  commitment: z.string().trim().min(2).max(60),
  description: z.string().trim().min(10).max(2000),
  skills: z.array(z.string().trim().min(1).max(50)).max(10).default([]),
  contactEmail: z.string().trim().email().optional().or(z.literal("")),
});

export async function POST(req: Request) {
  const ctx = await getVolunteerContext();
  if (ctx.status !== "authenticated") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = createOppSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid request" },
      { status: 400 }
    );
  }

  const db = await getDb();
  const id = crypto.randomUUID();
  await db.insert(opportunities).values({
    id,
    title: parsed.data.title,
    callType: parsed.data.callType,
    municipality: parsed.data.municipality,
    roleTag: parsed.data.roleTag,
    commitment: parsed.data.commitment,
    description: parsed.data.description,
    skillsJson: JSON.stringify(parsed.data.skills),
    projectSlug: "betterpangasinan-org",
    contactEmail: parsed.data.contactEmail || ctx.email || "support@betterpangasinan.org",
    createdByVolunteerId: ctx.volunteer?.id ?? ctx.clerkUserId,
    status: "open",
    createdAt: Date.now(),
  });

  return NextResponse.json({ ok: true, id }, { status: 201 });
}
