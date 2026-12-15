import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoHome, IoPeople } from "react-icons/io5";
import { DashboardTabs, type iDashboardTabs, type iSidebarProps } from "../types";
import { FaPowerOff } from "react-icons/fa6";
import { useAuth } from "../hooks/useAuth";
import { useModal } from "../hooks/useModal";
import ConfirmationModal from "./modals/ConfirmationModal";

const tabs: iDashboardTabs[] = [
  { id: DashboardTabs.OVERVIEW, label: "Overview", icon: IoHome },
  { id: DashboardTabs.CROWD_ENTRIES, label: "Crowd Entries", icon: IoPeople },
];

const Sidebar = (props: iSidebarProps) => {
  const { activeTab, handleSetActivetab } = props;
  const { logout } = useAuth();
  const { showModal, hideModal } = useModal();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const labelClass = isCollapsed ? "hidden" : "hidden md:block";
  const itemJustifyClass = isCollapsed ? "justify-center" : "justify-center md:justify-start";

  const handleLogout = () => {
    showModal(
      <div className="w-full h-full flex items-center justify-center">
        <ConfirmationModal
          title="Logout"
          description="Are you sure you want to log out?"
          confirmText="Yes"
          cancelText="No"
          submitCallback={() => {
            hideModal();
            logout();
          }}
          closeCallback={hideModal}
        />
      </div>
    );
  };

  return (
    <div
      className={`w-[15%] ${isCollapsed ? "md:w-16" : ""
        } h-full bg-primary text-white flex flex-col px-2 py-4 transition-all duration-200`}
    >
      <div
        className={`w-full flex items-center ${isCollapsed ? "justify-center" : "justify-center md:justify-between"
          }`}
      >
        <h1 className={`${labelClass} text-xl uppercase`}>cms</h1>
        <button
          type="button"
          onClick={() => setIsCollapsed((prev) => !prev)}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="cursor-pointer p-1 rounded hover:bg-white/10"
        >
          <GiHamburgerMenu />
        </button>
      </div>

      <nav className="h-full flex flex-col gap-2 mt-8">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSetActivetab(tab.id)}
              title={isCollapsed ? tab.label : undefined}
              className={`flex items-center ${itemJustifyClass} gap-2.5 text-left px-3 py-2 rounded-md text-sm cursor-pointer ${activeTab === tab.id ? "bg-white/20 font-medium" : "hover:bg-white/10"
                }`}
            >
              <Icon className="shrink-0 w-4 h-4" />
              <span className={labelClass}>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={handleLogout}
        title={isCollapsed ? "Logout" : undefined}
        className={`flex items-center ${itemJustifyClass} gap-2.5 text-left px-3 py-2 rounded-md text-sm cursor-pointer hover:bg-white/10`}
      >
        <FaPowerOff className="shrink-0 w-4 h-4" />
        <span className={labelClass}>Logout</span>
      </button>
    </div>
  );
};

export default Sidebar;