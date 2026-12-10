"use client";

import { useEffect, useState } from "react";
import { SignInButton, useAuth } from "@clerk/nextjs";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { PANGASINAN_LGUS, PANGASINAN_ROLES } from "@/lib/pangasinan-data";

interface VolunteerProfile {
  id: string;
  memberCode: string;
  fullName: string;
  email: string;
  municipality: string;
  primaryRole: string;
  secondaryRole: string | null;
  experienceLevel: string;
  skillsJson: string;
  bio: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  portfolioUrl: string | null;
  status: "pending" | "approved" | "rejected";
  joinedYear: number;
}

const STORAGE_KEY = "bp_volunteers_draft_v1";

const STEPS = [
  { num: 1, title: "Account", desc: "Sign in & confirm your name" },
  { num: 2, title: "Pangasinan & Role", desc: "Your LGU and primary track" },
  { num: 3, title: "Skills", desc: "What you can help build" },
  { num: 4, title: "Finish", desc: "Links & chapter agreement" },
];

export function RegisterWizardClient({
  initialEmail,
  initialName,
  initialVolunteer,
  initialRole,
}: {
  initialEmail: string;
  initialName: string | null;
  initialVolunteer: VolunteerProfile | null;
  initialRole?: string | null;
}) {
  const { isSignedIn } = useAuth();
  const [step, setStep] = useState(isSignedIn ? 2 : 1);
  const [volunteer, setVolunteer] = useState<VolunteerProfile | null>(initialVolunteer);

  const matchedInitialRole =
    initialRole && PANGASINAN_ROLES.some((r) => r.title === initialRole)
      ? initialRole
      : null;

  const [fullName, setFullName] = useState(initialVolunteer?.fullName || initialName || "");
  const [municipality, setMunicipality] = useState(
    initialVolunteer?.municipality || PANGASINAN_LGUS[0]
  );
  const [primaryRole, setPrimaryRole] = useState(
    initialVolunteer?.primaryRole || matchedInitialRole || PANGASINAN_ROLES[0].title
  );
  const [secondaryRole, setSecondaryRole] = useState(initialVolunteer?.secondaryRole || "");
  const [experienceLevel, setExperienceLevel] = useState<"beginner" | "intermediate" | "experienced">(
    (initialVolunteer?.experienceLevel as "beginner" | "intermediate" | "experienced") || "intermediate"
  );
  const [skillsText, setSkillsText] = useState(
    initialVolunteer ? (JSON.parse(initialVolunteer.skillsJson) as string[]).join(", ") : ""
  );
  const [bio, setBio] = useState(initialVolunteer?.bio || "");
  const [githubUrl, setGithubUrl] = useState(initialVolunteer?.githubUrl || "");
  const [linkedinUrl, setLinkedinUrl] = useState(initialVolunteer?.linkedinUrl || "");
  const [portfolioUrl, setPortfolioUrl] = useState(initialVolunteer?.portfolioUrl || "");
  const [agreed, setAgreed] = useState(Boolean(initialVolunteer));
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

  // Restore draft from localStorage if not yet submitted
  useEffect(() => {
    if (initialVolunteer || typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const d = JSON.parse(raw) as Record<string, string>;
      if (d.fullName && !fullName) setFullName(d.fullName);
      if (d.municipality) setMunicipality(d.municipality);
      if (d.primaryRole) setPrimaryRole(d.primaryRole);
      if (d.secondaryRole) setSecondaryRole(d.secondaryRole);
      if (d.skillsText) setSkillsText(d.skillsText);
      if (d.bio) setBio(d.bio);
      if (d.githubUrl) setGithubUrl(d.githubUrl);
    } catch {
      // ignore invalid draft
    }
  }, [initialVolunteer, fullName]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        fullName,
        municipality,
        primaryRole,
        secondaryRole,
        skillsText,
        bio,
        githubUrl,
      })
    );
  }, [fullName, municipality, primaryRole, secondaryRole, skillsText, bio, githubUrl]);

  useEffect(() => {
    if (isSignedIn && step === 1) {
      setStep(2);
    }
  }, [isSignedIn, step]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSavedBanner(null);

    const skills = skillsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (!agreed) {
      setErrorMsg("Please agree to the chapter Code of Conduct and Privacy Notice.");
      return;
    }
    if (skills.length === 0) {
      setErrorMsg("Please list at least one skill (comma-separated).");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/volunteer/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          municipality,
          primaryRole,
          secondaryRole: secondaryRole || null,
          experienceLevel,
          skills,
          bio: bio || null,
          githubUrl: githubUrl || null,
          linkedinUrl: linkedinUrl || null,
          portfolioUrl: portfolioUrl || null,
        }),
      });
      const data = (await res.json()) as { volunteer?: VolunteerProfile; error?: string };
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to save application");
        return;
      }
      if (data.volunteer) {
        setVolunteer(data.volunteer);
        localStorage.removeItem(STORAGE_KEY);
        setSavedBanner("Application saved! Your Pangasinan chapter profile is up to date.");
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      className="bp-container"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
        gap: "2rem",
        alignItems: "start",
      }}
    >
      {/* Left Intro & 4-Step Progress */}
      <div>
        <div className="bp-eyebrow" style={{ marginBottom: "0.45rem" }}>
          Pangasinan Chapter Membership
        </div>
        <h1 style={{ fontSize: "clamp(1.75rem, 3vw, 2.3rem)", margin: "0 0 0.65rem", color: "var(--blue-deep)" }}>
          Tayo ang gumagawa para sa Pangasinan.
        </h1>
        <p style={{ margin: "0 0 1.5rem", color: "var(--ink-soft)", lineHeight: 1.65 }}>
          Four short steps, about five minutes. Once approved by a chapter maintainer, you receive a verified <span className="mono">BP-YYYY-NNN</span> volunteer ID and appear in the Pangasinan directory.
        </p>

        <div style={{ display: "grid", gap: "0.65rem" }}>
          {STEPS.map((s) => {
            const active = step === s.num;
            const done = step > s.num || Boolean(volunteer);
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => {
                  if (s.num === 1 || isSignedIn) setStep(s.num);
                }}
                className="bp-card"
                style={{
                  padding: "0.85rem 1rem",
                  textAlign: "left",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  cursor: s.num === 1 || isSignedIn ? "pointer" : "not-allowed",
                  borderColor: active ? "var(--blue-deep)" : "var(--line)",
                  backgroundColor: active ? "var(--blue-soft)" : "var(--paper)",
                  boxShadow: "none",
                }}
              >
                <span
                  className={done ? "bp-badge bp-badge-ok mono" : active ? "bp-badge bp-badge-gold mono" : "bp-badge bp-badge-blue mono"}
                >
                  {s.num}
                </span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: "0.92rem", color: "var(--blue-deep)" }}>
                    {s.title}
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "var(--ink-soft)" }}>{s.desc}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Application Card */}
      <div className="bp-card" style={{ padding: "1.6rem", borderTop: "4px solid var(--blue-deep)" }}>
        {volunteer && (
          <div
            style={{
              padding: "0.85rem 1rem",
              borderRadius: "12px",
              backgroundColor: volunteer.status === "approved" ? "var(--ok-soft)" : "var(--gold-soft)",
              color: volunteer.status === "approved" ? "var(--ok-ink)" : "var(--gold-ink)",
              marginBottom: "1.1rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "0.5rem",
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", fontWeight: 700, fontSize: "0.86rem" }}>
              {volunteer.status === "approved" ? <ShieldCheck size={16} /> : <CheckCircle2 size={16} />}
              <span>
                {volunteer.status === "approved"
                  ? `Verified Chapter Member · ${volunteer.memberCode}`
                  : `Application Pending Review · ${volunteer.memberCode}`}
              </span>
            </div>
            <Link href="/volunteers" style={{ fontSize: "0.8rem", fontWeight: 700, color: "inherit" }}>
              Directory →
            </Link>
          </div>
        )}

        <h2 style={{ margin: "0 0 0.3rem", color: "var(--blue-deep)", fontSize: "1.25rem" }}>
          {volunteer ? "Update your volunteer profile" : "Apply for membership"}
        </h2>
        <p style={{ margin: "0 0 1.25rem", fontSize: "0.84rem", color: "var(--ink-soft)" }}>
          We keep your progress on this device while you fill it out.
        </p>

        {!isSignedIn ? (
          <div style={{ display: "grid", gap: "0.9rem" }}>
            <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--ink)" }}>
              Step 1: Sign in with your Google or email account to link your Pangasinan chapter profile.
            </p>
            <SignInButton mode="modal" forceRedirectUrl="/register">
              <button type="button" className="bp-btn bp-btn-primary" style={{ width: "100%" }}>
                Continue to sign in
              </button>
            </SignInButton>
            <Link href="/login" className="bp-btn bp-btn-outline" style={{ width: "100%" }}>
              Go to sign-in page
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1rem" }}>
            {step === 2 && (
              <>
                <div>
                  <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, marginBottom: "0.35rem" }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    className="bp-input"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                  />
                  <div style={{ fontSize: "0.75rem", color: "var(--ink-soft)", marginTop: "0.25rem" }}>
                    Signed in as {initialEmail}
                  </div>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, marginBottom: "0.35rem" }}>
                    Pangasinan City / Municipality
                  </label>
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

                <div>
                  <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, marginBottom: "0.35rem" }}>
                    Primary Role
                  </label>
                  <select
                    className="bp-input"
                    value={primaryRole}
                    onChange={(e) => setPrimaryRole(e.target.value)}
                  >
                    {PANGASINAN_ROLES.map((r) => (
                      <option key={r.id} value={r.title}>{r.title}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, marginBottom: "0.35rem" }}>
                    Secondary Role (optional)
                  </label>
                  <select
                    className="bp-input"
                    value={secondaryRole}
                    onChange={(e) => setSecondaryRole(e.target.value)}
                  >
                    <option value="">None</option>
                    {PANGASINAN_ROLES.map((r) => (
                      <option key={r.id} value={r.title}>{r.title}</option>
                    ))}
                  </select>
                </div>

                <button type="button" onClick={() => setStep(3)} className="bp-btn bp-btn-primary">
                  Next: Skills →
                </button>
              </>
            )}

            {step === 3 && (
              <>
                <div>
                  <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, marginBottom: "0.35rem" }}>
                    Experience Level
                  </label>
                  <select
                    className="bp-input"
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value as typeof experienceLevel)}
                  >
                    <option value="beginner">Beginner / Student</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="experienced">Experienced</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, marginBottom: "0.35rem" }}>
                    Skills (comma-separated)
                  </label>
                  <input
                    type="text"
                    required
                    className="bp-input"
                    value={skillsText}
                    onChange={(e) => setSkillsText(e.target.value)}
                    placeholder="e.g. TypeScript, Pangasinan translation, Budget research"
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, marginBottom: "0.35rem" }}>
                    Short Bio (optional)
                  </label>
                  <textarea
                    rows={3}
                    className="bp-input"
                    style={{ minHeight: "88px" }}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Tell Pangasinan maintainers what you'd like to help build..."
                  />
                </div>

                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button type="button" onClick={() => setStep(2)} className="bp-btn bp-btn-outline" style={{ flex: 1 }}>
                    ← Back
                  </button>
                  <button type="button" onClick={() => setStep(4)} className="bp-btn bp-btn-primary" style={{ flex: 1 }}>
                    Next: Finish →
                  </button>
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <div>
                  <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, marginBottom: "0.35rem" }}>
                    GitHub URL (optional)
                  </label>
                  <input
                    type="url"
                    className="bp-input"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    placeholder="https://github.com/username"
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, marginBottom: "0.35rem" }}>
                    LinkedIn or Portfolio URL (optional)
                  </label>
                  <input
                    type="url"
                    className="bp-input"
                    value={linkedinUrl || portfolioUrl}
                    onChange={(e) => {
                      setLinkedinUrl(e.target.value);
                      setPortfolioUrl(e.target.value);
                    }}
                    placeholder="https://..."
                  />
                </div>

                <label style={{ display: "flex", alignItems: "flex-start", gap: "0.55rem", fontSize: "0.84rem", color: "var(--ink-soft)", cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    style={{ marginTop: "0.2rem" }}
                  />
                  <span>
                    I agree to the Better Pangasinan{" "}
                    <Link href="/code-of-conduct" style={{ color: "var(--blue-bright)" }}>Code of Conduct</Link>,{" "}
                    <Link href="/privacy" style={{ color: "var(--blue-bright)" }}>Privacy Notice</Link>, and{" "}
                    <Link href="/terms" style={{ color: "var(--blue-bright)" }}>Terms</Link>.
                  </span>
                </label>

                {errorMsg && (
                  <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--danger-ink)", fontWeight: 600 }}>
                    {errorMsg}
                  </p>
                )}
                {savedBanner && (
                  <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--ok-ink)", fontWeight: 600 }}>
                    {savedBanner}
                  </p>
                )}

                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button type="button" onClick={() => setStep(3)} className="bp-btn bp-btn-outline" style={{ flex: 1 }}>
                    ← Back
                  </button>
                  <button type="submit" disabled={saving} className="bp-btn bp-btn-primary" style={{ flex: 2 }}>
                    {saving ? "Saving..." : volunteer ? "Save profile" : "Submit application"}
                  </button>
                </div>
              </>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
