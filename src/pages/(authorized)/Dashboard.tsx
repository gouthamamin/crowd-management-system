import { lazy, Suspense, useEffect, useState, type ComponentType } from "react";
import Sidebar from "../../components/Sidebar";
import DashboardHeader from "../../components/DashboardHeader";
import { DashboardTabs, type iSite, type LiveOccupancyPayload } from "../../types";
import { useApi } from "../../hooks/useApi";
import { API_ENDPOINTS } from "../../constants/apiEndpoints";
import { useSocket } from "../../hooks/useSocket";
import LoadingFallback from "../../components/LoadingFallback";

const Overview = lazy(() => import("../../components/overview/Overview"));
const CrowdEntries = lazy(() => import("../../components/crowdEntries/CrowdEntries"));

const tabComponents: Record<DashboardTabs, ComponentType<{ siteId: string; liveOccupancy?: LiveOccupancyPayload | null }>> = {
  [DashboardTabs.OVERVIEW]: Overview,
  [DashboardTabs.CROWD_ENTRIES]: CrowdEntries,
};

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<DashboardTabs>(DashboardTabs.OVERVIEW);
  const [selectedSiteId, setSelectedSiteId] = useState<string>("");
  const { apiRequest, response: sites } = useApi<iSite[]>();

  const handleSetActivetab = (tabId: DashboardTabs) => {
    setActiveTab(tabId);
  };

  useEffect(() => {
    const fetchSites = async () => {
      const data = await apiRequest({
        endPoint: API_ENDPOINTS.SITES,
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
          <Suspense fallback={<LoadingFallback />}>
            <ActiveTab key={selectedSiteId} siteId={selectedSiteId} liveOccupancy={liveOccupancy} />
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;