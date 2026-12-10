"use client";

import { useCallback, useEffect, useState } from "react";
import { MapPin, Plus, Search, X } from "lucide-react";
import Link from "next/link";
import { PANGASINAN_LGUS } from "@/lib/pangasinan-data";

interface OpportunityItem {
  id: string;
  title: string;
  callType: "volunteer" | "venue_resource" | "good_first_task";
  municipality: string;
  roleTag: string;
  commitment: string;
  description: string;
  skillsJson: string;
}

const CALL_FILTERS = [
  { id: "all", label: "Everything" },
  { id: "volunteer", label: "Volunteers" },
  { id: "venue_resource", label: "Venues & resources" },
  { id: "good_first_task", label: "Good first tasks" },
] as const;

export function OpportunitiesBoardClient({ isSignedIn }: { isSignedIn: boolean }) {
  const [items, setItems] = useState<OpportunityItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [activeType, setActiveType] = useState<string>("all");

  // Interest modal
  const [selectedOpp, setSelectedOpp] = useState<OpportunityItem | null>(null);
  const [interestName, setInterestName] = useState("");
  const [interestEmail, setInterestEmail] = useState("");
  const [interestMuni, setInterestMuni] = useState("");
  const [interestNote, setInterestNote] = useState("");
  const [interestStatus, setInterestStatus] = useState<string | null>(null);
  const [submittingInterest, setSubmittingInterest] = useState(false);

  // Post call modal (signed-in only)
  const [postOpen, setPostOpen] = useState(false);
  const [postTitle, setPostTitle] = useState("");
  const [postType, setPostType] = useState<"volunteer" | "venue_resource" | "good_first_task">("volunteer");
  const [postMuni, setPostMuni] = useState<string>(PANGASINAN_LGUS[0]);
  const [postRole, setPostRole] = useState("Frontend Developer");
  const [postCommitment, setPostCommitment] = useState("3–5 hrs/week");
  const [postSkills, setPostSkills] = useState("HTML/CSS, TypeScript");
  const [postDesc, setPostDesc] = useState("");
  const [posting, setPosting] = useState(false);
  const [postError, setPostError] = useState<string | null>(null);

  const loadOpportunities = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/public/opportunities");
      if (res.ok) {
        const data = (await res.json()) as { opportunities: OpportunityItem[] };
        setItems(data.opportunities);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadOpportunities();
  }, [loadOpportunities]);

  const filtered = items.filter((item) => {
    if (activeType !== "all" && item.callType !== activeType) return false;
    if (!query.trim()) return true;
    const q = query.trim().toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.municipality.toLowerCase().includes(q) ||
      item.roleTag.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q)
    );
  });

  async function handleInterestSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedOpp) return;
    setSubmittingInterest(true);
    setInterestStatus(null);
    try {
      const res = await fetch("/api/public/opportunities", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          opportunityId: selectedOpp.id,
          name: interestName,
          email: interestEmail,
          municipality: interestMuni,
          note: interestNote,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setInterestStatus(data.error || "Could not submit right now.");
        return;
      }
      setInterestStatus("Thanks! Your interest has been recorded for the Pangasinan chapter team.");
      setInterestName("");
      setInterestEmail("");
      setInterestMuni("");
      setInterestNote("");
    } finally {
      setSubmittingInterest(false);
    }
  }

  async function handlePostCall(e: React.FormEvent) {
    e.preventDefault();
    setPosting(true);
    setPostError(null);
    try {
      const res = await fetch("/api/volunteer/opportunities", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: postTitle,
          callType: postType,
          municipality: postMuni,
          roleTag: postRole,
          commitment: postCommitment,
          description: postDesc,
          skills: postSkills.split(",").map((s) => s.trim()).filter(Boolean),
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setPostError(data.error || "Unable to post call");
        return;
      }
      setPostOpen(false);
      setPostTitle("");
      setPostDesc("");
      await loadOpportunities();
    } finally {
      setPosting(false);
    }
  }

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
            Open Calls in Pangasinan
          </div>
          <h1 style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.35rem)", margin: "0 0 0.5rem", color: "var(--blue-deep)" }}>
            Find something to help with.
          </h1>
          <p style={{ margin: 0, color: "var(--ink-soft)", lineHeight: 1.6 }}>
            Active needs from Better Pangasinan projects: LGU portal maintainers, translators, researchers, and local meetup venues across Pangasinan.
          </p>
        </div>
        {isSignedIn ? (
          <button type="button" onClick={() => setPostOpen(true)} className="bp-btn bp-btn-primary">
            <Plus size={16} />
            <span>Post a call</span>
          </button>
        ) : (
          <Link href="/login" className="bp-btn bp-btn-primary">
            Sign in to post a call
          </Link>
        )}
      </div>

      {/* Search & Filter Chips */}
      <div className="bp-card" style={{ padding: "1rem", marginBottom: "1.5rem", display: "grid", gap: "0.85rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
          <div style={{ position: "relative", flex: "1 1 260px" }}>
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
              placeholder="Search by role, skill, or Pangasinan city/municipality..."
              className="bp-input"
              style={{ paddingLeft: "2.4rem" }}
            />
          </div>
          <span className="bp-badge bp-badge-blue mono">
            {filtered.length} open {filtered.length === 1 ? "call" : "calls"}
          </span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
          {CALL_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setActiveType(f.id)}
              className={activeType === f.id ? "bp-btn bp-btn-navy" : "bp-btn bp-btn-outline"}
              style={{ minHeight: "2.1rem", padding: "0 0.85rem", fontSize: "0.8rem" }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="bp-card" style={{ padding: "2rem", color: "var(--ink-soft)" }}>
          Loading open calls...
        </div>
      ) : filtered.length === 0 ? (
        <div className="bp-card" style={{ padding: "2.5rem", textAlign: "center" }}>
          <h2 style={{ margin: "0 0 0.4rem", color: "var(--blue-deep)", fontSize: "1.15rem" }}>
            No matching open calls
          </h2>
          <p style={{ margin: 0, color: "var(--ink-soft)", fontSize: "0.9rem" }}>
            Try another filter or browse our Pangasinan LGU projects.
          </p>
        </div>
      ) : (
        <div style={{ display: "grid", gap: "1rem" }}>
          {filtered.map((item) => {
            const skills = JSON.parse(item.skillsJson) as string[];
            return (
              <article
                key={item.id}
                className="bp-card"
                style={{
                  padding: "1.35rem",
                  borderLeft: "4px solid var(--blue-deep)",
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  gap: "1rem",
                  alignItems: "center",
                }}
              >
                <div style={{ flex: "1 1 320px" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", marginBottom: "0.45rem" }}>
                    <span className="bp-badge bp-badge-gold">{item.roleTag}</span>
                    <span className="bp-badge bp-badge-blue">{item.commitment}</span>
                    <span className="bp-badge bp-badge-ok" style={{ gap: "0.25rem" }}>
                      <MapPin size={12} />
                      <span>{item.municipality}</span>
                    </span>
                  </div>
                  <h2 style={{ margin: "0 0 0.4rem", fontSize: "1.12rem", color: "var(--blue-deep)" }}>
                    {item.title}
                  </h2>
                  <p style={{ margin: "0 0 0.7rem", fontSize: "0.9rem", color: "var(--ink-soft)", lineHeight: 1.55 }}>
                    {item.description}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                    {skills.map((s) => (
                      <span key={s} className="bp-badge bp-badge-blue" style={{ fontSize: "0.7rem" }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedOpp(item);
                    setInterestStatus(null);
                  }}
                  className="bp-btn bp-btn-primary"
                >
                  I&apos;m interested
                </button>
              </article>
            );
          })}
        </div>
      )}

      {/* Express Interest Modal */}
      {selectedOpp && (
        <div
          onClick={() => setSelectedOpp(null)}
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
            style={{ width: "min(32rem, 100%)", padding: "1.5rem", maxHeight: "90dvh", overflowY: "auto" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
              <h3 style={{ margin: 0, color: "var(--blue-deep)" }}>Respond to open call</h3>
              <button type="button" onClick={() => setSelectedOpp(null)} className="bp-btn bp-btn-ghost" style={{ minHeight: "2rem", padding: "0.25rem" }}>
                <X size={18} />
              </button>
            </div>
            <p style={{ margin: "0 0 1rem", fontSize: "0.88rem", color: "var(--ink-soft)" }}>
              <strong>{selectedOpp.title}</strong> ({selectedOpp.municipality})
            </p>
            <form onSubmit={handleInterestSubmit} style={{ display: "grid", gap: "0.75rem" }}>
              <input
                type="text"
                required
                placeholder="Your name"
                className="bp-input"
                value={interestName}
                onChange={(e) => setInterestName(e.target.value)}
              />
              <input
                type="email"
                required
                placeholder="Your email"
                className="bp-input"
                value={interestEmail}
                onChange={(e) => setInterestEmail(e.target.value)}
              />
              <select
                className="bp-input"
                value={interestMuni}
                onChange={(e) => setInterestMuni(e.target.value)}
              >
                <option value="">Your Pangasinan city / municipality (optional)</option>
                {PANGASINAN_LGUS.map((lgu) => (
                  <option key={lgu} value={lgu}>{lgu}</option>
                ))}
              </select>
              <textarea
                required
                rows={4}
                placeholder="Tell us briefly how you'd like to help..."
                className="bp-input"
                style={{ minHeight: "100px" }}
                value={interestNote}
                onChange={(e) => setInterestNote(e.target.value)}
              />
              {interestStatus && (
                <p style={{ margin: 0, fontSize: "0.86rem", fontWeight: 600, color: "var(--blue-deep)" }}>
                  {interestStatus}
                </p>
              )}
              <button type="submit" disabled={submittingInterest} className="bp-btn bp-btn-primary">
                {submittingInterest ? "Sending..." : "Submit interest"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Post Call Modal */}
      {postOpen && (
        <div
          onClick={() => setPostOpen(false)}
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
              <h3 style={{ margin: 0, color: "var(--blue-deep)" }}>Post a Pangasinan open call</h3>
              <button type="button" onClick={() => setPostOpen(false)} className="bp-btn bp-btn-ghost" style={{ minHeight: "2rem", padding: "0.25rem" }}>
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handlePostCall} style={{ display: "grid", gap: "0.75rem" }}>
              <input
                type="text"
                required
                placeholder="Call title (e.g. Adopt Better Dagupan City Portal)"
                className="bp-input"
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
              />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.65rem" }}>
                <select
                  className="bp-input"
                  value={postType}
                  onChange={(e) => setPostType(e.target.value as typeof postType)}
                >
                  <option value="volunteer">Volunteer role</option>
                  <option value="good_first_task">Good first task</option>
                  <option value="venue_resource">Venue &amp; resource</option>
                </select>
                <select
                  className="bp-input"
                  value={postMuni}
                  onChange={(e) => setPostMuni(e.target.value)}
                >
                  {PANGASINAN_LGUS.map((lgu) => (
                    <option key={lgu} value={lgu}>{lgu}</option>
                  ))}
                </select>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.65rem" }}>
                <input
                  type="text"
                  required
                  placeholder="Role tag"
                  className="bp-input"
                  value={postRole}
                  onChange={(e) => setPostRole(e.target.value)}
                />
                <input
                  type="text"
                  required
                  placeholder="Time commitment"
                  className="bp-input"
                  value={postCommitment}
                  onChange={(e) => setPostCommitment(e.target.value)}
                />
              </div>
              <input
                type="text"
                placeholder="Skills (comma-separated)"
                className="bp-input"
                value={postSkills}
                onChange={(e) => setPostSkills(e.target.value)}
              />
              <textarea
                required
                rows={4}
                placeholder="Describe what help is needed..."
                className="bp-input"
                style={{ minHeight: "100px" }}
                value={postDesc}
                onChange={(e) => setPostDesc(e.target.value)}
              />
              {postError && (
                <p style={{ margin: 0, fontSize: "0.84rem", color: "var(--danger-ink)" }}>{postError}</p>
              )}
              <button type="submit" disabled={posting} className="bp-btn bp-btn-primary">
                {posting ? "Publishing..." : "Publish call"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
