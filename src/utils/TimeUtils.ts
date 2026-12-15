export const formatDwellTime = (minutes: number | null): string => {
  if (minutes === null) return "--";
  const mins = Math.floor(minutes);
  const secs = Math.round((minutes - mins) * 60);
  return `${String(mins).padStart(2, "0")}min ${String(secs).padStart(2, "0")}sec`;
};

export const formatTime = (local: string): string => {
  const timePart = local.split(" ")[1] ?? local;
  return timePart.slice(0, 5);
};

export const formatMinutesToHHMM = (minutes: number | null): string => {
  if (minutes === null) return "--";
  const hrs = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
};

export const formatLocalTime12Hour = (local: string | null): string => {
  if (!local) return "--";
  const timePart = local.split(" ")[1];
  if (!timePart) return local;
  const [hourStr, minStr] = timePart.split(":");
  const hour = Number(hourStr);
  const period = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 || 12;
  return `${String(hour12).padStart(2, "0")}:${minStr} ${period}`;
};

export const getTodayRangeUtc = () => {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  return {
    fromUtc: startOfDay.getTime(),
    toUtc: Date.now(),
  };
};

export const formatAlertTimestamp = (ts: number) => {
  const d = new Date(ts);
  const date = d.toLocaleDateString("en-US", { month: "long", day: "2-digit", year: "numeric" }).replace(",", "");
  const time = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false });
  return { date, time };
};