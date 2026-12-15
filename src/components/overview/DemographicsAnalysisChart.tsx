import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { iDemographicsAnalysisChartProps } from "../../types";
import { formatTime } from "../../utils/TimeUtils";

const DemographicsAnalysisChart = (props: iDemographicsAnalysisChartProps) => {
  const { buckets, isLoading = false, } = props;

  const chartData = buckets.map((bucket) => ({
    time: formatTime(bucket.local),
    male: bucket.male,
    female: bucket.female,
  }));

  return (
    <div className="lg:col-span-2 bg-surface rounded-xl border border-border/60 p-4 sm:p-5">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-sm sm:text-base font-semibold text-text">
          Demographics Analysis
        </h4>
        <div className="flex items-center gap-4 text-xs text-text-secondary">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span>Male</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#99d5d5]" />
            <span>Female</span>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="h-65 flex items-center justify-center text-sm text-text-secondary">
          Loading...
        </div>
      ) : chartData.length === 0 ? (
        <div className="h-65 flex items-center justify-center text-sm text-text-secondary">
          No demographics data available
        </div>
      ) : (
        <div className="w-full h-70">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 10, right: 20, left: 10, bottom: 20 }}
            >
              <defs>
                <linearGradient id="maleGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#114f4f" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#114f4f" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="femaleGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#99d5d5" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#99d5d5" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="time"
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
                dataKey="male"
                name="Male"
                stroke="#114f4f"
                strokeWidth={2}
                fill="url(#maleGradient)"
              />
              <Area
                type="monotone"
                dataKey="female"
                name="Female"
                stroke="#99d5d5"
                strokeWidth={2}
                fill="url(#femaleGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default DemographicsAnalysisChart;
