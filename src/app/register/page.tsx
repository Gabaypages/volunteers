import { PortalFooter } from "@/components/PortalFooter";
import { PortalHeader } from "@/components/PortalHeader";
import { RegisterWizardClient } from "@/components/RegisterWizardClient";
import { getVolunteerContext } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function RegisterPage() {
  const ctx = await getVolunteerContext();
  const isAdmin = ctx.status === "authenticated" && ctx.isAdmin;

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <PortalHeader isAdmin={isAdmin} />
      <main style={{ flex: 1, padding: "3rem 0" }}>
        <RegisterWizardClient
          initialEmail={ctx.status === "authenticated" ? ctx.email : ""}
          initialName={ctx.status === "authenticated" ? ctx.name : null}
          initialVolunteer={ctx.status === "authenticated" ? ctx.volunteer : null}
        />
      </main>
      <PortalFooter />
    </div>
  );
}
