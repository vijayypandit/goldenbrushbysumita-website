import { createSupabaseServerClient } from "@/lib/supabase/server";
import type {
  PortfolioRow,
  SiteProfileRow,
} from "@/lib/supabase/database.types";
import { logger } from "@/lib/logger";

type SupabaseServerClient = Awaited<ReturnType<typeof createSupabaseServerClient>>;

export async function getAdminDashboardData(
  existingClient?: SupabaseServerClient
): Promise<{
  profile: SiteProfileRow;
  portfolio: PortfolioRow[];
}> {
  const supabase = existingClient ?? (await createSupabaseServerClient());
  const [profileResult, portfolioResult] = await Promise.all([
    supabase.from("site_profile").select("*").eq("id", "main").single(),
    supabase
      .from("portfolio_items")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false }),
  ]);

  if (profileResult.error) {
    const traceId = logger.traceError(
      "AdminData:Profile",
      "Could not load site_profile for admin dashboard",
      profileResult.error
    );
    throw new Error(
      `Could not load the profile (Trace: ${traceId}). Apply the Supabase migration first.`
    );
  }
  if (portfolioResult.error) {
    const traceId = logger.traceError(
      "AdminData:Portfolio",
      "Could not load portfolio_items for admin dashboard",
      portfolioResult.error
    );
    throw new Error(
      `Could not load the portfolio (Trace: ${traceId}). Apply the Supabase migration first.`
    );
  }

  return {
    profile: profileResult.data,
    portfolio: portfolioResult.data,
  };
}
