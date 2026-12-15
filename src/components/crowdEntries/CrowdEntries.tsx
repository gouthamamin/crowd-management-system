import { useEffect, useState } from "react";
import { useApi } from "../../hooks/useApi";
import { API_ENDPOINTS } from "../../constants/apiEndpoints";
import type { iCrowdEntriesProps, iEntryExitRecord, iEntryExitResponse } from "../../types";
import { getTodayRangeUtc } from "../../utils/TimeUtils";
import CrowdEntriesTable from "./CrowdEntriesTable";
import Pagination from "../Pagination";
import PageHeader from "../PageHeader";


const CrowdEntries = ({ siteId }: iCrowdEntriesProps) => {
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

      const data = await apiRequest({
        endPoint: API_ENDPOINTS.ENTRY_EXIT,
        method: "POST",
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
      <PageHeader title="Crowd Entries" />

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
