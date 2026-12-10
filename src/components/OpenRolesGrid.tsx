import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PANGASINAN_ROLES } from "@/lib/pangasinan-data";

export function OpenRolesGrid() {
  return (
    <>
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
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "0.5rem",
                  marginBottom: "0.55rem",
                }}
              >
                <h3 style={{ margin: 0, fontSize: "1.02rem", color: "var(--blue-deep)" }}>
                  {role.title}
                </h3>
                <span className="bp-badge bp-badge-gold" style={{ flexShrink: 0 }}>
                  {role.commitment}
                </span>
              </div>
              <p
                style={{
                  margin: "0 0 0.8rem",
                  fontSize: "0.88rem",
                  color: "var(--ink-soft)",
                  lineHeight: 1.55,
                }}
              >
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
            <div style={{ paddingTop: "0.55rem", borderTop: "1px solid var(--line)" }}>
              <Link
                href={`/register?role=${encodeURIComponent(role.title)}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.35rem",
                  fontSize: "0.84rem",
                  fontWeight: 700,
                  color: "var(--blue-bright)",
                  textDecoration: "none",
                }}
              >
                <span>Apply for this role</span>
                <ArrowRight size={14} />
              </Link>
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
            Writers, translators, archivists, barangay researchers, and students — apply directly and tell us how you want to help Pangasinan.
          </p>
        </div>
        <Link href="/register" className="bp-btn bp-btn-navy">
          <span>Apply for membership</span>
          <ArrowRight size={15} />
        </Link>
      </div>
    </>
  );
}
