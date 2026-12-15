import type { iOverviewSummaryProps } from "../../types";
import { formatDwellTime } from "../../utils/TimeUtils";
import TrendIndicator from "./TrendIndicator";

const OverviewSummary = (props: iOverviewSummaryProps) => {
  const { liveOccupancy, todayFootfall, avgDwellMinutes, occupancyChange, footfallChange, dwellChange, isLoading = false, } = props;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* live occupancy + today's footfall */}
      <div className="lg:col-span-2 bg-surface rounded-xl border border-border/60 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border/60">
        <div className="pb-4 sm:pb-0 sm:pr-6">
          <p className="text-md font-medium text-text">Live Occupancy</p>
          <p className="text-2xl sm:text-3xl font-semibold text-text mt-2">
            {isLoading ? "..." : liveOccupancy !== null ? liveOccupancy.toLocaleString() : "--"}
          </p>
          <TrendIndicator change={occupancyChange} />
        </div>
        <div className="pt-4 sm:pt-0 sm:pl-6">
          <p className="text-md font-medium text-text">Today's Footfall</p>
          <p className="text-2xl sm:text-3xl font-semibold text-text mt-2">
            {isLoading ? "..." : todayFootfall !== null ? todayFootfall.toLocaleString() : "--"}
          </p>
          <TrendIndicator change={footfallChange} />
        </div>
      </div>


      {/* average dwell time */}
      <div className="bg-surface rounded-xl border border-border/60 p-4 sm:p-5">
        <p className="text-md font-medium text-text">Avg Dwell Time</p>
        <p className="text-2xl sm:text-3xl font-semibold text-text mt-2">
          {isLoading ? "..." : formatDwellTime(avgDwellMinutes)}
        </p>
        <TrendIndicator change={dwellChange} />
      </div>

    </div>
  );
};

export default OverviewSummary;
