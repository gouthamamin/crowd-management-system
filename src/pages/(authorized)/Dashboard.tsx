import { useState, type ReactNode } from "react";
import type { IconType } from "react-icons";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoHome, IoPeople } from "react-icons/io5";

enum DashboardTabs {
  OVERVIEW = "overview",
  CROWD_ENTRIES = "crowd_entries"
};

interface iDashboardTabs {
  id: DashboardTabs;
  label: string;
  icon: IconType;
};

const tabs: iDashboardTabs[] = [
  { id: DashboardTabs.OVERVIEW, label: "Overview", icon: IoHome },
  { id: DashboardTabs.CROWD_ENTRIES, label: "Crowd Entries", icon: IoPeople },
];

const tabContent: Record<DashboardTabs, ReactNode> = {
  [DashboardTabs.OVERVIEW]: <h1>Overview</h1>,
  [DashboardTabs.CROWD_ENTRIES]: <h1>Crowd Entries</h1>,
};

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<DashboardTabs>(DashboardTabs.OVERVIEW);

  return (
    <div className="w-full h-screen flex">
      {/* sidebar */}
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

      {/* content */}
      <div className="w-[85%] p-6">
        {tabContent[activeTab]}
      </div>
    </div>
  );
};

export default Dashboard;