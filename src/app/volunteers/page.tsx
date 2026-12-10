import { PortalFooter } from "@/components/PortalFooter";
import { PortalHeader } from "@/components/PortalHeader";
import { VolunteersDirectoryClient } from "@/components/VolunteersDirectoryClient";
import { getVolunteerContext } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function VolunteersPage() {
  const ctx = await getVolunteerContext();
  const isAdmin = ctx.status === "authenticated" && ctx.isAdmin;

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <PortalHeader isAdmin={isAdmin} />
      <main style={{ flex: 1, padding: "2.5rem 0" }}>
        <VolunteersDirectoryClient />
      </main>
      <PortalFooter />
    </div>
  );
}
