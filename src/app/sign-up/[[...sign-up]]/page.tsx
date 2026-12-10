import type { Metadata } from "next";
import { SignUp } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sign Up",
  robots: { index: false, follow: false },
};

export default function SignUpPage() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", backgroundColor: "var(--bg)" }}>
      <header
        style={{
          backgroundColor: "var(--paper)",
          borderBottom: "3px solid var(--blue-deep)",
          padding: "0.75rem 1.25rem",
        }}
      >
        <div
          className="bp-container"
          style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: 0 }}
        >
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.6rem", textDecoration: "none" }}>
            <Image src="/logo.png" alt="Better Pangasinan" width={34} height={34} />
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "var(--blue-deep)" }}>
              Better Pangasinan Volunteers
            </span>
          </Link>
          <Link href="/login" className="bp-btn bp-btn-outline" style={{ minHeight: "2.2rem", fontSize: "0.84rem" }}>
            Sign in
          </Link>
        </div>
      </header>

      <main
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "2rem 1rem",
        }}
      >
        <div style={{ display: "grid", gap: "1rem", justifyItems: "center" }}>
          <SignUp fallbackRedirectUrl="/register" signInUrl="/login" />
          <p style={{ fontSize: "0.85rem", color: "var(--ink-soft)", textAlign: "center" }}>
            Already have an account?{" "}
            <Link href="/login" style={{ color: "var(--blue-bright)", fontWeight: 700, textDecoration: "none" }}>
              Sign in here
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
