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