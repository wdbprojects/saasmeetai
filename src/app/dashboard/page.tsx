import { routes } from "@/config/routes";
import { auth } from "@/lib/auth";
import DashboardPage from "@/modules/presentation/dashboard/dashboard-page";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const DashboardPageMain = async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect(routes.login);
  return <DashboardPage />;
};
export default DashboardPageMain;
