import type { Metadata } from "next";
import { PortalFooter } from "@/components/PortalFooter";
import { PortalHeader } from "@/components/PortalHeader";
import { getVolunteerContext } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Volunteer Privacy Notice",
  description: "How Better Pangasinan Volunteers handles member information.",
  alternates: { canonical: "/privacy" },
};

export default async function PrivacyPage() {
  const ctx = await getVolunteerContext();
  const isAdmin = ctx.status === "authenticated" && ctx.isAdmin;

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <PortalHeader isAdmin={isAdmin} />
      <main style={{ flex: 1, padding: "3rem 0" }}>
        <div className="bp-container" style={{ maxWidth: "52rem" }}>
          <div className="bp-eyebrow" style={{ marginBottom: "0.45rem" }}>Privacy</div>
          <h1 style={{ fontSize: "2.1rem", margin: "0 0 1rem", color: "var(--blue-deep)" }}>
            Volunteer Privacy Notice
          </h1>
          <div className="bp-card" style={{ padding: "1.5rem", display: "grid", gap: "0.85rem", color: "var(--ink-soft)", lineHeight: 1.65 }}>
            <p style={{ margin: 0 }}>
              Better Pangasinan Volunteers collects only the details you choose to share when applying for chapter membership (name, email, Pangasinan city/municipality, skills, and public developer/portfolio links).
            </p>
            <p style={{ margin: 0 }}>
              Your email address is kept private and used only by chapter admins for onboarding and coordination. Approved members appear in the public Pangasinan Volunteer Directory with their display name, city/municipality, role, skills, and verified <span className="mono">BP-YYYY-NNN</span> member ID.
            </p>
            <p style={{ margin: 0 }}>
              To update or remove your profile, email <a href="mailto:support@betterpangasinan.org" style={{ color: "var(--blue-bright)", fontWeight: 600 }}>support@betterpangasinan.org</a>.
            </p>
          </div>
        </div>
      </main>
      <PortalFooter />
    </div>
  );
}
