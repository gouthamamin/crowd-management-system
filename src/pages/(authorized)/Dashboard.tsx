import { useEffect, useState, type ReactNode } from "react";
import Sidebar from "../../components/Sidebar";
import { DashboardTabs } from "../../types";
import Overview from "../../components/overview/Overview";
import CrowdEntries from "../../components/crowdEntries/CrowdEntries";
import { useApi } from "../../hooks/useApi";
import { useAuth } from "../../hooks/useAuth";
import { API_ENDPOINTS } from "../../constants/apiEndpoints";

const tabContent: Record<DashboardTabs, ReactNode> = {
  [DashboardTabs.OVERVIEW]: <Overview />,
  [DashboardTabs.CROWD_ENTRIES]: <CrowdEntries />,
};

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<DashboardTabs>(DashboardTabs.OVERVIEW);
  const { apiRequest, response: sites } = useApi();
  const { accessToken } = useAuth();

  const handleSetActivetab = (tabId: DashboardTabs) => {
    setActiveTab(tabId);
  };

  useEffect(() => {
    const fetchSites = async () => {
      const data = await apiRequest({
        url: import.meta.env.VITE_API_BASE_URL + API_ENDPOINTS.SITES,
        headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
      });
    };

    fetchSites();
  }, []);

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