import { useEffect, useState } from "react";
import { IoCalendarOutline } from "react-icons/io5";
import { useAuth } from "../../hooks/useAuth";
import { useApi } from "../../hooks/useApi";
import { API_ENDPOINTS } from "../../constants/apiEndpoints";
import type { iCrowdEntriesProps, iEntryExitRecord, iEntryExitResponse } from "../../types";
import { getTodayRangeUtc } from "../../utils/TimeUtils";
import CrowdEntriesTable from "./CrowdEntriesTable";
import Pagination from "../Pagination";


const CrowdEntries = ({ siteId }: iCrowdEntriesProps) => {
  const { accessToken } = useAuth();
  const { apiRequest } = useApi<iEntryExitResponse>();
  const [records, setRecords] = useState<iEntryExitRecord[]>([]);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    setPageNumber(1);
  }, [siteId]);

  useEffect(() => {
    if (!siteId) return;

    const fetchEntries = async () => {
      setIsLoading(true);
      const headers: Record<string, string> = accessToken ? { Authorization: `Bearer ${accessToken}` } : {};

      const data = await apiRequest({
        url: import.meta.env.VITE_API_BASE_URL + API_ENDPOINTS.ENTRY_EXIT,
        method: "POST",
        headers,
        body: {
          siteId,
          ...getTodayRangeUtc(),
          pageNumber,
          pageSize: 10,
        },
      });

      setRecords(data?.records ?? []);
      setTotalPages(data?.totalPages ?? null);
      setIsLoading(false);
    };

    fetchEntries();
  }, [siteId, pageNumber]);

  return (
    <div className="p-4 sm:p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg sm:text-xl font-semibold text-text">Crowd Entries</h2>
        <div className="flex items-center gap-2 bg-surface border border-border rounded-lg px-3 py-1.5 text-xs sm:text-sm text-text">
          <IoCalendarOutline className="w-4 h-4 shrink-0" />
          <span>Today</span>
        </div>
      </div>

      <div className="bg-surface rounded-xl border border-border/60 overflow-hidden">
        <div className="overflow-x-auto">
          <CrowdEntriesTable records={records} isLoading={isLoading} />
        </div>
      </div>

      <Pagination
        currentPage={pageNumber}
        totalPages={totalPages}
        onPageChange={setPageNumber}
      />
    </div>
  );
};

export default CrowdEntries;
