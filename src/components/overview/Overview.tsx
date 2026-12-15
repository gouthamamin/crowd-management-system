import { useEffect, useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useApi } from "../../hooks/useApi";
import { API_ENDPOINTS } from "../../constants/apiEndpoints";
import OverviewSummary from "./OverviewSummary";
import OccupancyChart from "./OccupancyChart";
import DemographicsAnalysisChart from "./DemographicsAnalysisChart";
import DemographicsDonutChart from "./DemographicsDonutChart";
import { IoCalendarOutline } from "react-icons/io5";
import type { iDemographicsResponse, iDwellResponse, iFootfallResponse, iOccupancyResponse, iOverviewProps } from "../../types";
import { getTodayRangeUtc } from "../../utils/TimeUtils";

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

const Overview = (props: iOverviewProps) => {
  const { siteId, liveOccupancy } = props;
  const { accessToken } = useAuth();
  const { apiRequest } = useApi();

  const [occupancy, setOccupancy] = useState<iOccupancyResponse | null>(null);
  const [footfall, setFootfall] = useState<iFootfallResponse | null>(null);
  const [dwell, setDwell] = useState<iDwellResponse | null>(null);
  const [yesterdayOccupancy, setYesterdayOccupancy] = useState<iOccupancyResponse | null>(null);
  const [yesterdayFootfall, setYesterdayFootfall] = useState<iFootfallResponse | null>(null);
  const [yesterdayDwell, setYesterdayDwell] = useState<iDwellResponse | null>(null);
  const [demographics, setDemographics] = useState<iDemographicsResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getLatestOccupancy = (res: iOccupancyResponse | null): number | null => {
    if (!res || res.buckets.length === 0) return null;
    return Math.round(res.buckets[res.buckets.length - 1].avg);
  };

  const getFootfallCount = (res: iFootfallResponse | null): number | null => {
    return res?.footfall ?? res?.total ?? res?.count ?? null;
  };

  const getChangePercent = (today: number | null, yesterday: number | null): number | null => {
    if (today === null || yesterday === null || yesterday === 0) return null;
    return Math.round(((today - yesterday) / yesterday) * 100);
  };

  useEffect(() => {
    if (!siteId) return;

    const loadSummary = async () => {
      setIsLoading(true);
      const baseUrl = import.meta.env.VITE_API_BASE_URL;
      const headers: Record<string, string> = accessToken ? { Authorization: `Bearer ${accessToken}` } : {};
      const todayRange = getTodayRangeUtc();
      const body = { siteId, ...todayRange };
      const yesterdayBody = {
        siteId,
        fromUtc: todayRange.fromUtc - ONE_DAY_MS,
        toUtc: todayRange.toUtc - ONE_DAY_MS,
      };

      const [
        occupancyRes,
        footfallRes,
        dwellRes,
        demographicsRes,
        yOccupancyRes,
        yFootfallRes,
        yDwellRes,
      ] = await Promise.all([
        apiRequest({ url: baseUrl + API_ENDPOINTS.OCCUPANCY, method: "POST", headers, body }),
        apiRequest({ url: baseUrl + API_ENDPOINTS.FOOTFALL, method: "POST", headers, body }),
        apiRequest({ url: baseUrl + API_ENDPOINTS.DWELL, method: "POST", headers, body }),
        apiRequest({ url: baseUrl + API_ENDPOINTS.DEMOGRAPHICS, method: "POST", headers, body }),
        apiRequest({ url: baseUrl + API_ENDPOINTS.OCCUPANCY, method: "POST", headers, body: yesterdayBody }),
        apiRequest({ url: baseUrl + API_ENDPOINTS.FOOTFALL, method: "POST", headers, body: yesterdayBody }),
        apiRequest({ url: baseUrl + API_ENDPOINTS.DWELL, method: "POST", headers, body: yesterdayBody }),
      ]);

      setOccupancy(occupancyRes as iOccupancyResponse | null);
      setFootfall(footfallRes as iFootfallResponse | null);
      setDwell(dwellRes as iDwellResponse | null);
      setDemographics(demographicsRes as iDemographicsResponse | null);
      setYesterdayOccupancy(yOccupancyRes as iOccupancyResponse | null);
      setYesterdayFootfall(yFootfallRes as iFootfallResponse | null);
      setYesterdayDwell(yDwellRes as iDwellResponse | null);
      setIsLoading(false);
    };

    loadSummary();
  }, [siteId]);

  useEffect(() => {
    if (!liveOccupancy || liveOccupancy.siteId !== siteId) return;

    const time = new Date(liveOccupancy.ts).toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    const newOccupancyBucket = {
      utc: liveOccupancy.ts,
      local: time,
      avg: liveOccupancy.siteOccupancy,
    };

    const newDemographicsBucket = {
      utc: liveOccupancy.ts,
      local: time,
      male: liveOccupancy.genderCount.male,
      female: liveOccupancy.genderCount.female,
    };

    setOccupancy((prev) => {
      if (!prev) return prev;
      return { ...prev, buckets: [...prev.buckets, newOccupancyBucket] };
    });

    setDemographics((prev) => {
      if (!prev) return prev;
      return { ...prev, buckets: [...prev.buckets, newDemographicsBucket] };
    });
  }, [liveOccupancy, siteId]);

  const latestOccupancy = getLatestOccupancy(occupancy);
  const currentOccupancy = liveOccupancy && liveOccupancy.siteId === siteId ? liveOccupancy.siteOccupancy: latestOccupancy;
  const footfallCount = getFootfallCount(footfall);
  const avgDwellMinutes = dwell ? dwell.avgDwellMinutes : null;

  const occupancyChange = getChangePercent(currentOccupancy, getLatestOccupancy(yesterdayOccupancy));
  const footfallChange = getChangePercent(footfallCount, getFootfallCount(yesterdayFootfall));
  const dwellChange = getChangePercent(avgDwellMinutes, yesterdayDwell ? yesterdayDwell.avgDwellMinutes : null);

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
          liveOccupancy={currentOccupancy}
          todayFootfall={footfallCount}
          avgDwellMinutes={avgDwellMinutes}
          occupancyChange={occupancyChange}
          footfallChange={footfallChange}
          dwellChange={dwellChange}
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