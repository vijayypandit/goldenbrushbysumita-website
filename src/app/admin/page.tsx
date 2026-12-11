import { redirect } from "next/navigation";
import AdminDashboard from "@/components/admin/AdminDashboard";
import { getAdminDashboardData } from "@/lib/admin-data";
import { ADMIN_EMAIL } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { logger } from "@/lib/logger";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  let supabase: Awaited<ReturnType<typeof createSupabaseServerClient>>;
  let email: unknown;
  try {
    supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.auth.getClaims();
    if (error) {
      logger.traceError("AdminPage:Auth", "Failed to verify admin claims", error);
      redirect("/admin/login");
    }
    email = data?.claims?.email;
  } catch (error) {
    if (error instanceof Error && error.message === "NEXT_REDIRECT") {
      throw error;
    }
    const digest =
      typeof error === "object" && error !== null && "digest" in error
        ? String((error as { digest?: unknown }).digest)
        : "";
    if (digest.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    logger.traceError("AdminPage:Auth", "Unexpected error checking admin session", error);
    redirect("/admin/login");
  }

  if (
    typeof email !== "string" ||
    email.toLowerCase() !== ADMIN_EMAIL
  ) {
    redirect("/admin/login");
  }

  const { profile, portfolio } = await getAdminDashboardData(supabase);

  return <AdminDashboard initialProfile={profile} initialPortfolio={portfolio} />;
}
