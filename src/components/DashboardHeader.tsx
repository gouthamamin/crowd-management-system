import { IoLocationOutline } from "react-icons/io5";
import type { iDashboardHeaderProps } from "../types";

const DashboardHeader = (props: iDashboardHeaderProps) => {
  const { sites, selectedSiteId, onSiteChange } = props;

  return (
    <div className="bg-surface p-3 sm:p-4 flex flex-wrap items-center justify-between sm:justify-start gap-2 sm:gap-4 border-b border-border">
      <h1 className="text-sm sm:text-base font-medium tracking-wide">
        Crowd Solutions
      </h1>
      <div className="hidden sm:block h-5 w-px bg-border" />
      <div className="flex items-center gap-1.5 border border-border rounded-lg px-2 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm w-fit">
        <IoLocationOutline className="w-4 h-4 shrink-0" />
        <select
          value={selectedSiteId}
          onChange={(e) => onSiteChange(e.target.value)}
          className="bg-transparent focus:outline-none cursor-pointer truncate max-w-30"
        >
          {sites.map((site) => (
            <option key={site.siteId} value={site.siteId}>
              {site.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default DashboardHeader;
