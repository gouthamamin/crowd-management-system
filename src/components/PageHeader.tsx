import { IoCalendarOutline } from "react-icons/io5";
import type { iPageHeaderProps } from "../types";

const PageHeader = (props: iPageHeaderProps) => {
  const { title, dateLabel = "Today" } = props;
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-lg sm:text-xl font-semibold text-text">{title}</h2>
      <div className="flex items-center gap-2 bg-surface border border-border rounded-lg px-3 py-1.5 text-xs sm:text-sm text-text">
        <IoCalendarOutline className="w-4 h-4 shrink-0" />
        <span>{dateLabel}</span>
      </div>
    </div>
  );
};

export default PageHeader;
