import type { Metadata } from "next";
import { PortalFooter } from "@/components/PortalFooter";
import { PortalHeader } from "@/components/PortalHeader";
import { getVolunteerContext } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Terms of Participation",
  description: "Participation terms for Better Pangasinan Volunteers.",
  alternates: { canonical: "/terms" },
};

export default async function TermsPage() {
  const ctx = await getVolunteerContext();
  const isAdmin = ctx.status === "authenticated" && ctx.isAdmin;

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <PortalHeader isAdmin={isAdmin} />
      <main style={{ flex: 1, padding: "3rem 0" }}>
        <div className="bp-container" style={{ maxWidth: "52rem" }}>
          <div className="bp-eyebrow" style={{ marginBottom: "0.45rem" }}>Terms</div>
          <h1 style={{ fontSize: "2.1rem", margin: "0 0 1rem", color: "var(--blue-deep)" }}>
            Chapter Terms of Participation
          </h1>
          <div className="bp-card" style={{ padding: "1.5rem", display: "grid", gap: "0.85rem", color: "var(--ink-soft)", lineHeight: 1.65 }}>
            <p style={{ margin: 0 }}>
              Better Pangasinan is an independent, non-partisan, volunteer-led civic technology initiative. Participation is voluntary and open-source contributions are published under each repository&apos;s open-source license.
            </p>
            <p style={{ margin: 0 }}>
              Chapter members agree to follow the Better Pangasinan Code of Conduct, cite verifiable primary sources for provincial and LGU data, and never represent Better Pangasinan as an official government agency.
            </p>
          </div>
        </div>
      </main>
      <PortalFooter />
    </div>
  );
}
