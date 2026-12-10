import type { Metadata } from "next";
import { PortalFooter } from "@/components/PortalFooter";
import { PortalHeader } from "@/components/PortalHeader";
import { getVolunteerContext } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Code of Conduct",
  description: "Community standards for Better Pangasinan Volunteers.",
  alternates: { canonical: "/code-of-conduct" },
};

const SECTIONS = [
  {
    num: "1. Everyone in Pangasinan is welcome",
    body: "Whether you are a student in Dagupan, a developer in Urdaneta, a researcher in Lingayen, or a Pangasinense abroad, you are welcome regardless of age, background, or experience level.",
  },
  {
    num: "2. How we work together",
    body: "Be respectful, assume good intent, give constructive feedback on pull requests and source checks, and keep discussions non-partisan and evidence-based.",
  },
  {
    num: "3. Not acceptable",
    body: "Harassment, personal attacks, doxxing, partisan campaigning, or publishing unverified personal data is not tolerated in our Discord, GitHub repos, or meetups.",
  },
  {
    num: "4. Reporting an issue",
    body: "If something goes wrong, email support@betterpangasinan.org or message a chapter maintainer privately on Discord so we can address it promptly.",
  },
];

export default async function CodeOfConductPage() {
  const ctx = await getVolunteerContext();
  const isAdmin = ctx.status === "authenticated" && ctx.isAdmin;

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <PortalHeader isAdmin={isAdmin} />
      <main style={{ flex: 1, padding: "3rem 0" }}>
        <div className="bp-container" style={{ maxWidth: "52rem" }}>
          <div className="bp-eyebrow" style={{ marginBottom: "0.45rem" }}>Community standards</div>
          <h1 style={{ fontSize: "2.1rem", margin: "0 0 1.5rem", color: "var(--blue-deep)" }}>
            Code of Conduct
          </h1>
          <div style={{ display: "grid", gap: "1rem" }}>
            {SECTIONS.map((s) => (
              <div key={s.num} className="bp-card" style={{ padding: "1.35rem" }}>
                <h2 style={{ margin: "0 0 0.45rem", fontSize: "1.1rem", color: "var(--blue-deep)" }}>
                  {s.num}
                </h2>
                <p style={{ margin: 0, color: "var(--ink-soft)", lineHeight: 1.65 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <PortalFooter />
    </div>
  );
}
