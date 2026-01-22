import { routes } from "@/config/routes";
import { BotIcon, Gauge, StarIcon, VideoIcon } from "lucide-react";

export const sidebarData = {
  navMain: [
    {
      id: 1,
      title: "Getting Started",
      url: "#",
      items: [
        {
          id: 1,
          title: "Dashboard",
          url: routes.dashboard,
          icon: Gauge,
        },
        { id: 2, title: "Meetings", url: routes.meetings, icon: VideoIcon },
        { id: 3, title: "Agents", url: routes.agents, icon: BotIcon },
      ],
    },
    {
      id: 2,
      title: "Become Premium",
      url: "#",
      items: [{ id: 1, title: "Upgrade", url: routes.upgrade, icon: StarIcon }],
    },
  ],
  user: {
    name: "Scarlett Johansson",
    email: "scarlett@hottt.com",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
  },
};
