import { auth, currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { getCloudflareEnv, getDb } from "@/db";
import { volunteers } from "@/db/schema";

export type VolunteerContext =
  | { status: "unauthenticated" }
  | {
      status: "authenticated";
      clerkUserId: string;
      email: string;
      name: string | null;
      isBootstrapAdmin: boolean;
      volunteer: typeof volunteers.$inferSelect | null;
      isAdmin: boolean;
    };

export async function getVolunteerContext(): Promise<VolunteerContext> {
  try {
    const { userId } = await auth();
    if (!userId) return { status: "unauthenticated" };

    const clerkUser = await currentUser();
    const primaryEmail =
      clerkUser?.emailAddresses
        .find((e) => e.id === clerkUser.primaryEmailAddressId)
        ?.emailAddress.toLowerCase() ??
      clerkUser?.emailAddresses[0]?.emailAddress.toLowerCase() ??
      "";

    const fullName =
      [clerkUser?.firstName, clerkUser?.lastName].filter(Boolean).join(" ").trim() ||
      clerkUser?.username ||
      null;

    const env = await getCloudflareEnv();
    const bootstrapEmail = env.ADMIN_BOOTSTRAP_EMAIL?.trim().toLowerCase() || "";
    const isBootstrapAdmin = Boolean(bootstrapEmail && primaryEmail === bootstrapEmail);

    const db = await getDb();
    let volunteer =
      (await db
        .select()
        .from(volunteers)
        .where(eq(volunteers.clerkUserId, userId))
        .get()) ?? null;

    if (!volunteer && primaryEmail) {
      const byEmail = await db
        .select()
        .from(volunteers)
        .where(eq(volunteers.email, primaryEmail))
        .get();
      if (byEmail && !byEmail.clerkUserId) {
        await db
          .update(volunteers)
          .set({ clerkUserId: userId, updatedAt: Date.now() })
          .where(eq(volunteers.id, byEmail.id));
        volunteer = { ...byEmail, clerkUserId: userId };
      }
    }

    const isAdmin = isBootstrapAdmin || volunteer?.role === "admin";

    return {
      status: "authenticated",
      clerkUserId: userId,
      email: primaryEmail,
      name: fullName,
      isBootstrapAdmin,
      volunteer,
      isAdmin,
    };
  } catch (err) {
    console.error("getVolunteerContext error:", err);
    return { status: "unauthenticated" };
  }
}
