import type { IconType } from "react-icons";

export interface iRequestOptions {
  url: string;
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  headers?: Record<string, string>;
}

export interface iLoginData {
  email: string;
  password: string;
}

export interface iLoginResponse {
  token: string;
}

export interface iSite {
  siteId: string;
  name: string;
}

export enum DashboardTabs {
  OVERVIEW = "overview",
  CROWD_ENTRIES = "crowd_entries",
}

export interface iDashboardTabs {
  id: DashboardTabs;
  label: string;
  icon: IconType;
}

export interface iSidebarProps {
  activeTab: DashboardTabs;
  handleSetActivetab: (tabId: DashboardTabs) => void;
}
