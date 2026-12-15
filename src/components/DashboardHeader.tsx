import type { iDashboardHeaderProps } from "../types";
import SiteSelector from "./SiteSelector";

const DashboardHeader = (props: iDashboardHeaderProps) => {
  const { sites, selectedSiteId, onSiteChange } = props;

  return (
    <div className="bg-surface p-3 sm:p-4 flex flex-wrap items-center justify-between sm:justify-start gap-2 sm:gap-4 border-b border-border">
      <h1 className="text-sm sm:text-base font-medium tracking-wide">
        Crowd Solutions
      </h1>
      <div className="hidden sm:block h-5 w-px bg-border" />
      <SiteSelector
        sites={sites}
        selectedSiteId={selectedSiteId}
        onSiteChange={onSiteChange}
      />
    </div>
  );
};

export default DashboardHeader;
