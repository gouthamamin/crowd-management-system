import { useEffect, useState, type ComponentType } from "react";
import Sidebar from "../../components/Sidebar";
import DashboardHeader from "../../components/DashboardHeader";
import { DashboardTabs, type iSite, type LiveOccupancyPayload } from "../../types";
import Overview from "../../components/overview/Overview";
import CrowdEntries from "../../components/crowdEntries/CrowdEntries";
import { useApi } from "../../hooks/useApi";
import { useAuth } from "../../hooks/useAuth";
import { API_ENDPOINTS } from "../../constants/apiEndpoints";
import { useSocket } from "../../hooks/useSocket";

const tabComponents: Record<DashboardTabs, ComponentType<{ siteId: string; liveOccupancy?: LiveOccupancyPayload | null }>> = {
  [DashboardTabs.OVERVIEW]: Overview,
  [DashboardTabs.CROWD_ENTRIES]: CrowdEntries,
};

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<DashboardTabs>(DashboardTabs.OVERVIEW);
  const [selectedSiteId, setSelectedSiteId] = useState<string>("");
  const { apiRequest, response: sites } = useApi<iSite[]>();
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
      if (data && data.length > 0) {
        setSelectedSiteId(data[0].siteId);
      }
    };

    fetchSites();
  }, []);

  // connect to socket.io for live updates
  const { alerts, liveOccupancy } = useSocket();

  const ActiveTab = tabComponents[activeTab];

  return (
    <div className="w-full h-screen flex">
      {/* sidebar */}
      <Sidebar activeTab={activeTab} handleSetActivetab={handleSetActivetab} />

      {/* content */}
      <div className="flex-1 min-w-0 bg-background flex flex-col">
        <DashboardHeader
          sites={sites ?? []}
          selectedSiteId={selectedSiteId}
          onSiteChange={setSelectedSiteId}
          alerts= {alerts}
        />
        <div className="flex-1 min-w-0 min-h-0 overflow-y-auto">
          <ActiveTab siteId={selectedSiteId} liveOccupancy={liveOccupancy} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;