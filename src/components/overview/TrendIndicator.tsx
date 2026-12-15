import { IoTrendingDown, IoTrendingUp } from "react-icons/io5";

const TrendIndicator = ({ change }: { change?: number | null }) => {
  // console.log("TrendIndicator change :", change);
  
  if (change === null || change === undefined) {
    return (
      <div className="flex flex-col gap-0.5 mt-3">
        <span className="text-xs text-text-secondary">--</span>
      </div>
    );
  }

  const isPositive = change >= 0;

  return (
    <div className="flex flex-col gap-0.5 mt-3">
      {isPositive ? (
        <IoTrendingUp className="w-4 h-4 text-success" />
      ) : (
        <IoTrendingDown className="w-4 h-4 text-error" />
      )}
      <span className="text-xs text-text-secondary">
        {Math.abs(change)}% {isPositive ? "More" : "Less"} than yesterday
      </span>
    </div>
  );
};

export default TrendIndicator;