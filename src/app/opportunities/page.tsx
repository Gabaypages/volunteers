import type { Metadata } from "next";
import { OpportunitiesBoardClient } from "@/components/OpportunitiesBoardClient";
import { PortalFooter } from "@/components/PortalFooter";
import { PortalHeader } from "@/components/PortalHeader";
import { getVolunteerContext } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Open Calls & Opportunities",
  description:
    "Browse active volunteer roles, LGU portal needs, good first tasks, and meetup venue calls across Pangasinan.",
  alternates: { canonical: "/opportunities" },
};

export default async function OpportunitiesPage() {
  const ctx = await getVolunteerContext();
  const isAdmin = ctx.status === "authenticated" && ctx.isAdmin;

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <PortalHeader isAdmin={isAdmin} />
      <main style={{ flex: 1, padding: "2.5rem 0" }}>
        <OpportunitiesBoardClient isSignedIn={ctx.status === "authenticated"} />
      </main>
      <PortalFooter />
    </div>
  );
}
