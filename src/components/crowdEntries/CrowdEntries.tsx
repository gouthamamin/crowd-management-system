import { useEffect, useState } from "react";
import { IoCalendarOutline } from "react-icons/io5";
import { useAuth } from "../../hooks/useAuth";
import { useApi } from "../../hooks/useApi";
import { API_ENDPOINTS } from "../../constants/apiEndpoints";
import type { iCrowdEntriesProps, iEntryExitRecord, iEntryExitResponse } from "../../types";
import { formatLocalTime12Hour, formatMinutesToHHMM } from "../../utils/TimeUtils";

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
  const { apiRequest } = useApi<iEntryExitResponse>();
  const [records, setRecords] = useState<iEntryExitRecord[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const formatGender = (gender: string): string => {
    if (!gender) return "--";
    return gender.charAt(0).toUpperCase() + gender.slice(1).toLowerCase();
  };

  const getInitials = (name: string): string => {
    const words = name.trim().split(" ");
    const firstTwoWords = words.slice(0, 2);
    let initials = "";

    for (const word of firstTwoWords) {
      if (word) {
        initials += word.charAt(0).toUpperCase();
      }
    }
    return initials;
  };
  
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
          pageNumber: 1,
          pageSize: 10,
        },
      });

      setRecords(data?.records ?? []);
      setIsLoading(false);
    };

    fetchEntries();
  }, [siteId]);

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
          <table className="w-full min-w-160 table-fixed text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-xs sm:text-sm font-semibold text-text">
                <th className="w-[30%] py-3.5 px-4 whitespace-nowrap">Name</th>
                <th className="w-[15%] py-3.5 px-4 whitespace-nowrap">Sex</th>
                <th className="w-[20%] py-3.5 px-4 whitespace-nowrap">Entry</th>
                <th className="w-[20%] py-3.5 px-4 whitespace-nowrap">Exit</th>
                <th className="w-[15%] py-3.5 px-4 whitespace-nowrap">Dwell Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60 text-xs sm:text-sm text-text-secondary">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center">
                    Loading...
                  </td>
                </tr>
              ) : records.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center">
                    No entries found
                  </td>
                </tr>
              ) : (
                records.map((record) => (
                  <tr key={record.personId} className="hover:bg-background/50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-full bg-primary/10 text-primary text-xs font-semibold flex items-center justify-center shrink-0">
                          {getInitials(record.personName)}
                        </span>
                        <span className="font-medium text-text whitespace-nowrap">
                          {record.personName}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      {formatGender(record.gender)}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      {formatLocalTime12Hour(record.entryLocal)}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      {formatLocalTime12Hour(record.exitLocal)}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      {formatMinutesToHHMM(record.dwellMinutes)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CrowdEntries;
