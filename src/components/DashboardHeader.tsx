import { useModal } from "../hooks/useModal";
import type { iDashboardHeaderProps } from "../types";
import AlertModal from "./modals/AlertModal";
import SiteSelector from "./SiteSelector";
import { FaRegBell } from "react-icons/fa6";

const DashboardHeader = (props: iDashboardHeaderProps) => {
  const { sites, selectedSiteId, onSiteChange, alertCount } = props;
  const { showModal, hideModal } = useModal();

  const handleNotificationIconClick = () => {
    showModal(
      <AlertModal closeCallback={hideModal} />
    );
  };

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

        <div className="relative inline-flex cursor-pointer" onClick={handleNotificationIconClick}>
          <FaRegBell className="w-5 h-5" />
          {alertCount > 0 && <span className="absolute -top-1.5 -right-1.5 min-w-4 h-4 px-1 flex items-center justify-center rounded-full bg-error text-white text-[10px] font-medium leading-none">
            {alertCount > 99 ? "99+" : alertCount}
          </span>}
        </div>
      </div>

    </div>
  );
};

export default DashboardHeader;
