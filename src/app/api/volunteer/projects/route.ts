import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { projects } from "@/db/schema";
import { getVolunteerContext } from "@/lib/auth";

const createProjectSchema = z.object({
  name: z.string().trim().min(3).max(120),
  category: z.enum(["lgu_portal", "civic_tool", "research"]),
  municipality: z.string().trim().min(2).max(120),
  url: z.string().trim().url("Enter a valid https:// URL"),
  repoUrl: z.string().trim().url().optional().or(z.literal("")),
  summary: z.string().trim().min(10).max(500),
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

  const parsed = createProjectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid project" },
      { status: 400 }
    );
  }

  const db = await getDb();
  const slugBase = parsed.data.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const id = crypto.randomUUID();
  const slug = `${slugBase}-${id.slice(0, 6)}`;

  await db.insert(projects).values({
    id,
    slug,
    name: parsed.data.name,
    category: parsed.data.category,
    municipality: parsed.data.municipality,
    url: parsed.data.url,
    repoUrl: parsed.data.repoUrl || null,
    summary: parsed.data.summary,
    maintainersJson: JSON.stringify([
      {
        name: ctx.volunteer?.fullName || ctx.name || "Pangasinan Volunteer",
        handle: ctx.volunteer?.memberCode || "Chapter Member",
      },
    ]),
    status: "live",
    createdAt: Date.now(),
  });

  return NextResponse.json({ ok: true, id, slug }, { status: 201 });
}
