import type { iCrowdEntriesTableProps } from "../../types";
import { formatLocalTime12Hour, formatMinutesToHHMM } from "../../utils/TimeUtils";

const CrowdEntriesTable = (props: iCrowdEntriesTableProps) => {
  const { records, isLoading = false } = props;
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

  return (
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
      <tbody
        className={`divide-y divide-border/60 text-xs sm:text-sm text-text-secondary transition-opacity ${
          isLoading && records.length > 0 ? "opacity-50" : ""
        }`}
      >
        {isLoading && records.length === 0 ? (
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
            <tr key={`${record.personId}-${record.entryUtc}`} className="hover:bg-background/50">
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
  );
};

export default CrowdEntriesTable;