import { useEffect, useState } from "react";
import { useApi } from "./useApi";
import { API_ENDPOINTS } from "../constants/apiEndpoints";
import { getTodayRangeUtc } from "../utils/TimeUtils";
import type { iDemographicsResponse, iDwellResponse, iFootfallResponse, iOccupancyResponse, LiveOccupancyPayload, } from "../types";

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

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

export const useOverviewData = (siteId: string, liveOccupancy?: LiveOccupancyPayload | null) => {
  const { apiRequest } = useApi();

  const [occupancy, setOccupancy] = useState<iOccupancyResponse | null>(null);
  const [footfall, setFootfall] = useState<iFootfallResponse | null>(null);
  const [dwell, setDwell] = useState<iDwellResponse | null>(null);
  const [yesterdayOccupancy, setYesterdayOccupancy] = useState<iOccupancyResponse | null>(null);
  const [yesterdayFootfall, setYesterdayFootfall] = useState<iFootfallResponse | null>(null);
  const [yesterdayDwell, setYesterdayDwell] = useState<iDwellResponse | null>(null);
  const [demographics, setDemographics] = useState<iDemographicsResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    if (!siteId) return;

    const loadSummary = async () => {
      setIsLoading(true);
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
        apiRequest({ endPoint: API_ENDPOINTS.OCCUPANCY, method: "POST", body }),
        apiRequest({ endPoint: API_ENDPOINTS.FOOTFALL, method: "POST", body }),
        apiRequest({ endPoint: API_ENDPOINTS.DWELL, method: "POST", body }),
        apiRequest({ endPoint: API_ENDPOINTS.DEMOGRAPHICS, method: "POST", body }),
        apiRequest({ endPoint: API_ENDPOINTS.OCCUPANCY, method: "POST", body: yesterdayBody }),
        apiRequest({ endPoint: API_ENDPOINTS.FOOTFALL, method: "POST", body: yesterdayBody }),
        apiRequest({ endPoint: API_ENDPOINTS.DWELL, method: "POST", body: yesterdayBody }),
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
  const currentOccupancy =
    liveOccupancy && liveOccupancy.siteId === siteId ? liveOccupancy.siteOccupancy : latestOccupancy;
  const footfallCount = getFootfallCount(footfall);
  const avgDwellMinutes = dwell ? dwell.avgDwellMinutes : null;

  return {
    currentOccupancy,
    footfallCount,
    avgDwellMinutes,
    occupancyChange: getChangePercent(currentOccupancy, getLatestOccupancy(yesterdayOccupancy)),
    footfallChange: getChangePercent(footfallCount, getFootfallCount(yesterdayFootfall)),
    dwellChange: getChangePercent(avgDwellMinutes, yesterdayDwell ? yesterdayDwell.avgDwellMinutes : null),
    occupancyBuckets: occupancy?.buckets ?? [],
    demographicsBuckets: demographics?.buckets ?? [],
    isLoading,
  };
};
