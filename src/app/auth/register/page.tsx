import RegisterPage from "@/modules/presentation/auth/register-page";
import { routes } from "@/config/routes";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const RegisterPageMain = async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session) redirect(routes.home);
  return <RegisterPage />;
};

export default RegisterPageMain;
