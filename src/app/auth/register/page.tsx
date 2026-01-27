import RegisterPage from "@/modules/presentation/auth/register-page";
import { requireUnauth } from "@/lib/auth-utils";

const RegisterPageMain = async () => {
  await requireUnauth();
  return <RegisterPage />;
};

export default RegisterPageMain;
