import { useState } from "react";
import type { iDashboardHeaderProps } from "../types";
import AlertModal from "./modals/AlertModal";
import SiteSelector from "./SiteSelector";
import { FaRegBell } from "react-icons/fa6";

const DashboardHeader = (props: iDashboardHeaderProps) => {
  const { sites, selectedSiteId, onSiteChange, alerts } = props;
  const [isAlertsOpen, setIsAlertsOpen] = useState(false);

  return (
    <div className="bg-surface p-3 sm:p-4 flex flex-wrap items-center justify-between sm:justify-start gap-2 sm:gap-4 border-b border-border">
      <h1 className="text-sm sm:text-base font-medium tracking-wide">
        Crowd Solutions
      </h1>
      <div className="hidden sm:block h-5 w-px bg-border" />

      <div className="flex-1 flex justify-between items-center">
        <SiteSelector
          sites={sites}
          selectedSiteId={selectedSiteId}
          onSiteChange={onSiteChange}
        />

        <div className="relative inline-flex cursor-pointer" onClick={() => setIsAlertsOpen(true)}>
          <FaRegBell className="w-5 h-5" />
          {alerts.length > 0 && <span className="absolute -top-1.5 -right-1.5 min-w-4 h-4 px-1 flex items-center justify-center rounded-full bg-error text-white text-[10px] font-medium leading-none">
            {alerts.length > 99 ? "99+" : alerts.length}
          </span>}
        </div>
      </div>

      {isAlertsOpen && (
        <div className="fixed inset-0 z-50 bg-black/30" onClick={() => setIsAlertsOpen(false)}>
          <AlertModal data={alerts} closeCallback={() => setIsAlertsOpen(false)} />
        </div>
      )}
    </div>
  );
};

export default DashboardHeader;
