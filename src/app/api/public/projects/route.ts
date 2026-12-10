import { NextResponse } from "next/server";
import { desc } from "drizzle-orm";
import { getDb } from "@/db";
import { projects } from "@/db/schema";
import { ensureSeeded } from "@/lib/seed";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category")?.trim() || "";
  const q = searchParams.get("q")?.trim().toLowerCase() || "";

  const db = await getDb();
  await ensureSeeded(db);

  const rows = await db
    .select()
    .from(projects)
    .orderBy(desc(projects.createdAt))
    .all();

  const filtered = rows.filter((p) => {
    if (category && category !== "all" && p.category !== category) return false;
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.municipality.toLowerCase().includes(q) ||
      p.url.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.maintainersJson.toLowerCase().includes(q)
    );
  });

  return NextResponse.json({ projects: filtered });
}
