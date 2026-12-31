import { requireAdminApi } from "@/lib/adminApi";

export async function POST() {
  const unauthorized = await requireAdminApi();
  if (unauthorized) return unauthorized;
  return Response.json(
    { success: false, error: "news_automation_disabled" },
    { status: 410, headers: { "Cache-Control": "no-store" } },
  );
}
