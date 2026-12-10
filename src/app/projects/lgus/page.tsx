import type { Metadata } from "next";
import { PortalFooter } from "@/components/PortalFooter";
import { PortalHeader } from "@/components/PortalHeader";
import { ProjectsDirectoryClient } from "@/components/ProjectsDirectoryClient";
import { getVolunteerContext } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pangasinan LGU Portals",
  description:
    "Explore live Better LGU transparency portals across Pangasinan and open municipalities ready for adoption.",
  alternates: { canonical: "/projects/lgus" },
};

export default async function LguPortalsPage() {
  const ctx = await getVolunteerContext();
  const isAdmin = ctx.status === "authenticated" && ctx.isAdmin;

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <PortalHeader isAdmin={isAdmin} />
      <main style={{ flex: 1, padding: "2.5rem 0" }}>
        <ProjectsDirectoryClient
          initialTab="lgus"
          isSignedIn={ctx.status === "authenticated"}
        />
      </main>
      <PortalFooter />
    </div>
  );
}
