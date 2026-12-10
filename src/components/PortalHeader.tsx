"use client";

import { useState } from "react";
import { useAuth, UserButton } from "@clerk/nextjs";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const NAV_ITEMS = [
  { label: "Open roles", href: "/#open-roles" },
  { label: "Opportunities", href: "/opportunities" },
  { label: "Volunteers", href: "/volunteers" },
  { label: "Projects", href: "/projects" },
  { label: "Contribute", href: "/contribute" },
];

export function PortalHeader({ isAdmin = false }: { isAdmin?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isSignedIn, isLoaded } = useAuth();

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 40,
        backgroundColor: "var(--paper)",
        borderBottom: "3px solid var(--blue-deep)",
      }}
    >
      <div
        className="bp-container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          minHeight: "4.25rem",
        }}
      >
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.65rem",
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          <Image src="/logo.png" alt="Better Pangasinan" width={38} height={38} />
          <div>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "1.02rem",
                lineHeight: 1.1,
                color: "var(--blue-deep)",
              }}
            >
              Better Pangasinan
            </div>
            <div
              style={{
                fontSize: "0.72rem",
                fontStyle: "italic",
                color: "var(--ink-soft)",
              }}
            >
              Provincial Volunteers
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="bp-nav-desktop"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.35rem",
          }}
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="bp-btn bp-btn-ghost"
              style={{
                minHeight: "2.2rem",
                padding: "0 0.75rem",
                fontSize: "0.86rem",
                fontWeight: 600,
              }}
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://www.betterpangasinan.org"
            target="_blank"
            rel="noopener noreferrer"
            className="bp-btn bp-btn-ghost"
            style={{
              minHeight: "2.2rem",
              padding: "0 0.75rem",
              fontSize: "0.86rem",
              fontWeight: 600,
            }}
          >
            <span>Portal</span>
            <ArrowUpRight size={14} />
          </a>
        </nav>

        {/* Right Auth Actions (Desktop) */}
        <div
          className="bp-nav-desktop"
          style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexShrink: 0 }}
        >
          {isLoaded && !isSignedIn && (
            <>
              <Link
                href="/login"
                className="bp-btn bp-btn-outline"
                style={{ minHeight: "2.25rem", padding: "0 0.95rem", fontSize: "0.84rem" }}
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="bp-btn bp-btn-primary"
                style={{ minHeight: "2.25rem", padding: "0 1rem", fontSize: "0.84rem" }}
              >
                Join chapter
              </Link>
            </>
          )}
          {isLoaded && isSignedIn && (
            <>
              <Link
                href="/register"
                className="bp-btn bp-btn-outline"
                style={{ minHeight: "2.25rem", padding: "0 0.9rem", fontSize: "0.84rem" }}
              >
                My Profile
              </Link>
              {isAdmin && (
                <Link
                  href="/admin"
                  className="bp-btn bp-btn-navy"
                  style={{ minHeight: "2.25rem", padding: "0 0.9rem", fontSize: "0.84rem" }}
                >
                  Admin
                </Link>
              )}
              <UserButton />
            </>
          )}
        </div>

        {/* Mobile & Tablet Right Actions: Avatar + Hamburger */}
        <div
          className="bp-nav-mobile"
          style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexShrink: 0 }}
        >
          {isLoaded && isSignedIn && <UserButton />}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="bp-btn bp-btn-ghost"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            style={{ padding: "0.4rem", minHeight: "2.35rem" }}
          >
            {menuOpen ? <X size={22} color="#01407f" /> : <Menu size={22} color="#01407f" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Menu Panel */}
      {menuOpen && (
        <div
          className="bp-nav-mobile"
          style={{
            backgroundColor: "var(--paper)",
            borderTop: "1px solid var(--line)",
            padding: "0.85rem 1.25rem 1.15rem",
            display: "grid",
            gap: "0.45rem",
          }}
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="bp-btn bp-btn-ghost"
              style={{ justifyContent: "flex-start", width: "100%" }}
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://www.betterpangasinan.org"
            target="_blank"
            rel="noopener noreferrer"
            className="bp-btn bp-btn-ghost"
            style={{ justifyContent: "flex-start", width: "100%" }}
          >
            <span>Main Portal</span>
            <ArrowUpRight size={14} />
          </a>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isLoaded && isSignedIn && isAdmin ? "1fr 1fr" : !isSignedIn ? "1fr 1fr" : "1fr",
              gap: "0.5rem",
              marginTop: "0.5rem",
              paddingTop: "0.75rem",
              borderTop: "1px solid var(--line)",
            }}
          >
            {isLoaded && !isSignedIn && (
              <>
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="bp-btn bp-btn-outline"
                >
                  Sign in
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMenuOpen(false)}
                  className="bp-btn bp-btn-primary"
                >
                  Join chapter
                </Link>
              </>
            )}
            {isLoaded && isSignedIn && (
              <>
                <Link
                  href="/register"
                  onClick={() => setMenuOpen(false)}
                  className="bp-btn bp-btn-outline"
                >
                  My Profile
                </Link>
                {isAdmin && (
                  <Link
                    href="/admin"
                    onClick={() => setMenuOpen(false)}
                    className="bp-btn bp-btn-navy"
                  >
                    Admin
                  </Link>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
