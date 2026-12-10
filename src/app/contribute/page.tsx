import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PortalFooter } from "@/components/PortalFooter";
import { PortalHeader } from "@/components/PortalHeader";
import { getVolunteerContext } from "@/lib/auth";
import { PANGASINAN_ROLES } from "@/lib/pangasinan-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contribute",
  description:
    "Learn how to contribute code, Pangasinan/Ilocano translations, LGU research, and design to Better Pangasinan.",
  alternates: { canonical: "/contribute" },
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

export default async function ContributePage() {
  const ctx = await getVolunteerContext();
  const isAdmin = ctx.status === "authenticated" && ctx.isAdmin;

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <PortalHeader isAdmin={isAdmin} />
      <main style={{ flex: 1, padding: "3rem 0" }}>
        <div className="bp-container">
          <div style={{ maxWidth: "44rem", marginBottom: "2.5rem" }}>
            <div className="bp-eyebrow" style={{ marginBottom: "0.45rem" }}>Contribute</div>
            <h1 style={{ fontSize: "clamp(1.85rem, 3.5vw, 2.5rem)", margin: "0 0 0.75rem", color: "var(--blue-deep)" }}>
              Bring a skill and a few hours a week.
            </h1>
            <p style={{ margin: "0 0 1.25rem", color: "var(--ink-soft)", lineHeight: 1.65 }}>
              Every contribution — from fixing a municipality record link to translating a guide into Pangasinan or building a new LGU portal — directly helps Pangasinan residents.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <Link href="/register" className="bp-btn bp-btn-primary">
                <span>Apply for membership</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href="https://github.com/jadolation/betterPangasinan"
                target="_blank"
                rel="noopener noreferrer"
                className="bp-btn bp-btn-outline"
              >
                <span>Open GitHub</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <h2 style={{ fontSize: "1.45rem", color: "var(--blue-deep)", margin: "0 0 1rem" }}>
            Chapter volunteer tracks
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1rem",
              marginBottom: "3rem",
            }}
          >
            {PANGASINAN_ROLES.map((role) => (
              <div key={role.id} className="bp-card" style={{ padding: "1.2rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem", marginBottom: "0.4rem" }}>
                  <strong style={{ color: "var(--blue-deep)" }}>{role.title}</strong>
                  <span className="bp-badge bp-badge-gold">{role.commitment}</span>
                </div>
                <p style={{ margin: "0 0 0.75rem", fontSize: "0.87rem", color: "var(--ink-soft)", lineHeight: 1.55 }}>
                  {role.description}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                  {role.skills.map((s) => (
                    <span key={s} className="bp-badge bp-badge-blue" style={{ fontSize: "0.7rem" }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <h2 style={{ fontSize: "1.45rem", color: "var(--blue-deep)", margin: "0 0 1rem" }}>
            What we look for in a pull request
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
        </div>
      </main>
      <PortalFooter />
    </div>
  );
}
