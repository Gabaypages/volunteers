"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, Shield, X } from "lucide-react";

interface AdminVolunteerItem {
  id: string;
  memberCode: string;
  fullName: string;
  email: string;
  municipality: string;
  primaryRole: string;
  skillsJson: string;
  status: "pending" | "approved" | "rejected";
  role: "admin" | "member";
  createdAt: number;
}

interface InterestItem {
  id: string;
  opportunityId: string;
  name: string;
  email: string;
  municipality: string | null;
  note: string;
  createdAt: number;
}

export function AdminDashboardClient() {
  const [volunteers, setVolunteers] = useState<AdminVolunteerItem[]>([]);
  const [interests, setInterests] = useState<InterestItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/volunteers");
      if (res.ok) {
        const data = (await res.json()) as {
          volunteers: AdminVolunteerItem[];
          interests: InterestItem[];
        };
        setVolunteers(data.volunteers);
        setInterests(data.interests);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  async function updateVolunteer(id: string, updates: { status?: string; role?: string }) {
    await fetch("/api/admin/volunteers", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...updates }),
    });
    await loadData();
  }

  return (
    <div className="bp-container" style={{ display: "grid", gap: "2rem" }}>
      <div>
        <div className="bp-eyebrow" style={{ marginBottom: "0.4rem" }}>Chapter Admin</div>
        <h1 style={{ margin: "0 0 0.4rem", color: "var(--blue-deep)", fontSize: "2rem" }}>
          Pangasinan Volunteer Applications
        </h1>
        <p style={{ margin: 0, color: "var(--ink-soft)" }}>
          Approve new Pangasinan chapter members and review interest responses to open calls.
        </p>
      </div>

      {loading ? (
        <div className="bp-card" style={{ padding: "2rem", color: "var(--ink-soft)" }}>
          Loading chapter applications...
        </div>
      ) : (
        <>
          <div style={{ display: "grid", gap: "0.85rem" }}>
            {volunteers.map((v) => {
              const skills = JSON.parse(v.skillsJson) as string[];
              return (
                <div
                  key={v.id}
                  className="bp-card"
                  style={{
                    padding: "1.15rem",
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "1rem",
                  }}
                >
                  <div style={{ minWidth: 0, flex: "1 1 280px" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", alignItems: "center", marginBottom: "0.3rem" }}>
                      <strong style={{ color: "var(--blue-deep)", fontSize: "1.02rem" }}>{v.fullName}</strong>
                      <span className="bp-badge bp-badge-blue mono">{v.memberCode}</span>
                      <span
                        className={
                          v.status === "approved"
                            ? "bp-badge bp-badge-ok"
                            : v.status === "rejected"
                              ? "bp-badge bp-badge-danger"
                              : "bp-badge bp-badge-gold"
                        }
                      >
                        {v.status}
                      </span>
                      {v.role === "admin" && <span className="bp-badge bp-badge-blue">Admin</span>}
                    </div>
                    <div style={{ fontSize: "0.84rem", color: "var(--ink-soft)", marginBottom: "0.35rem" }}>
                      {v.email} · {v.municipality} · {v.primaryRole}
                    </div>
                    <div style={{ fontSize: "0.78rem", color: "var(--ink-soft)" }}>
                      Skills: {skills.join(", ")}
                    </div>
                  </div>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                    {v.status !== "approved" && (
                      <button
                        type="button"
                        onClick={() => void updateVolunteer(v.id, { status: "approved" })}
                        className="bp-btn bp-btn-primary"
                        style={{ minHeight: "2.1rem", padding: "0 0.85rem", fontSize: "0.8rem" }}
                      >
                        <Check size={14} />
                        <span>Approve</span>
                      </button>
                    )}
                    {v.status !== "rejected" && (
                      <button
                        type="button"
                        onClick={() => void updateVolunteer(v.id, { status: "rejected" })}
                        className="bp-btn bp-btn-outline"
                        style={{ minHeight: "2.1rem", padding: "0 0.85rem", fontSize: "0.8rem" }}
                      >
                        <X size={14} />
                        <span>Reject</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        void updateVolunteer(v.id, { role: v.role === "admin" ? "member" : "admin" })
                      }
                      className="bp-btn bp-btn-ghost"
                      style={{ minHeight: "2.1rem", padding: "0 0.75rem", fontSize: "0.8rem" }}
                    >
                      <Shield size={14} />
                      <span>{v.role === "admin" ? "Remove Admin" : "Make Admin"}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div>
            <h2 style={{ margin: "0 0 0.75rem", color: "var(--blue-deep)", fontSize: "1.35rem" }}>
              Recent Opportunity Responses ({interests.length})
            </h2>
            {interests.length === 0 ? (
              <div className="bp-card" style={{ padding: "1.25rem", color: "var(--ink-soft)", fontSize: "0.9rem" }}>
                No responses submitted yet.
              </div>
            ) : (
              <div style={{ display: "grid", gap: "0.75rem" }}>
                {interests.map((item) => (
                  <div key={item.id} className="bp-card" style={{ padding: "1rem" }}>
                    <div style={{ fontWeight: 700, color: "var(--blue-deep)", marginBottom: "0.2rem" }}>
                      {item.name} ({item.email}){item.municipality ? ` · ${item.municipality}` : ""}
                    </div>
                    <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--ink-soft)" }}>{item.note}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
