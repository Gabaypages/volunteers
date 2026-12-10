import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { volunteers } from "@/db/schema";
import { ensureSeeded } from "@/lib/seed";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim().toLowerCase() || "";
  const role = searchParams.get("role")?.trim() || "";

  const db = await getDb();
  await ensureSeeded(db);

  const rows = await db
    .select({
      id: volunteers.id,
      memberCode: volunteers.memberCode,
      fullName: volunteers.fullName,
      municipality: volunteers.municipality,
      primaryRole: volunteers.primaryRole,
      secondaryRole: volunteers.secondaryRole,
      skillsJson: volunteers.skillsJson,
      bio: volunteers.bio,
      githubUrl: volunteers.githubUrl,
      joinedYear: volunteers.joinedYear,
    })
    .from(volunteers)
    .where(eq(volunteers.status, "approved"))
    .orderBy(desc(volunteers.createdAt))
    .all();

  const filtered = rows.filter((v) => {
    if (role && role !== "All" && v.primaryRole !== role && v.secondaryRole !== role) {
      return false;
    }
    if (!q) return true;
    const skills = (JSON.parse(v.skillsJson) as string[]).join(" ").toLowerCase();
    return (
      v.fullName.toLowerCase().includes(q) ||
      v.municipality.toLowerCase().includes(q) ||
      v.primaryRole.toLowerCase().includes(q) ||
      (v.secondaryRole?.toLowerCase().includes(q) ?? false) ||
      skills.includes(q)
    );
  });

  return NextResponse.json({ volunteers: filtered });
}
