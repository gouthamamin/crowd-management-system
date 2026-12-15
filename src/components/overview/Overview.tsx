import OverviewSummary from "./OverviewSummary";
import OccupancyChart from "./OccupancyChart";
import DemographicsAnalysisChart from "./DemographicsAnalysisChart";
import DemographicsDonutChart from "./DemographicsDonutChart";
import type { iOverviewProps } from "../../types";
import PageHeader from "../PageHeader";
import { useOverviewData } from "../../hooks/useOverviewData";

const Overview = (props: iOverviewProps) => {
  const { siteId, liveOccupancy } = props;
  const {
    currentOccupancy,
    footfallCount,
    avgDwellMinutes,
    occupancyChange,
    footfallChange,
    dwellChange,
    occupancyBuckets,
    demographicsBuckets,
    isLoading,
  } = useOverviewData(siteId, liveOccupancy);

  return (
    <div className="p-4 sm:p-6 flex flex-col gap-4 h-full overflow-y-auto">
      <PageHeader title="Overview" />

      <div>
        <h3 className="text-sm sm:text-base font-medium text-text mb-3">Occupancy</h3>
        <OverviewSummary
          liveOccupancy={currentOccupancy}
          todayFootfall={footfallCount}
          avgDwellMinutes={avgDwellMinutes}
          occupancyChange={occupancyChange}
          footfallChange={footfallChange}
          dwellChange={dwellChange}
          isLoading={isLoading}
        />
      </div>

      <OccupancyChart
        buckets={occupancyBuckets}
        isLoading={isLoading}
      />

      <div>
        <h3 className="text-sm sm:text-base font-medium text-text mb-3">Demographics</h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <DemographicsDonutChart
            buckets={demographicsBuckets}
            isLoading={isLoading}
          />
          <DemographicsAnalysisChart
            buckets={demographicsBuckets}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  );
};

export default Overview;