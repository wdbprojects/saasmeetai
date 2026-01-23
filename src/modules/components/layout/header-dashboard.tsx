import DarkMode from "@/components/shared/dark-mode";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import SignOutButton from "../auth/sign-out-button";
import AppLogo from "@/components/shared/app-logo";
import LoginButton from "../auth/login-button";
import { Badge } from "@/components/ui/badge";
import SearchDialog from "@/modules/components/layout/search-dialog";

const HeaderDashboard = async () => {
  const session = await auth.api.getSession({ headers: await headers() });

  return (
    <header className="bg-background fixed top-0 right-0 z-50 h-auto w-full border-b px-2 py-2">
      <div className="container mx-auto flex w-full flex-col items-start justify-between gap-1 sm:flex-row sm:gap-2">
        {/* // MENU & LOGO  & NAV LINKS */}
        <div className="flex-1">
          <AppLogo />
        </div>
        {/* // SEARCH */}
        <div className="hidden flex-1 shrink-0 items-center gap-4 p-1 sm:flex">
          <SearchDialog />
        </div>
        {/* // AUTH & BUTTONS */}
        <div className="flex flex-1 shrink-0 items-center justify-end gap-4 p-1">
          {session && (
            <div>
              <span className="text-muted-foreground text-xs">Signed as: </span>
              <Badge variant="default">{session?.user?.name}</Badge>
            </div>
          )}
          <DarkMode />
          {!session ? <LoginButton /> : <SignOutButton />}
        </div>
      </div>
    </header>
  );
};

export default HeaderDashboard;
