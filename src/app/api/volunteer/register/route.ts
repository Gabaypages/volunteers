import { NextResponse } from "next/server";
import { eq, sql } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { volunteers } from "@/db/schema";
import { getVolunteerContext } from "@/lib/auth";

const registerSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  municipality: z.string().trim().min(2, "Select your Pangasinan LGU").max(120),
  primaryRole: z.string().trim().min(2, "Primary role is required").max(120),
  secondaryRole: z.string().trim().max(120).optional().nullable(),
  experienceLevel: z.enum(["beginner", "intermediate", "experienced"]),
  skills: z.array(z.string().trim().min(1).max(60)).min(1, "Add at least one skill").max(15),
  bio: z.string().trim().max(600).optional().nullable(),
  githubUrl: z.string().trim().max(300).optional().nullable(),
  linkedinUrl: z.string().trim().max(300).optional().nullable(),
  portfolioUrl: z.string().trim().max(300).optional().nullable(),
});

export async function GET() {
  const ctx = await getVolunteerContext();
  if (ctx.status !== "authenticated") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({
    email: ctx.email,
    name: ctx.name,
    isAdmin: ctx.isAdmin,
    volunteer: ctx.volunteer,
  });
}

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

  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid application" },
      { status: 400 }
    );
  }

  const db = await getDb();
  const now = Date.now();
  const data = parsed.data;

  if (ctx.volunteer) {
    await db
      .update(volunteers)
      .set({
        fullName: data.fullName,
        municipality: data.municipality,
        primaryRole: data.primaryRole,
        secondaryRole: data.secondaryRole || null,
        experienceLevel: data.experienceLevel,
        skillsJson: JSON.stringify(data.skills),
        bio: data.bio || null,
        githubUrl: data.githubUrl || null,
        linkedinUrl: data.linkedinUrl || null,
        portfolioUrl: data.portfolioUrl || null,
        updatedAt: now,
      })
      .where(eq(volunteers.id, ctx.volunteer.id));

    const updated = await db
      .select()
      .from(volunteers)
      .where(eq(volunteers.id, ctx.volunteer.id))
      .get();
    return NextResponse.json({ volunteer: updated });
  }

  const countRow = await db
    .select({ count: sql<number>`count(*)` })
    .from(volunteers)
    .get();
  const nextNum = (countRow?.count ?? 0) + 1;
  const year = new Date().getFullYear();
  const memberCode = `BP-${year}-${String(nextNum).padStart(3, "0")}`;

  const id = crypto.randomUUID();
  await db.insert(volunteers).values({
    id,
    clerkUserId: ctx.clerkUserId,
    memberCode,
    fullName: data.fullName,
    email: ctx.email,
    municipality: data.municipality,
    primaryRole: data.primaryRole,
    secondaryRole: data.secondaryRole || null,
    experienceLevel: data.experienceLevel,
    skillsJson: JSON.stringify(data.skills),
    bio: data.bio || null,
    githubUrl: data.githubUrl || null,
    linkedinUrl: data.linkedinUrl || null,
    portfolioUrl: data.portfolioUrl || null,
    status: ctx.isBootstrapAdmin ? "approved" : "pending",
    role: ctx.isBootstrapAdmin ? "admin" : "member",
    joinedYear: year,
    createdAt: now,
    updatedAt: now,
  });

  const created = await db.select().from(volunteers).where(eq(volunteers.id, id)).get();
  return NextResponse.json({ volunteer: created }, { status: 201 });
}
