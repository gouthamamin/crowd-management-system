import { GiHamburgerMenu } from "react-icons/gi";
import { type iDashboardTabs } from "../pages/(authorized)/Dashboard";
import { IoHome, IoPeople } from "react-icons/io5";

export enum DashboardTabs {
  OVERVIEW = "overview",
  CROWD_ENTRIES = "crowd_entries"
};

const tabs: iDashboardTabs[] = [
  { id: DashboardTabs.OVERVIEW, label: "Overview", icon: IoHome },
  { id: DashboardTabs.CROWD_ENTRIES, label: "Crowd Entries", icon: IoPeople },
];

interface iSidebarProps {
  activeTab: DashboardTabs;
  setActiveTab: (tabId: DashboardTabs) => void;
};

const Sidebar = (props: iSidebarProps) => {
  const { activeTab, setActiveTab } = props;
  return (
    <div className="w-[15%] h-full bg-primary text-white flex flex-col px-2 py-4">

      <div className="w-full flex items-center justify-between">
        <h1 className="text-xl uppercase">cms</h1>
        <GiHamburgerMenu className="cursor-pointer" />
      </div>

      <nav className="flex flex-col gap-2 mt-8">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2.5 text-left px-3 py-2 rounded-md text-sm cursor-pointer ${activeTab === tab.id ? "bg-white/20 font-medium" : "hover:bg-white/10"
                }`}
            >
              <Icon />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

    </div>
  );
};

export default Sidebar;