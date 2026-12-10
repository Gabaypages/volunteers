import type { Metadata } from "next";
import { SignUp } from "@clerk/nextjs";
import { CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { PortalFooter } from "@/components/PortalFooter";
import { PortalHeader } from "@/components/PortalHeader";

export const metadata: Metadata = {
  title: "Sign Up",
  robots: { index: false, follow: false },
};

export default function SignUpPage() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", backgroundColor: "var(--bg)" }}>
      <PortalHeader />

      <main style={{ flex: 1, padding: "3rem 0" }}>
        <div className="bp-container bp-auth-grid">
          {/* Left Chapter Context */}
          <div>
            <span className="bp-badge bp-badge-gold" style={{ marginBottom: "0.9rem" }}>
              Join the Pangasinan Chapter
            </span>
            <h1
              style={{
                fontSize: "clamp(1.85rem, 3.4vw, 2.5rem)",
                lineHeight: 1.15,
                margin: "0 0 0.75rem",
                color: "var(--blue-deep)",
              }}
            >
              Build public tools for Pangasinan.
            </h1>
            <p style={{ margin: "0 0 1.5rem", color: "var(--ink-soft)", lineHeight: 1.65, maxWidth: "34rem" }}>
              Create your account first, then finish your 4-step Pangasinan volunteer profile to join our public directory.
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
                <ShieldCheck size={17} color="#14532d" />
                <span>Free and open to all Pangasinan developers, researchers, and localizers</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.9rem", color: "var(--ink)" }}>
                <MapPin size={17} color="#01407f" />
                <span>Represent your Pangasinan city or municipality</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.9rem", color: "var(--ink)" }}>
                <CheckCircle2 size={17} color="#1a6fd1" />
                <span>Get your verified <span className="mono">BP-YYYY-NNN</span> volunteer ID</span>
              </div>
            </div>
          </div>

          {/* Right Sign-Up Card */}
          <div style={{ display: "grid", gap: "0.85rem", justifyItems: "center" }}>
            <SignUp fallbackRedirectUrl="/register" signInUrl="/login" />
            <p style={{ fontSize: "0.86rem", color: "var(--ink-soft)", textAlign: "center", margin: 0 }}>
              Already have an account?{" "}
              <Link href="/login" style={{ color: "var(--blue-bright)", fontWeight: 700, textDecoration: "none" }}>
                Sign in here →
              </Link>
            </p>
          </div>
        </div>
      </main>

      <PortalFooter />
    </div>
  );
}
