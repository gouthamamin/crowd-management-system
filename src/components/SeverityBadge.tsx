import type { iSeverityBadgeProps } from "../types";

const SEVERITY_STYLES: Record<string, { label: string; className: string }> = {
  high: { label: "High", className: "bg-error" },
  medium: { label: "Medium", className: "bg-warning" },
  low: { label: "Low", className: "bg-success" },
};

const SeverityBadge = (props: iSeverityBadgeProps) => {
  const { severity } = props;
  const badge = SEVERITY_STYLES[severity.toLowerCase()] ?? {
    label: severity,
    className: "bg-text-secondary",
  };

  return (
    <span className={`${badge.className} px-2.5 py-0.5 text-xs rounded text-white font-medium`}>
      {badge.label}
    </span>
  );
};

export default SeverityBadge;
