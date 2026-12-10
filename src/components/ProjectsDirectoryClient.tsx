"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, MapPin, Plus, Search, X } from "lucide-react";
import Link from "next/link";
import { OPEN_PANGASINAN_LGUS, PANGASINAN_LGUS } from "@/lib/pangasinan-data";

interface ProjectItem {
  id: string;
  slug: string;
  name: string;
  category: "lgu_portal" | "civic_tool" | "research";
  municipality: string;
  url: string;
  repoUrl: string | null;
  summary: string;
  maintainersJson: string;
  status: string;
}

export function ProjectsDirectoryClient({
  initialTab,
  isSignedIn,
}: {
  initialTab: "community" | "lgus";
  isSignedIn: boolean;
}) {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const [name, setName] = useState("");
  const [category, setCategory] = useState<"lgu_portal" | "civic_tool" | "research">(
    initialTab === "lgus" ? "lgu_portal" : "civic_tool"
  );
  const [municipality, setMunicipality] = useState<string>(PANGASINAN_LGUS[0]);
  const [url, setUrl] = useState("");
  const [repoUrl, setRepoUrl] = useState("");
  const [summary, setSummary] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/public/projects");
      if (res.ok) {
        const data = (await res.json()) as { projects: ProjectItem[] };
        setProjects(data.projects);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadProjects();
  }, [loadProjects]);

  const filtered = projects.filter((p) => {
    if (initialTab === "lgus" && p.category !== "lgu_portal") return false;
    if (!query.trim()) return true;
    const q = query.trim().toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.municipality.toLowerCase().includes(q) ||
      p.url.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.maintainersJson.toLowerCase().includes(q)
    );
  });

  async function handleCreateProject(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/volunteer/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, category, municipality, url, repoUrl, summary }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to submit project");
        return;
      }
      setModalOpen(false);
      setName("");
      setUrl("");
      setRepoUrl("");
      setSummary("");
      await loadProjects();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bp-container">
      {/* Sub-navigation */}
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
        <Link
          href="/projects"
          className={initialTab === "community" ? "bp-btn bp-btn-navy" : "bp-btn bp-btn-outline"}
          style={{ minHeight: "2.25rem", fontSize: "0.84rem" }}
        >
          Pangasinan projects
        </Link>
        <Link
          href="/projects/lgus"
          className={initialTab === "lgus" ? "bp-btn bp-btn-navy" : "bp-btn bp-btn-outline"}
          style={{ minHeight: "2.25rem", fontSize: "0.84rem" }}
        >
          Pangasinan LGU portals
        </Link>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: "1rem",
          marginBottom: "1.75rem",
        }}
      >
        <div style={{ maxWidth: "42rem" }}>
          <div className="bp-eyebrow" style={{ marginBottom: "0.4rem" }}>
            {initialTab === "lgus" ? "Pangasinan LGU Directory" : "Chapter Projects"}
          </div>
          <h1 style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.35rem)", margin: "0 0 0.5rem", color: "var(--blue-deep)" }}>
            {initialTab === "lgus"
              ? "Live Pangasinan LGU portals."
              : "What our Pangasinan chapter has shipped."}
          </h1>
          <p style={{ margin: 0, color: "var(--ink-soft)", lineHeight: 1.6 }}>
            {initialTab === "lgus"
              ? "Six Pangasinan portals are already live and volunteer-maintained across our province — check for yours or adopt an open municipality below."
              : "Open-source civic tools, webmail, and LGU transparency portals built for Pangasinan."}
          </p>
        </div>

        {isSignedIn ? (
          <button type="button" onClick={() => setModalOpen(true)} className="bp-btn bp-btn-primary">
            <Plus size={16} />
            <span>{initialTab === "lgus" ? "Add Pangasinan LGU" : "Submit a project"}</span>
          </button>
        ) : (
          <Link href="/register" className="bp-btn bp-btn-primary">
            Adopt a Pangasinan LGU
          </Link>
        )}
      </div>

      {/* Search */}
      <div className="bp-card" style={{ padding: "1rem", marginBottom: "1.5rem" }}>
        <div style={{ position: "relative" }}>
          <Search
            size={16}
            style={{
              position: "absolute",
              left: "0.9rem",
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--ink-soft)",
              pointerEvents: "none",
            }}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by Pangasinan LGU, portal name, domain, or maintainer..."
            className="bp-input"
            style={{ paddingLeft: "2.4rem" }}
          />
        </div>
      </div>

      {/* Live Portals / Projects Grid */}
      {loading ? (
        <div className="bp-card" style={{ padding: "2rem", color: "var(--ink-soft)" }}>
          Loading Pangasinan projects...
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: "1rem",
          }}
        >
          {filtered.map((proj) => {
            const maintainers = JSON.parse(proj.maintainersJson) as Array<{
              name: string;
              handle: string;
            }>;
            return (
              <article
                key={proj.id}
                className="bp-card bp-card-interactive"
                style={{
                  padding: "1.25rem",
                  borderTop: "3px solid var(--blue-deep)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "0.85rem",
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem", marginBottom: "0.45rem" }}>
                    <span className="bp-badge bp-badge-ok">
                      <CheckCircle2 size={12} />
                      <span>Live</span>
                    </span>
                    <span className="bp-badge bp-badge-blue">
                      <MapPin size={12} />
                      <span>{proj.municipality}</span>
                    </span>
                  </div>
                  <h2 style={{ margin: "0 0 0.35rem", fontSize: "1.08rem", color: "var(--blue-deep)" }}>
                    {proj.name}
                  </h2>
                  <p style={{ margin: "0 0 0.75rem", fontSize: "0.87rem", color: "var(--ink-soft)", lineHeight: 1.55 }}>
                    {proj.summary}
                  </p>
                  <div style={{ fontSize: "0.78rem", color: "var(--ink-soft)" }}>
                    Maintainers: {maintainers.map((m) => m.handle || m.name).join(", ")}
                  </div>
                </div>

                <div style={{ paddingTop: "0.65rem", borderTop: "1px solid var(--line)", display: "flex", justifyContent: "space-between", gap: "0.5rem" }}>
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono"
                    style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--blue-bright)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.25rem" }}
                  >
                    <span>{proj.url.replace("https://", "")}</span>
                    <ArrowUpRight size={13} />
                  </a>
                  {proj.repoUrl && (
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--ink-soft)", textDecoration: "none" }}
                    >
                      Source
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Open Pangasinan LGUs ready to adopt */}
      {initialTab === "lgus" && (
        <section style={{ marginTop: "3rem" }}>
          <h2 style={{ fontSize: "1.45rem", color: "var(--blue-deep)", margin: "0 0 0.45rem" }}>
            Open Pangasinan LGUs ready for adoption
          </h2>
          <p style={{ margin: "0 0 1.25rem", color: "var(--ink-soft)", fontSize: "0.92rem" }}>
            Want to start a transparency portal for your hometown or city in Pangasinan? Apply to join the chapter and claim one below.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "0.85rem",
            }}
          >
            {OPEN_PANGASINAN_LGUS.map((lgu) => (
              <div key={lgu.name} className="bp-card" style={{ padding: "1rem", backgroundColor: "var(--paper)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.3rem" }}>
                  <strong style={{ color: "var(--blue-deep)", fontSize: "0.95rem" }}>{lgu.name}</strong>
                  <span className={lgu.priority === "High" ? "bp-badge bp-badge-gold" : "bp-badge bp-badge-blue"}>
                    {lgu.priority}
                  </span>
                </div>
                <div style={{ fontSize: "0.8rem", color: "var(--ink-soft)" }}>{lgu.district}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Submit Project Modal */}
      {modalOpen && (
        <div
          onClick={() => setModalOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 70,
            backgroundColor: "rgba(1, 28, 61, 0.45)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
          }}
        >
          <div
            className="bp-card"
            onClick={(e) => e.stopPropagation()}
            style={{ width: "min(34rem, 100%)", padding: "1.5rem", maxHeight: "90dvh", overflowY: "auto" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
              <h3 style={{ margin: 0, color: "var(--blue-deep)" }}>Submit Pangasinan project</h3>
              <button type="button" onClick={() => setModalOpen(false)} className="bp-btn bp-btn-ghost" style={{ minHeight: "2rem", padding: "0.25rem" }}>
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleCreateProject} style={{ display: "grid", gap: "0.75rem" }}>
              <input
                type="text"
                required
                placeholder="Project or LGU portal name"
                className="bp-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.65rem" }}>
                <select
                  className="bp-input"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as typeof category)}
                >
                  <option value="lgu_portal">Pangasinan LGU portal</option>
                  <option value="civic_tool">Civic tool</option>
                  <option value="research">Research / dataset</option>
                </select>
                <select
                  className="bp-input"
                  value={municipality}
                  onChange={(e) => setMunicipality(e.target.value)}
                >
                  {PANGASINAN_LGUS.map((lgu) => (
                    <option key={lgu} value={lgu}>{lgu}</option>
                  ))}
                </select>
              </div>
              <input
                type="url"
                required
                placeholder="Live URL (https://...)"
                className="bp-input"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
              <input
                type="url"
                placeholder="GitHub repository URL (optional)"
                className="bp-input"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
              />
              <textarea
                required
                rows={3}
                placeholder="Short summary of what this Pangasinan project does..."
                className="bp-input"
                style={{ minHeight: "90px" }}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
              />
              {errorMsg && (
                <p style={{ margin: 0, fontSize: "0.84rem", color: "var(--danger-ink)" }}>{errorMsg}</p>
              )}
              <button type="submit" disabled={submitting} className="bp-btn bp-btn-primary">
                {submitting ? "Submitting..." : "Submit project"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
