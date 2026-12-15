import type { IconType } from "react-icons";

export interface iRequestOptions {
  endPoint: string;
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

export interface iOccupancyBucket {
  utc: number;
  local: string;
  avg: number;
}

export interface iOccupancyResponse {
  siteId: string;
  fromUtc: number;
  toUtc: number;
  timezone: string;
  buckets: iOccupancyBucket[];
}

export interface iFootfallResponse {
  siteId: string;
  fromUtc: number;
  toUtc: number;
  footfall?: number;
  total?: number;
  count?: number;
}

export interface iDwellResponse {
  siteId: string;
  fromUtc: number;
  toUtc: number;
  avgDwellMinutes: number;
  dwellRecords: number;
}

export interface iDemographicsBucket {
  utc: number;
  local: string;
  male: number;
  female: number;
}
export interface iDemographicsResponse {
  siteId: string;
  fromUtc: number;
  toUtc: number;
  timezone: string;
  buckets: iDemographicsBucket[];
}
export interface iOverviewSummaryProps {
  liveOccupancy: number | null;
  todayFootfall: number | null;
  avgDwellMinutes: number | null;
  occupancyChange?: number | null;
  footfallChange?: number | null;
  dwellChange?: number | null;
  isLoading?: boolean;
}

export interface iEntryExitRecord {
  personId: string;
  personName: string;
  gender: string;
  zoneId: string;
  zoneName: string;
  severity: string;
  entryUtc: number;
  entryLocal: string;
  exitUtc: number | null;
  exitLocal: string | null;
  dwellMinutes: number | null;
}

export interface iEntryExitResponse {
  siteId: string;
  fromUtc: number;
  toUtc: number;
  pageSize: number;
  pageNumber: number;
  totalRecords: number;
  totalPages: number;
  records: iEntryExitRecord[];
}

export interface iDashboardHeaderProps {
  sites: iSite[];
  selectedSiteId: string;
  onSiteChange: (siteId: string) => void;
  alerts: AlertEventPayload[];
}

export interface iSiteSelectorProps {
  sites: iSite[];
  selectedSiteId: string;
  onSiteChange: (siteId: string) => void;
}

export interface iOccupancyChartProps {
  buckets: iOccupancyBucket[];
  isLoading?: boolean;
}

export interface iDemographicsAnalysisChartProps {
  buckets: iDemographicsBucket[];
  isLoading?: boolean;
}

export interface iDemographicsDonutChartProps {
  buckets: iDemographicsBucket[];
  isLoading?: boolean;
}

export interface iOverviewProps {
  siteId: string;
  liveOccupancy?: LiveOccupancyPayload | null;
};

export interface iCrowdEntriesProps {
  siteId: string;
}
export interface iCrowdEntriesTableProps {
  records: iEntryExitRecord[];
  isLoading?: boolean;
}

export interface iPaginationProps {
  currentPage: number;
  totalPages: number | null;
  onPageChange: (page: number) => void;
}

export interface AlertEventPayload {
  direction: string;
  eventId: string;
  personId: string;
  personName: string;
  severity: string;
  siteId: string;
  siteName: string;
  ts: number;
  zoneId: string;
  zoneName: string;
}

export interface LiveOccupancyPayload {
  genderCount: {
    male: number;
    female: number;
  };
  siteId: string;
  siteOccupancy: number;
  ts: number;
  zoneId: string;
  zoneOccupancy: number;
}

export interface iSeverityBadgeProps {
  severity: string;
}
export interface iAlertNotificationCardProps {
  ts: number;
  personName: string;
  direction: string;
  zoneName: string;
  severity: string;
}

export interface iPageHeaderProps {
  title: string;
  dateLabel?: string;
}

export interface iConfirmationModalProps {
  title?: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  submitCallback: () => void;
  closeCallback: () => void;
}