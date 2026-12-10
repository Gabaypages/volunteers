import { getCloudflareContext } from "@opennextjs/cloudflare";
import { drizzle } from "drizzle-orm/d1";
import * as schema from "./schema";

export interface CloudflareEnv {
  DB: D1Database;
  ADMIN_BOOTSTRAP_EMAIL?: string;
}

export async function getCloudflareEnv(): Promise<CloudflareEnv> {
  const { env } = await getCloudflareContext({ async: true });
  return env as unknown as CloudflareEnv;
}

export async function getDb() {
  const env = await getCloudflareEnv();
  return drizzle(env.DB, { schema });
}
