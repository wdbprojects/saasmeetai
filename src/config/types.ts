import { Dispatch, ReactNode, SetStateAction } from "react";
import { User as AuthUser } from "better-auth";

export type LayoutPropsMain = {
  children: ReactNode;
};

export interface ISidebarProps {
  user: AuthUser | null | undefined;
}

export interface ISearchCommandProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}

export interface ILoadingStateProps {
  title: string;
  description: string;
}
