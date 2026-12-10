import Image from "next/image";
import Link from "next/link";

export function PortalFooter() {
  return (
    <footer
      style={{
        backgroundColor: "var(--paper)",
        borderTop: "1px solid var(--line)",
        marginTop: "3.5rem",
        padding: "2.75rem 0 2rem",
      }}
    >
      <div className="bp-container">
        <div
          className="bp-footer-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "2rem",
            paddingBottom: "2rem",
            borderBottom: "1px solid var(--line)",
          }}
        >
          <div className="bp-footer-brand">
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.65rem" }}>
              <Image src="/logo.png" alt="Better Pangasinan" width={34} height={34} />
              <strong style={{ fontFamily: "var(--font-display)", color: "var(--blue-deep)", fontSize: "1rem" }}>
                Better Pangasinan Volunteers
              </strong>
            </div>
            <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--ink-soft)", lineHeight: 1.6 }}>
              Independent, volunteer-led civic technology built by Pangasinenses for our 44 municipalities and 4 cities.
            </p>
          </div>

          <div>
            <div className="bp-eyebrow" style={{ marginBottom: "0.75rem" }}>Get involved</div>
            <div style={{ display: "grid", gap: "0.45rem", fontSize: "0.88rem" }}>
              <Link href="/register" style={{ color: "var(--ink)", textDecoration: "none" }}>Apply for membership</Link>
              <Link href="/#open-roles" style={{ color: "var(--ink)", textDecoration: "none" }}>Open roles</Link>
              <Link href="/contribute" style={{ color: "var(--ink)", textDecoration: "none" }}>Contributing guide</Link>
              <Link href="/code-of-conduct" style={{ color: "var(--ink)", textDecoration: "none" }}>Code of conduct</Link>
              <a
                href="https://discord.gg/g2gkaVBzb"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--ink)", textDecoration: "none" }}
              >
                Discord community
              </a>
            </div>
          </div>

          <div>
            <div className="bp-eyebrow" style={{ marginBottom: "0.75rem" }}>Chapter Directory</div>
            <div style={{ display: "grid", gap: "0.45rem", fontSize: "0.88rem" }}>
              <Link href="/login" style={{ color: "var(--ink)", textDecoration: "none" }}>Sign in</Link>
              <Link href="/opportunities" style={{ color: "var(--ink)", textDecoration: "none" }}>Opportunities</Link>
              <Link href="/volunteers" style={{ color: "var(--ink)", textDecoration: "none" }}>Volunteers</Link>
              <Link href="/projects" style={{ color: "var(--ink)", textDecoration: "none" }}>Projects</Link>
              <Link href="/projects/lgus" style={{ color: "var(--ink)", textDecoration: "none" }}>Pangasinan LGU Portals</Link>
            </div>
          </div>

          <div>
            <div className="bp-eyebrow" style={{ marginBottom: "0.75rem" }}>Better Pangasinan</div>
            <div style={{ display: "grid", gap: "0.45rem", fontSize: "0.88rem" }}>
              <a
                href="https://www.betterpangasinan.org"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--ink)", textDecoration: "none" }}
              >
                betterpangasinan.org
              </a>
              <a
                href="https://mail.betterpangasinan.org"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--ink)", textDecoration: "none" }}
              >
                mail.betterpangasinan.org
              </a>
              <a
                href="https://github.com/jadolation/betterPangasinan"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--ink)", textDecoration: "none" }}
              >
                GitHub repository
              </a>
              <a
                href="mailto:support@betterpangasinan.org"
                style={{ color: "var(--ink)", textDecoration: "none" }}
              >
                support@betterpangasinan.org
              </a>
            </div>
          </div>
        </div>

        <div
          className="bp-footer-bottom"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
            paddingTop: "1.25rem",
            fontSize: "0.82rem",
            color: "var(--ink-soft)",
          }}
        >
          <span>© {new Date().getFullYear()} Better Pangasinan. Built for Pangasinan.</span>
          <div style={{ display: "flex", gap: "1rem" }}>
            <Link href="/privacy" style={{ color: "var(--ink-soft)", textDecoration: "none" }}>Privacy</Link>
            <Link href="/terms" style={{ color: "var(--ink-soft)", textDecoration: "none" }}>Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
