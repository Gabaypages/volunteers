import type { Metadata } from "next";
import { SignIn } from "@clerk/nextjs";
import { CheckCircle2, MapPin, Users } from "lucide-react";
import Link from "next/link";
import { PortalFooter } from "@/components/PortalFooter";
import { PortalHeader } from "@/components/PortalHeader";

export const metadata: Metadata = {
  title: "Sign In",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", backgroundColor: "var(--bg)" }}>
      <PortalHeader />

      <main style={{ flex: 1, padding: "3rem 0" }}>
        <div className="bp-container bp-auth-grid">
          {/* Left Chapter Context */}
          <div>
            <span className="bp-badge bp-badge-gold" style={{ marginBottom: "0.9rem" }}>
              Pangasinan Civic Tech Chapter
            </span>
            <h1
              style={{
                fontSize: "clamp(1.85rem, 3.4vw, 2.5rem)",
                lineHeight: 1.15,
                margin: "0 0 0.75rem",
                color: "var(--blue-deep)",
              }}
            >
              Welcome back, Pangasinan builder.
            </h1>
            <p style={{ margin: "0 0 1.5rem", color: "var(--ink-soft)", lineHeight: 1.65, maxWidth: "34rem" }}>
              Sign in to manage your verified volunteer profile, post open calls for your municipality, or submit new Pangasinan civic tools.
            </p>

            <div
              className="bp-card"
              style={{
                padding: "1.25rem",
                borderTop: "3px solid var(--blue-deep)",
                display: "grid",
                gap: "0.75rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.9rem", color: "var(--ink)" }}>
                <CheckCircle2 size={17} color="#14532d" />
                <span>Update your <span className="mono">BP-YYYY-NNN</span> directory card</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.9rem", color: "var(--ink)" }}>
                <MapPin size={17} color="#01407f" />
                <span>Adopt or maintain any of Pangasinan&apos;s 44 municipalities &amp; 4 cities</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.9rem", color: "var(--ink)" }}>
                <Users size={17} color="#1a6fd1" />
                <span>Publish open volunteer &amp; meetup venue calls</span>
              </div>
            </div>
          </div>

          {/* Right Sign-In Card */}
          <div style={{ display: "grid", gap: "0.85rem", justifyItems: "center" }}>
            <SignIn fallbackRedirectUrl="/register" signUpUrl="/sign-up" />
            <p style={{ fontSize: "0.86rem", color: "var(--ink-soft)", textAlign: "center", margin: 0 }}>
              New to the Pangasinan chapter?{" "}
              <Link href="/register" style={{ color: "var(--blue-bright)", fontWeight: 700, textDecoration: "none" }}>
                Start your 4-step application →
              </Link>
            </p>
          </div>
        </div>
      </main>

      <PortalFooter />
    </div>
  );
}
