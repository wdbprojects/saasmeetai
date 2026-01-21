import LoginPage from "@/modules/presentation/auth/login-page";
import { routes } from "@/config/routes";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const LoginPageMain = async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session) redirect(routes.home);
  return <LoginPage />;
};

export default LoginPageMain;
