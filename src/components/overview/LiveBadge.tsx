const LiveBadge = ({ viewBox }: { viewBox?: { x?: number; y?: number } }) => {
  const x = viewBox?.x ?? 0;
  const y = viewBox?.y ?? 0;

  return (
    <g transform={`translate(${x - 10}, ${y})`}>
      <rect width={20} height={34} rx={4} fill="#b91c1c" />
      <text
        x={10}
        y={17}
        fill="#ffffff"
        fontSize={9}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="central"
        transform={`rotate(-90, 10, 17)`}
      >
        LIVE
      </text>
    </g>
  );
};

export default LiveBadge;