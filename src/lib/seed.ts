import { sql } from "drizzle-orm";
import type { DrizzleD1Database } from "drizzle-orm/d1";
import * as schema from "@/db/schema";
import { opportunities, projects, volunteers } from "@/db/schema";
import {
  SEED_OPPORTUNITIES,
  SEED_PROJECTS,
  SEED_VOLUNTEERS,
} from "./pangasinan-data";

export async function ensureSeeded(db: DrizzleD1Database<typeof schema>) {
  const existing = await db
    .select({ count: sql<number>`count(*)` })
    .from(projects)
    .get();

  if ((existing?.count ?? 0) > 0) return;

  const now = Date.now();

  for (const p of SEED_PROJECTS) {
    await db
      .insert(projects)
      .values({
        ...p,
        createdAt: now,
      })
      .onConflictDoNothing();
  }

  for (const v of SEED_VOLUNTEERS) {
    await db
      .insert(volunteers)
      .values({
        ...v,
        clerkUserId: null,
        linkedinUrl: null,
        portfolioUrl: null,
        createdAt: now,
        updatedAt: now,
      })
      .onConflictDoNothing();
  }

  for (const o of SEED_OPPORTUNITIES) {
    await db
      .insert(opportunities)
      .values({
        ...o,
        createdByVolunteerId: "vol_seed_1",
        createdAt: now,
      })
      .onConflictDoNothing();
  }
}
