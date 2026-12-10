import type { Metadata } from "next";
import { PortalFooter } from "@/components/PortalFooter";
import { PortalHeader } from "@/components/PortalHeader";
import { ProjectsDirectoryClient } from "@/components/ProjectsDirectoryClient";
import { getVolunteerContext } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pangasinan Projects",
  description:
    "Open-source civic tools, webmail, and transparency portals built by Pangasinan chapter volunteers.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const ctx = await getVolunteerContext();
  const isAdmin = ctx.status === "authenticated" && ctx.isAdmin;

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <PortalHeader isAdmin={isAdmin} />
      <main style={{ flex: 1, padding: "2.5rem 0" }}>
        <ProjectsDirectoryClient
          initialTab="community"
          isSignedIn={ctx.status === "authenticated"}
        />
      </main>
      <PortalFooter />
    </div>
  );
}
