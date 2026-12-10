import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";
import { PortalFooter } from "@/components/PortalFooter";
import { PortalHeader } from "@/components/PortalHeader";
import { getVolunteerContext } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Chapter Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const ctx = await getVolunteerContext();
  if (ctx.status !== "authenticated") {
    redirect("/login");
  }
  if (!ctx.isAdmin) {
    redirect("/");
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <PortalHeader isAdmin />
      <main style={{ flex: 1, padding: "2.5rem 0" }}>
        <AdminDashboardClient />
      </main>
      <PortalFooter />
    </div>
  );
}
