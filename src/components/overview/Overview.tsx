import { useEffect } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useApi } from "../../hooks/useApi";
import { API_ENDPOINTS } from "../../constants/apiEndpoints";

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



  useEffect(() => {
    if (!siteId) return;

    const loadSummary = async () => {
      const baseUrl = import.meta.env.VITE_API_BASE_URL;
      const headers: Record<string, string> = accessToken ? { Authorization: `Bearer ${accessToken}` } : {};
      const body = { siteId, ...getTodayRangeUtc(1) };

      const [occupancy, footfall, dwell] = await Promise.all([
        apiRequest({ url: baseUrl + API_ENDPOINTS.OCCUPANCY, method: "POST", headers, body }),
        apiRequest({ url: baseUrl + API_ENDPOINTS.FOOTFALL, method: "POST", headers, body }),
        apiRequest({ url: baseUrl + API_ENDPOINTS.DWELL, method: "POST", headers, body }),
      ]);

      console.log({ occupancy, footfall, dwell });
    };

    loadSummary();
  }, [siteId]);

  return (
    <div>
      <h1>Overview</h1>
    </div>
  );
};

export default Overview;