import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { iOccupancyChartProps } from "../../types";
import LiveBadge from "./LiveBadge";
import { formatTime } from "../../utils/TimeUtils";


const OccupancyChart = ({ buckets, isLoading = false }: iOccupancyChartProps) => {
  const chartData = buckets.map((bucket) => ({
    time: formatTime(bucket.local),
    avg: bucket.avg,
  }));

  const latestTime = chartData.length > 0 ? chartData[chartData.length - 1].time : undefined;

  return (
    <div className="bg-surface rounded-xl border border-border/60 p-4 sm:p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm sm:text-base font-semibold text-text">
          Overall Occupancy
        </h3>
        <div className="flex items-center gap-1.5 text-xs text-text-secondary">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span>Occupancy</span>
        </div>
      </div>

      {isLoading ? (
        <div className="h-65 flex items-center justify-center text-sm text-text-secondary">
          Loading...
        </div>
      ) : chartData.length === 0 ? (
        <div className="h-65 flex items-center justify-center text-sm text-text-secondary">
          No occupancy data available
        </div>
      ) : (
        <div className="w-full h-70">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 10, right: 20, left: 10, bottom: 20 }}
            >
              <defs>
                <linearGradient id="occupancyGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#114f4f" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#114f4f" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="5 5" stroke="#e5e7eb" />
              <XAxis
                dataKey="time"
                allowDuplicatedCategory={false}
                tick={{ fontSize: 12, fill: "#5a6577" }}
                tickLine={false}
                axisLine={{ stroke: "#d1d5db" }}
                label={{
                  value: "Time",
                  position: "insideBottom",
                  offset: -12,
                  fontSize: 12,
                  fill: "#5a6577",
                }}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "#5a6577" }}
                tickLine={false}
                axisLine={{ stroke: "#d1d5db" }}
                allowDecimals={false}
                label={{
                  value: "Count",
                  angle: -90,
                  position: "insideLeft",
                  fontSize: 12,
                  fill: "#5a6577",
                }}
              />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="avg"
                name="Occupancy"
                stroke="#114f4f"
                strokeWidth={2}
                fill="url(#occupancyGradient)"
              />
              {latestTime && (
                <ReferenceLine
                  x={latestTime}
                  stroke="#b91c1c"
                  strokeDasharray="4 4"
                  ifOverflow="visible"
                  label={<LiveBadge />}
                />
              )}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default OccupancyChart;
