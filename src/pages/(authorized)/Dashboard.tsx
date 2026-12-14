import { useState, type ReactNode } from "react";
import Sidebar from "../../components/Sidebar";
import { DashboardTabs } from "../../types";

const tabContent: Record<DashboardTabs, ReactNode> = {
  [DashboardTabs.OVERVIEW]: <h1>Overview</h1>,
  [DashboardTabs.CROWD_ENTRIES]: <h1>Crowd Entries</h1>,
};

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<DashboardTabs>(DashboardTabs.OVERVIEW);

  const handleSetActivetab = (tabId: DashboardTabs)=>{
    setActiveTab(tabId);
  };

  return (
    <div className="w-full h-screen flex">
      {/* sidebar */}
      <Sidebar activeTab={activeTab} handleSetActivetab={handleSetActivetab} />

      {/* content */}
      <div className="w-[85%] bg-background">
        <div className="bg-surface p-4">
          <h1 className="font-medium tracking-wide">Crowd Solutions</h1>
        </div>
        {tabContent[activeTab]}
      </div>
    </div>
  );
};

export default Dashboard;