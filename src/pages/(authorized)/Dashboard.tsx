import { useEffect, useState, type ComponentType, type ReactNode } from "react";
import { IoLocationOutline } from "react-icons/io5";
import Sidebar from "../../components/Sidebar";
import { DashboardTabs, type iSite } from "../../types";
import Overview from "../../components/overview/Overview";
import CrowdEntries from "../../components/crowdEntries/CrowdEntries";
import { useApi } from "../../hooks/useApi";
import { useAuth } from "../../hooks/useAuth";
import { API_ENDPOINTS } from "../../constants/apiEndpoints";

const tabComponents: Record<DashboardTabs, ComponentType<{ siteId: string }>> = {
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

  const ActiveTab = tabComponents[activeTab];

  return (
    <div className="w-full h-screen flex">
      {/* sidebar */}
      <Sidebar activeTab={activeTab} handleSetActivetab={handleSetActivetab} />

      {/* content */}
      <div className="flex-1 min-w-0 bg-background overflow-y-auto">
        <div className="bg-surface p-3 sm:p-4 flex flex-wrap items-center justify-between sm:justify-start gap-2 sm:gap-4 border-b border-border">
          <h1 className="text-sm sm:text-base font-medium tracking-wide">Crowd Solutions</h1>
          <div className="hidden sm:block h-5 w-px bg-border" />
          <div className="flex items-center gap-1.5 border border-border rounded-lg px-2 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm w-fit">
            <IoLocationOutline className="w-4 h-4 shrink-0" />
            <select
              value={selectedSiteId}
              onChange={(e) => setSelectedSiteId(e.target.value)}
              className="bg-transparent focus:outline-none cursor-pointer truncate max-w-30"
            >
              {(sites ?? []).map((site) => (
                <option key={site.siteId} value={site.siteId}>
                  {site.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        <ActiveTab siteId={selectedSiteId} />
      </div>
    </div>
  );
};

export default Dashboard;