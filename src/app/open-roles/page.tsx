import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { OpenRolesGrid } from "@/components/OpenRolesGrid";
import { PortalFooter } from "@/components/PortalFooter";
import { PortalHeader } from "@/components/PortalHeader";
import { getVolunteerContext } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Open Roles",
  description:
    "Explore volunteer tracks across Pangasinan — developers, LGU researchers, Pangasinan/Ilocano localizers, designers, and community organizers.",
  alternates: { canonical: "/open-roles" },
};

const PR_GUIDELINES = [
  {
    title: "Readable first",
    body: "Clear variable names and small functions matter more than clever shortcuts.",
  },
  {
    title: "Cite primary sources",
    body: "Any Pangasinan LGU figure, ordinance, or budget item must link back to its primary record.",
  },
  {
    title: "Accessible on any screen",
    body: "Make sure pages work cleanly on entry-level mobile phones over slow provincial connections.",
  },
  {
    title: "Follow existing tokens",
    body: "Use Better Pangasinan's design variables (--blue-deep, --gold, bp-card) so pages feel unified.",
  },
  {
    title: "Type-safe & linted",
    body: "Run npm run typecheck before submitting changes to any Pangasinan chapter repository.",
  },
  {
    title: "Ask before big rewrites",
    body: "Open an issue or message on Discord before introducing new dependencies or large refactors.",
  },
];

export default async function OpenRolesPage() {
  const ctx = await getVolunteerContext();
  const isAdmin = ctx.status === "authenticated" && ctx.isAdmin;

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <PortalHeader isAdmin={isAdmin} />
      <main style={{ flex: 1, padding: "3rem 0" }}>
        <div className="bp-container">
          <div style={{ maxWidth: "44rem", marginBottom: "2.25rem" }}>
            <div className="bp-eyebrow" style={{ marginBottom: "0.45rem" }}>Open Roles</div>
            <h1 style={{ fontSize: "clamp(1.85rem, 3.5vw, 2.5rem)", margin: "0 0 0.75rem", color: "var(--blue-deep)" }}>
              Find where you fit in Pangasinan.
            </h1>
            <p style={{ margin: "0 0 1.25rem", color: "var(--ink-soft)", lineHeight: 1.65 }}>
              Pick a volunteer track below and apply directly — whether you write code, verify municipal records, translate into Pangasinan or Ilocano, or organize campus sprints.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <Link href="/register" className="bp-btn bp-btn-primary">
                <span>Apply for membership</span>
                <ArrowRight size={16} />
              </Link>
              <Link href="/opportunities" className="bp-btn bp-btn-outline">
                Browse open calls
              </Link>
            </div>
          </div>

          <OpenRolesGrid />

          <section style={{ marginTop: "3.25rem" }}>
            <h2 style={{ fontSize: "1.45rem", color: "var(--blue-deep)", margin: "0 0 1rem" }}>
              What we look for in contributions
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "1rem",
              }}
            >
              {PR_GUIDELINES.map((g) => (
                <div key={g.title} className="bp-card" style={{ padding: "1.15rem", backgroundColor: "var(--paper)" }}>
                  <h3 style={{ margin: "0 0 0.35rem", fontSize: "0.98rem", color: "var(--blue-deep)" }}>
                    {g.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--ink-soft)", lineHeight: 1.55 }}>
                    {g.body}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <PortalFooter />
    </div>
  );
}
