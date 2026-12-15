import { IoMan, IoWoman } from "react-icons/io5";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { iDemographicsDonutChartProps } from "../../types";

const COLORS = ["#114f4f", "#99d5d5"];

const DemographicsDonutChart = (props: iDemographicsDonutChartProps) => {
  const {buckets, isLoading = false,} = props;
  const totals = buckets.reduce(
    (acc, bucket) => ({
      male: acc.male + bucket.male,
      female: acc.female + bucket.female,
    }),
    { male: 0, female: 0 }
  );

  const totalCrowd = totals.male + totals.female;
  const malePct = totalCrowd > 0 ? Math.round((totals.male / totalCrowd) * 100) : 0;
  const femalePct = totalCrowd > 0 ? 100 - malePct : 0;

  const pieData = [
    { name: "Males", value: totals.male },
    { name: "Females", value: totals.female },
  ];

  return (
    <div className="bg-surface rounded-xl border border-border/60 p-4 sm:p-5 flex flex-col justify-between">
      <h4 className="text-sm sm:text-base font-semibold text-text">
        Chart of Demographics
      </h4>

      {isLoading ? (
        <div className="h-55 flex items-center justify-center text-sm text-text-secondary">
          Loading...
        </div>
      ) : totalCrowd === 0 ? (
        <div className="h-55 flex items-center justify-center text-sm text-text-secondary">
          No demographics data available
        </div>
      ) : (
        <>
          <div className="relative w-full h-50 my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={58}
                  outerRadius={78}
                  paddingAngle={4}
                  cornerRadius={8}
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xs text-text-secondary">Total Crowd</span>
              <span className="text-lg font-semibold text-text">100%</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 text-sm text-text">
            <div className="flex items-center gap-2">
              <IoMan className="w-5 h-5 text-primary shrink-0" />
              <span>
                <strong>{malePct}%</strong> Males
              </span>
            </div>
            <div className="flex items-center gap-2">
              <IoWoman className="w-5 h-5 text-secondary shrink-0" />
              <span>
                <strong>{femalePct}%</strong> Females
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default DemographicsDonutChart;
