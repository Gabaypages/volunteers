import { ArrowRight, ArrowUpRight, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PortalFooter } from "@/components/PortalFooter";
import { PortalHeader } from "@/components/PortalHeader";
import { getVolunteerContext } from "@/lib/auth";
import { PANGASINAN_ROLES, SEED_PROJECTS } from "@/lib/pangasinan-data";

export const dynamic = "force-dynamic";

const CONTRAST_PAIRS = [
  {
    before: "Provincial & municipal PDFs scattered across portals",
    after: "Structured, searchable public records for all 48 Pangasinan LGUs",
  },
  {
    before: "Residents left guessing how local budgets are spent",
    after: "Clear budget & procurement views in plain English, Pangasinan, and Ilocano",
  },
  {
    before: "Broken source links and outdated municipal directories",
    after: "Verified primary sources with transparent dates and correction logs",
  },
  {
    before: "Municipalities & cities left without local digital maintainers",
    after: "Tools built and maintained locally by Pangasinenses, for Pangasinan",
  },
];

const HABITS = [
  {
    num: "1",
    title: "Pangasinan-first",
    body: "Built for residents across our 44 municipalities and 4 cities, on any phone or connection.",
  },
  {
    num: "2",
    title: "Open by default",
    body: "Code, datasets, and source notes stay public so anyone in Pangasinan can inspect and verify them.",
  },
  {
    num: "3",
    title: "Build together",
    body: "Developers, localizers, students, and researchers work side by side with shared credit.",
  },
  {
    num: "4",
    title: "Ship what helps",
    body: "A working municipal directory or budget explorer today beats an unfinished grand plan.",
  },
  {
    num: "5",
    title: "Evidence before numbers",
    body: "Every figure cites a primary record. Unknown data stays clearly marked instead of guessed.",
  },
  {
    num: "6",
    title: "Independent & non-partisan",
    body: "We do not claim government endorsement; we keep public information clear and accountable.",
  },
];

export default async function HomePage() {
  const ctx = await getVolunteerContext();
  const isAdmin = ctx.status === "authenticated" && ctx.isAdmin;
  const livePortals = SEED_PROJECTS.filter((p) => p.category === "lgu_portal");

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <PortalHeader isAdmin={isAdmin} />

      <main style={{ flex: 1 }}>
        {/* Hero Band (Better Pangasinan signature deep-blue coastal civic hero) */}
        <section className="bp-hero-band" style={{ padding: "4rem 0 4.5rem" }}>
          <img
            src="/hero-wave.svg"
            alt=""
            aria-hidden="true"
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              width: "100%",
              opacity: 0.22,
              pointerEvents: "none",
            }}
          />
          <div
            className="bp-container"
            style={{
              position: "relative",
              zIndex: 2,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: "2.5rem",
              alignItems: "center",
            }}
          >
            <div>
              <span className="bp-badge bp-badge-gold" style={{ marginBottom: "1rem" }}>
                Pangasinan Civic Tech Chapter
              </span>
              <h1
                style={{
                  color: "#ffffff",
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                  lineHeight: 1.12,
                  margin: "0 0 1rem",
                }}
              >
                Build the public tools Pangasinan deserves.
              </h1>
              <p
                style={{
                  color: "#dce8f7",
                  fontSize: "1.05rem",
                  lineHeight: 1.65,
                  maxWidth: "36rem",
                  margin: "0 0 1.65rem",
                }}
              >
                We&apos;re a volunteer chapter of Pangasinan developers, researchers, designers,
                localizers, educators, and civic advocates making provincial and LGU records open,
                readable, and accountable.
              </p>
              <div className="bp-hero-cta" style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                <Link href="/register" className="bp-btn bp-btn-primary">
                  <span>Apply for membership</span>
                  <ArrowRight size={16} />
                </Link>
                <a
                  href="https://discord.gg/g2gkaVBzb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bp-btn"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.12)",
                    color: "#ffffff",
                    borderColor: "rgba(255, 255, 255, 0.28)",
                  }}
                >
                  Join the Discord
                </a>
              </div>
            </div>

            {/* Chapter Volunteer Card Preview */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <div
                style={{
                  width: "100%",
                  maxWidth: "23rem",
                  borderRadius: "20px",
                  padding: "1.5rem",
                  background: "linear-gradient(145deg, rgba(255,255,255,0.14), rgba(255,255,255,0.05))",
                  border: "1px solid rgba(255, 255, 255, 0.24)",
                  backdropFilter: "blur(10px)",
                  boxShadow: "0 20px 44px rgba(1, 18, 40, 0.35)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                    <Image src="/logo.png" alt="Better Pangasinan" width={36} height={36} />
                    <div>
                      <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "0.92rem", color: "#ffffff" }}>
                        BETTER PANGASINAN
                      </div>
                      <div style={{ fontSize: "0.7rem", color: "#cbdcf0" }}>
                        Chapter Volunteer Card
                      </div>
                    </div>
                  </div>
                  <span className="bp-badge bp-badge-gold">2026</span>
                </div>

                <div
                  style={{
                    backgroundColor: "rgba(1, 28, 61, 0.55)",
                    borderRadius: "14px",
                    padding: "1.1rem",
                    border: "1px solid rgba(255,255,255,0.12)",
                    marginBottom: "1rem",
                  }}
                >
                  <div className="mono" style={{ fontSize: "0.75rem", color: "#fbc711", marginBottom: "0.35rem" }}>
                    ID · BP-2026-001
                  </div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.1rem", color: "#ffffff", marginBottom: "0.25rem" }}>
                    Pangasinan Chapter Member
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.82rem", color: "#dce8f7" }}>
                    <MapPin size={14} color="#fbc711" />
                    <span>44 Municipalities · 4 Cities</span>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "0.78rem", color: "#dce8f7" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                    <ShieldCheck size={15} color="#fbc711" />
                    <span>Verified in public directory</span>
                  </span>
                  <Link href="/volunteers" style={{ color: "#fbc711", fontWeight: 700, textDecoration: "none" }}>
                    View directory →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problem vs Solution Contrast */}
        <section style={{ padding: "3.75rem 0" }}>
          <div className="bp-container">
            <div style={{ maxWidth: "42rem", marginBottom: "2rem" }}>
              <div className="bp-eyebrow" style={{ marginBottom: "0.45rem" }}>Why we build</div>
              <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", margin: "0 0 0.6rem", color: "var(--blue-deep)" }}>
                The record doesn&apos;t open itself. We do.
              </h2>
              <p style={{ margin: "0 0 0.75rem", color: "var(--ink-soft)", lineHeight: 1.65 }}>
                Four gaps we see in how Pangasinenses experience local public information — and what our chapter builds instead.{" "}
                <Link href="/projects" style={{ color: "var(--blue-bright)", fontWeight: 700, textDecoration: "none" }}>
                  See what we&apos;ve shipped →
                </Link>
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "1rem",
              }}
            >
              {CONTRAST_PAIRS.map((item) => (
                <div key={item.before} className="bp-card" style={{ padding: "1.25rem", borderTop: "3px solid var(--blue-deep)" }}>
                  <div style={{ fontSize: "0.84rem", color: "var(--ink-soft)", marginBottom: "0.65rem" }}>
                    {item.before}
                  </div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.98rem", color: "var(--blue-deep)", lineHeight: 1.45 }}>
                    → {item.after}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Working Culture */}
        <section style={{ padding: "3.25rem 0", backgroundColor: "var(--paper)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
          <div className="bp-container">
            <div style={{ maxWidth: "42rem", marginBottom: "2rem" }}>
              <div className="bp-eyebrow" style={{ marginBottom: "0.45rem" }}>Working culture</div>
              <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.1rem)", margin: "0 0 0.5rem", color: "var(--blue-deep)" }}>
                How our Pangasinan chapter works.
              </h2>
              <p style={{ margin: 0, color: "var(--ink-soft)", lineHeight: 1.65 }}>
                Six habits that keep a volunteer team shipping useful civic tools while keeping every source verifiable.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "1rem",
              }}
            >
              {HABITS.map((h) => (
                <div key={h.num} className="bp-card" style={{ padding: "1.2rem", backgroundColor: "var(--bg)", boxShadow: "none" }}>
                  <span className="bp-badge bp-badge-blue mono" style={{ marginBottom: "0.6rem" }}>
                    0{h.num}
                  </span>
                  <h3 style={{ margin: "0 0 0.35rem", fontSize: "1.02rem", color: "var(--blue-deep)" }}>
                    {h.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--ink-soft)", lineHeight: 1.55 }}>
                    {h.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Open Roles */}
        <section id="open-roles" style={{ padding: "3.75rem 0" }}>
          <div className="bp-container">
            <div style={{ maxWidth: "44rem", marginBottom: "2rem" }}>
              <div className="bp-eyebrow" style={{ marginBottom: "0.45rem" }}>Open roles</div>
              <h2 style={{ fontSize: "clamp(1.55rem, 3vw, 2.15rem)", margin: "0 0 0.5rem", color: "var(--blue-deep)" }}>
                Find where you fit.
              </h2>
              <p style={{ margin: 0, color: "var(--ink-soft)", lineHeight: 1.65 }}>
                Pick a track that matches your skills — whether you write code, verify municipal records, translate into Pangasinan/Ilocano, or organize campus sprints.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
                gap: "1rem",
              }}
            >
              {PANGASINAN_ROLES.map((role) => (
                <article
                  key={role.id}
                  className="bp-card bp-card-interactive"
                  style={{
                    padding: "1.25rem",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "0.85rem",
                  }}
                >
                  <div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem", marginBottom: "0.55rem" }}>
                      <h3 style={{ margin: 0, fontSize: "1.02rem", color: "var(--blue-deep)" }}>
                        {role.title}
                      </h3>
                      <span className="bp-badge bp-badge-gold" style={{ flexShrink: 0 }}>
                        {role.commitment}
                      </span>
                    </div>
                    <p style={{ margin: "0 0 0.8rem", fontSize: "0.88rem", color: "var(--ink-soft)", lineHeight: 1.55 }}>
                      {role.description}
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                      {role.skills.map((skill) => (
                        <span key={skill} className="bp-badge bp-badge-blue" style={{ fontSize: "0.7rem" }}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div style={{ paddingTop: "0.5rem", borderTop: "1px solid var(--line)" }}>
                    <a
                      href={role.actionHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.3rem",
                        fontSize: "0.84rem",
                        fontWeight: 700,
                        color: "var(--blue-bright)",
                        textDecoration: "none",
                      }}
                    >
                      <span>{role.actionLabel}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* Fallback Role Card */}
            <div
              className="bp-card"
              style={{
                marginTop: "1.25rem",
                padding: "1.35rem",
                backgroundColor: "var(--blue-soft)",
                borderColor: "var(--line-strong)",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
              }}
            >
              <div>
                <h3 style={{ margin: "0 0 0.25rem", fontSize: "1.05rem", color: "var(--blue-deep)" }}>
                  Don&apos;t see your role?
                </h3>
                <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--ink-soft)" }}>
                  Writers, translators, archivists, barangay researchers, and students — introduce yourself and tell us how you want to help Pangasinan.
                </p>
              </div>
              <a
                href="https://discord.gg/g2gkaVBzb"
                target="_blank"
                rel="noopener noreferrer"
                className="bp-btn bp-btn-navy"
              >
                Say hello on Discord
              </a>
            </div>
          </div>
        </section>

        {/* Live Pangasinan Portals Strip */}
        <section style={{ padding: "3rem 0", backgroundColor: "var(--paper)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
          <div className="bp-container">
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1rem", marginBottom: "1.5rem" }}>
              <div>
                <div className="bp-eyebrow" style={{ marginBottom: "0.35rem" }}>Live across Pangasinan</div>
                <h2 style={{ margin: 0, fontSize: "1.55rem", color: "var(--blue-deep)" }}>
                  {livePortals.length} Pangasinan civic portals already running
                </h2>
              </div>
              <Link href="/projects/lgus" className="bp-btn bp-btn-outline">
                <span>Explore all 48 LGUs</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "0.85rem",
              }}
            >
              {livePortals.map((portal) => (
                <a
                  key={portal.id}
                  href={portal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bp-card bp-card-interactive"
                  style={{
                    padding: "1rem",
                    textDecoration: "none",
                    borderLeft: "3px solid var(--blue-deep)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem", marginBottom: "0.25rem" }}>
                    <strong style={{ color: "var(--blue-deep)", fontSize: "0.95rem" }}>{portal.municipality}</strong>
                    <CheckCircle2 size={15} color="#14532d" />
                  </div>
                  <div className="mono" style={{ fontSize: "0.78rem", color: "var(--blue-bright)" }}>
                    {portal.url.replace("https://", "")}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Three Steps to Join */}
        <section style={{ padding: "3.75rem 0" }}>
          <div className="bp-container">
            <div style={{ maxWidth: "40rem", marginBottom: "2rem" }}>
              <div className="bp-eyebrow" style={{ marginBottom: "0.45rem" }}>Onboarding</div>
              <h2 style={{ fontSize: "clamp(1.55rem, 3vw, 2.1rem)", margin: "0 0 0.5rem", color: "var(--blue-deep)" }}>
                Three steps to join.
              </h2>
              <p style={{ margin: 0, color: "var(--ink-soft)", lineHeight: 1.65 }}>
                Free and open to anyone in or connected to Pangasinan who wants to help.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "1rem",
              }}
            >
              <div className="bp-card" style={{ padding: "1.35rem" }}>
                <span className="bp-badge bp-badge-blue mono" style={{ marginBottom: "0.75rem" }}>1 · 1 min</span>
                <h3 style={{ margin: "0 0 0.4rem", fontSize: "1.05rem", color: "var(--blue-deep)" }}>Say hello on Discord</h3>
                <p style={{ margin: "0 0 1rem", fontSize: "0.88rem", color: "var(--ink-soft)", lineHeight: 1.55 }}>
                  Meet Pangasinan maintainers, introduce your city or town, and see active tasks.
                </p>
                <a href="https://discord.gg/g2gkaVBzb" target="_blank" rel="noopener noreferrer" className="bp-btn bp-btn-outline" style={{ width: "100%" }}>
                  Open Discord
                </a>
              </div>

              <div className="bp-card" style={{ padding: "1.35rem" }}>
                <span className="bp-badge bp-badge-gold mono" style={{ marginBottom: "0.75rem" }}>2 · 5 min</span>
                <h3 style={{ margin: "0 0 0.4rem", fontSize: "1.05rem", color: "var(--blue-deep)" }}>Apply for membership</h3>
                <p style={{ margin: "0 0 1rem", fontSize: "0.88rem", color: "var(--ink-soft)", lineHeight: 1.55 }}>
                  Tell us your Pangasinan LGU, role, and skills. Chapter admins review every application.
                </p>
                <Link href="/register" className="bp-btn bp-btn-primary" style={{ width: "100%" }}>
                  Start application
                </Link>
              </div>

              <div className="bp-card" style={{ padding: "1.35rem" }}>
                <span className="bp-badge bp-badge-ok mono" style={{ marginBottom: "0.75rem" }}>3 · Your pace</span>
                <h3 style={{ margin: "0 0 0.4rem", fontSize: "1.05rem", color: "var(--blue-deep)" }}>Adopt an LGU or task</h3>
                <p style={{ margin: "0 0 1rem", fontSize: "0.88rem", color: "var(--ink-soft)", lineHeight: 1.55 }}>
                  Pick an open call, translate a guide, or help maintain a Pangasinan municipal portal.
                </p>
                <Link href="/opportunities" className="bp-btn bp-btn-outline" style={{ width: "100%" }}>
                  Browse open calls
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Closing Banner */}
        <section style={{ paddingBottom: "1rem" }}>
          <div className="bp-container">
            <div
              className="bp-hero-band"
              style={{
                borderRadius: "20px",
                padding: "2.75rem 2rem",
                textAlign: "center",
              }}
            >
              <h2 style={{ color: "#ffffff", fontSize: "clamp(1.6rem, 3vw, 2.25rem)", margin: "0 0 0.65rem" }}>
                Tayo ang gumagawa para sa Pangasinan.
              </h2>
              <p style={{ color: "#dce8f7", maxWidth: "36rem", margin: "0 auto 1.5rem", lineHeight: 1.6 }}>
                Bring a skill and a few hours a week, and help make public information clearer across our province.
              </p>
              <div className="bp-closing-cta" style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "0.75rem" }}>
                <Link href="/register" className="bp-btn bp-btn-primary">
                  <span>Apply for membership</span>
                  <ArrowRight size={16} />
                </Link>
                <a
                  href="https://discord.gg/g2gkaVBzb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bp-btn"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.14)",
                    color: "#ffffff",
                    borderColor: "rgba(255, 255, 255, 0.28)",
                  }}
                >
                  Join the Discord
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PortalFooter />
    </div>
  );
}
