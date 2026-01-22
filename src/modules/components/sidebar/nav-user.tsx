"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { ISidebarProps } from "@/config/types";
// import { sidebarData } from "@/config/data";
import { BadgeCheck, Bell, CreditCard, LogOut } from "lucide-react";
import SignOutButton from "@/modules/components/auth/sign-out-button";

import GeneratedAvatar from "@/modules/components/sidebar/generated-avatar";

const NavUser = ({ user }: ISidebarProps) => {
  // const { user } = sidebarData;
  const { isMobile } = useSidebar();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger className="w-full" asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground w-full cursor-pointer"
              tooltip="User Settings"
            >
              {user?.image ? (
                <Avatar className="h-8 w-8">
                  <AvatarImage
                    src={user?.image}
                    alt={user?.name}
                    className=""
                  />
                  <AvatarFallback className="bg-transparent">SJ</AvatarFallback>
                </Avatar>
              ) : (
                <GeneratedAvatar seed={user?.name || ""} variant="initials" />
              )}
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{user?.name}</span>
                <span className="truncate text-xs">{user?.email}</span>
              </div>
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuGroup>
            <DropdownMenuContent
              className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
              side={isMobile ? "bottom" : "right"}
              align="end"
              sideOffset={4}
            >
              <DropdownMenuLabel className="p-0 font-normal">
                <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                  {user?.image ? (
                    <Avatar className="h-8 w-8">
                      <AvatarImage
                        src={user?.image}
                        alt={user?.name}
                        className=""
                      />
                      <AvatarFallback className="bg-transparent">
                        SJ
                      </AvatarFallback>
                    </Avatar>
                  ) : (
                    <GeneratedAvatar
                      seed={user?.name || ""}
                      variant="initials"
                    />
                  )}

                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">{user?.name}</span>
                    <span className="truncate text-xs">{user?.email}</span>
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem className="cursor-pointer">
                  <BadgeCheck />
                  Account
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  <CreditCard />
                  Billing
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  <Bell />
                  Notifications
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer">
                <SignOutButton className="w-full" variant="destructive" />
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenuGroup>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
};

export default NavUser;
