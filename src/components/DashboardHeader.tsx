import { useState } from "react";
import type { iDashboardHeaderProps } from "../types";
import AlertModal from "./modals/AlertModal";
import SiteSelector from "./SiteSelector";
import { FaRegBell } from "react-icons/fa6";

const DashboardHeader = (props: iDashboardHeaderProps) => {
  const { sites, selectedSiteId, onSiteChange, alerts } = props;
  const [isAlertsOpen, setIsAlertsOpen] = useState(false);
  const [readCount, setReadCount] = useState(0);

  const unreadCount = Math.max(0, alerts.length - readCount);

  const handleOpenAlerts = () => {
    setIsAlertsOpen(true);
    setReadCount(alerts.length);
  };

  const handleCloseAlerts = () => {
    setIsAlertsOpen(false);
    setReadCount(alerts.length);
  };

  return (
    <div className="bg-surface p-3 sm:p-4 flex items-center gap-2 sm:gap-4 border-b border-border">
      <h1 className="text-sm sm:text-base font-medium tracking-wide shrink-0 whitespace-nowrap">
        Crowd Solutions
      </h1>
      <div className="hidden sm:block h-5 w-px bg-border shrink-0" />

      <div className="flex-1 min-w-0 flex justify-between items-center gap-2">
        <SiteSelector
          sites={sites}
          selectedSiteId={selectedSiteId}
          onSiteChange={onSiteChange}
        />

        <div className="relative inline-flex shrink-0 mr-1 cursor-pointer" onClick={handleOpenAlerts}>
          <FaRegBell className="w-5 h-5" />
          {unreadCount > 0 && <span className="absolute -top-1.5 -right-1.5 min-w-4 h-4 px-1 flex items-center justify-center rounded-full bg-error text-white text-[10px] font-medium leading-none">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>}
        </div>
      </div>

      {isAlertsOpen && (
        <div className="fixed inset-0 z-50 bg-black/30" onClick={handleCloseAlerts}>
          <AlertModal data={alerts} closeCallback={handleCloseAlerts} />
        </div>
      )}
    </div>
  );
};

export default DashboardHeader;
