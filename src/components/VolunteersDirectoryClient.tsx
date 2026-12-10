"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, MapPin, Search, ShieldCheck } from "lucide-react";
import Link from "next/link";

interface VolunteerPublicItem {
  id: string;
  memberCode: string;
  fullName: string;
  municipality: string;
  primaryRole: string;
  secondaryRole: string | null;
  skillsJson: string;
  bio: string | null;
  githubUrl: string | null;
  joinedYear: number;
}

export function VolunteersDirectoryClient() {
  const [volunteers, setVolunteers] = useState<VolunteerPublicItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [activeRole, setActiveRole] = useState("All");

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch("/api/public/volunteers");
        if (res.ok && active) {
          const data = (await res.json()) as { volunteers: VolunteerPublicItem[] };
          setVolunteers(data.volunteers);
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, []);

  const roleCounts = volunteers.reduce<Record<string, number>>((acc, v) => {
    acc[v.primaryRole] = (acc[v.primaryRole] || 0) + 1;
    return acc;
  }, {});

  const roleTabs = ["All", ...Object.keys(roleCounts)];

  const filtered = volunteers.filter((v) => {
    if (activeRole !== "All" && v.primaryRole !== activeRole && v.secondaryRole !== activeRole) {
      return false;
    }
    if (!query.trim()) return true;
    const q = query.trim().toLowerCase();
    const skills = (JSON.parse(v.skillsJson) as string[]).join(" ").toLowerCase();
    return (
      v.fullName.toLowerCase().includes(q) ||
      v.municipality.toLowerCase().includes(q) ||
      v.primaryRole.toLowerCase().includes(q) ||
      skills.includes(q)
    );
  });

  return (
    <div className="bp-container">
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
            Pangasinan Chapter Directory
          </div>
          <h1 style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.35rem)", margin: "0 0 0.5rem", color: "var(--blue-deep)" }}>
            The people building Better Pangasinan.
          </h1>
          <p style={{ margin: 0, color: "var(--ink-soft)", lineHeight: 1.6 }}>
            {volunteers.length} verified Pangasinan chapter volunteers — developers, researchers, designers, localizers, and community organizers.
          </p>
        </div>
        <Link href="/register" className="bp-btn bp-btn-primary">
          Join the chapter
        </Link>
      </div>

      {/* Search & Role Filters */}
      <div className="bp-card" style={{ padding: "1rem", marginBottom: "1.5rem", display: "grid", gap: "0.85rem" }}>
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
            placeholder="Search by name, Pangasinan city/municipality, role, or skill..."
            className="bp-input"
            style={{ paddingLeft: "2.4rem" }}
          />
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
          {roleTabs.map((role) => {
            const count = role === "All" ? volunteers.length : roleCounts[role] ?? 0;
            const active = activeRole === role;
            return (
              <button
                key={role}
                type="button"
                onClick={() => setActiveRole(role)}
                className={active ? "bp-btn bp-btn-navy" : "bp-btn bp-btn-outline"}
                style={{ minHeight: "2.1rem", padding: "0 0.85rem", fontSize: "0.8rem" }}
              >
                {role} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="bp-card" style={{ padding: "2rem", color: "var(--ink-soft)" }}>
          Loading Pangasinan volunteers...
        </div>
      ) : filtered.length === 0 ? (
        <div className="bp-card" style={{ padding: "2.25rem", textAlign: "center" }}>
          <h2 style={{ margin: "0 0 0.4rem", color: "var(--blue-deep)", fontSize: "1.15rem" }}>
            No matching volunteers
          </h2>
          <p style={{ margin: 0, color: "var(--ink-soft)", fontSize: "0.9rem" }}>
            Try another search term or clear your role filter.
          </p>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1rem",
          }}
        >
          {filtered.map((v) => {
            const skills = JSON.parse(v.skillsJson) as string[];
            return (
              <article
                key={v.id}
                className="bp-card"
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
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "0.5rem", marginBottom: "0.35rem" }}>
                    <h2 style={{ margin: 0, fontSize: "1.06rem", color: "var(--blue-deep)" }}>
                      {v.fullName}
                    </h2>
                    <ShieldCheck size={17} color="#14532d" style={{ flexShrink: 0 }} />
                  </div>
                  <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--ink)", marginBottom: "0.35rem" }}>
                    {v.primaryRole}
                    {v.secondaryRole ? ` · ${v.secondaryRole}` : ""}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.3rem", fontSize: "0.8rem", color: "var(--ink-soft)", marginBottom: "0.65rem" }}>
                    <MapPin size={13} color="#1a6fd1" />
                    <span>{v.municipality}</span>
                  </div>
                  {v.bio && (
                    <p style={{ margin: "0 0 0.75rem", fontSize: "0.84rem", color: "var(--ink-soft)", lineHeight: 1.5 }}>
                      {v.bio}
                    </p>
                  )}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                    {skills.slice(0, 3).map((s) => (
                      <span key={s} className="bp-badge bp-badge-blue" style={{ fontSize: "0.7rem" }}>
                        {s}
                      </span>
                    ))}
                    {skills.length > 3 && (
                      <span className="bp-badge bp-badge-gold" style={{ fontSize: "0.7rem" }}>
                        +{skills.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                <div
                  style={{
                    paddingTop: "0.65rem",
                    borderTop: "1px solid var(--line)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: "0.76rem",
                    color: "var(--ink-soft)",
                  }}
                >
                  <span className="mono">{v.memberCode} · since {v.joinedYear}</span>
                  {v.githubUrl && (
                    <a
                      href={v.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ display: "inline-flex", alignItems: "center", gap: "0.2rem", color: "var(--blue-bright)", fontWeight: 700, textDecoration: "none" }}
                    >
                      <span>GitHub</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
