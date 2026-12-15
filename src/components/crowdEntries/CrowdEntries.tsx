import { useEffect } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useApi } from "../../hooks/useApi";
import { API_ENDPOINTS } from "../../constants/apiEndpoints";
import type { iCrowdEntriesProps } from "../../types";

const getTodayRangeUtc = () => {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  return {
    fromUtc: startOfDay.getTime(),
    toUtc: Date.now(),
  };
};

const CrowdEntries = ({ siteId }: iCrowdEntriesProps) => {
  const { accessToken } = useAuth();
  const { apiRequest } = useApi();

  useEffect(() => {
    if (!siteId) return;

    const fetchEntries = async () => {
      const headers: Record<string, string> = accessToken ? { Authorization: `Bearer ${accessToken}` }: {};

      const data = await apiRequest({
        url: import.meta.env.VITE_API_BASE_URL + API_ENDPOINTS.ENTRY_EXIT,
        method: "POST",
        headers,
        body: {
          siteId,
          ...getTodayRangeUtc(),
          pageNumber: 1,
          pageSize: 10,
        },
      });
    };

    fetchEntries();
  }, [siteId]);

  return (
    <div className="p-4 sm:p-6">
      <h2 className="text-lg sm:text-xl font-semibold text-text">Crowd Entries</h2>
    </div>
  );
};

export default CrowdEntries;
