import { IoLocationOutline } from "react-icons/io5";
import type { iAlertNotificationCardProps } from "../types";
import { formatAlertTimestamp } from "../utils/TimeUtils";
import SeverityBadge from "./SeverityBadge";

const DIRECTION_LABELS: Record<string, string> = {
  entry: "Entered",
  exit: "Exited",
  "zone-entry": "Entered",
  "zone-exit": "Exited",
};

const AlertNotificationCard = (props: iAlertNotificationCardProps) => {
  const { ts, personName, direction, zoneName, severity } = props;

  const { date, time } = formatAlertTimestamp(ts);
  const actionLabel = DIRECTION_LABELS[direction.toLowerCase()] ?? direction;

  return (
    <div className="flex flex-col gap-1.5 px-3.5 py-3 border border-border rounded-xl bg-surface">
      <span className="text-xs text-text-secondary">
        {date} <span className="text-text font-medium ml-1">{time}</span>
      </span>
      <span className="text-sm font-semibold text-text">
        {personName} {actionLabel}
      </span>

      <div className="w-full flex justify-between items-center mt-0.5">
        <div className="flex items-center gap-1 text-text-secondary">
          <IoLocationOutline className="w-4 h-4 shrink-0" />
          <span className="text-xs">{zoneName}</span>
        </div>

        <SeverityBadge severity={severity} />
      </div>
    </div>
  );
};

export default AlertNotificationCard;