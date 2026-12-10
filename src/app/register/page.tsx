import type { Metadata } from "next";
import { PortalFooter } from "@/components/PortalFooter";
import { PortalHeader } from "@/components/PortalHeader";
import { RegisterWizardClient } from "@/components/RegisterWizardClient";
import { getVolunteerContext } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Apply for Membership",
  robots: { index: false, follow: false },
};

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ role?: string }>;
}) {
  const [{ role }, ctx] = await Promise.all([searchParams, getVolunteerContext()]);
  const isAdmin = ctx.status === "authenticated" && ctx.isAdmin;

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <PortalHeader isAdmin={isAdmin} />
      <main style={{ flex: 1, padding: "3rem 0" }}>
        <RegisterWizardClient
          initialEmail={ctx.status === "authenticated" ? ctx.email : ""}
          initialName={ctx.status === "authenticated" ? ctx.name : null}
          initialVolunteer={ctx.status === "authenticated" ? ctx.volunteer : null}
          initialRole={role ?? null}
        />
      </main>
      <PortalFooter />
    </div>
  );
}
