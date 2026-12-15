import { useEffect, useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useApi } from "../../hooks/useApi";
import { API_ENDPOINTS } from "../../constants/apiEndpoints";
import OverviewSummary from "./OverviewSummary";
import OccupancyChart from "./OccupancyChart";
import DemographicsAnalysisChart from "./DemographicsAnalysisChart";
import DemographicsDonutChart from "./DemographicsDonutChart";
import { IoCalendarOutline } from "react-icons/io5";
import type { iDemographicsResponse, iDwellResponse, iFootfallResponse, iOccupancyResponse } from "../../types";

interface iOverviewProps {
  siteId: string;
};

const getTodayRangeUtc = (hours: number) => {
  const now = Date.now();
  const oneDayMs = hours * 60 * 60 * 1000;

  return {
    fromUtc: now - oneDayMs,
    toUtc: now,
  };
};

const Overview = (props: iOverviewProps) => {
  const { siteId } = props;
  const { accessToken } = useAuth();
  const { apiRequest } = useApi();

  const [occupancy, setOccupancy] = useState<iOccupancyResponse | null>(null);
  const [footfall, setFootfall] = useState<iFootfallResponse | null>(null);
  const [dwell, setDwell] = useState<iDwellResponse | null>(null);
  const [demographics, setDemographics] = useState<iDemographicsResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);


  useEffect(() => {
    if (!siteId) return;

    const loadSummary = async () => {
      setIsLoading(true);
      const baseUrl = import.meta.env.VITE_API_BASE_URL;
      const headers: Record<string, string> = accessToken ? { Authorization: `Bearer ${accessToken}` } : {};
      const body = { siteId, ...getTodayRangeUtc(2) };

      const [occupancyRes, footfallRes, dwellRes, demographicsRes] = await Promise.all([
        apiRequest({ url: baseUrl + API_ENDPOINTS.OCCUPANCY, method: "POST", headers, body }),
        apiRequest({ url: baseUrl + API_ENDPOINTS.FOOTFALL, method: "POST", headers, body }),
        apiRequest({ url: baseUrl + API_ENDPOINTS.DWELL, method: "POST", headers, body }),
        apiRequest({ url: baseUrl + API_ENDPOINTS.DEMOGRAPHICS, method: "POST", headers, body }),
      ]);

      console.log({ occupancyRes, footfallRes, dwellRes, demographicsRes });
      setOccupancy(occupancyRes as iOccupancyResponse | null);
      setFootfall(footfallRes as iFootfallResponse | null);
      setDwell(dwellRes as iDwellResponse | null);
      setDemographics(demographicsRes as iDemographicsResponse | null);
      setIsLoading(false);
    };

    loadSummary();
  }, [siteId]);

  const latestOccupancy = occupancy && occupancy.buckets.length > 0 ? occupancy.buckets[occupancy.buckets.length - 1].avg : null;
  const footfallCount = footfall?.footfall ?? footfall?.total ?? footfall?.count ?? null;
  const avgDwellMinutes = dwell ? dwell.avgDwellMinutes : null;

  return (
    <div className="p-4 sm:p-6 flex flex-col gap-4 h-full overflow-y-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-lg sm:text-xl font-semibold text-text">Overview</h2>
        <div className="flex items-center gap-2 bg-surface border border-border rounded-lg px-3 py-1.5 text-xs sm:text-sm text-text">
          <IoCalendarOutline className="w-4 h-4 shrink-0" />
          <span>Today</span>
        </div>
      </div>

      <div>
        <h3 className="text-sm sm:text-base font-medium text-text mb-3">Occupancy</h3>
        <OverviewSummary
          liveOccupancy={latestOccupancy}
          todayFootfall={footfallCount}
          avgDwellMinutes={avgDwellMinutes}
          isLoading={isLoading}
        />
      </div>

      <OccupancyChart
        buckets={occupancy?.buckets ?? []}
        isLoading={isLoading}
      />

      <div>
        <h3 className="text-sm sm:text-base font-medium text-text mb-3">Demographics</h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <DemographicsDonutChart
            buckets={demographics?.buckets ?? []}
            isLoading={isLoading}
          />
          <DemographicsAnalysisChart
            buckets={demographics?.buckets ?? []}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  );
};

export default Overview;