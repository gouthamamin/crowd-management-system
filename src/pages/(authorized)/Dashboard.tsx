import { useState, type ReactNode } from "react";
import Sidebar from "../../components/Sidebar";
import { DashboardTabs } from "../../types";

const tabContent: Record<DashboardTabs, ReactNode> = {
  [DashboardTabs.OVERVIEW]: <h1>Overview</h1>,
  [DashboardTabs.CROWD_ENTRIES]: <h1>Crowd Entries</h1>,
};

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<DashboardTabs>(DashboardTabs.OVERVIEW);

  return (
    <div className="w-full h-screen flex">
      {/* sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={() => setActiveTab} />

      {/* content */}
      <div className="w-[85%] p-6">
        {tabContent[activeTab]}
      </div>
    </div>
  );
};

export default Dashboard;