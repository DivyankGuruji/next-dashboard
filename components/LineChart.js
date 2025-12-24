export default function LineChart() {
  // Y values (0–100 scaled visually)
  const last6Days = [40, 30, 60, 55, 35, 80];
  const lastWeek = [45, 65, 35, 70, 50, 60];

  const points = (data) =>
    data
      .map((val, i) => `${i * 60},${100 - val}`)
      .join(" ");

  return (
    <svg viewBox="0 0 300 120" className="w-full h-32">
      {/* Grid lines */}
      {[20, 50, 80].map((y, i) => (
        <line
          key={i}
          x1="0"
          y1={y}
          x2="300"
          y2={y}
          stroke="#E5E7EB"
          strokeDasharray="4"
        />
      ))}

      {/* Last week (gray) */}
      <polyline
        fill="none"
        stroke="#D1D5DB"
        strokeWidth="3"
        points={points(lastWeek)}
      />

      {/* Last 6 days (blue) */}
      <polyline
        fill="none"
        stroke="#4F5DFF"
        strokeWidth="3"
        points={points(last6Days)}
      />
    </svg>
  );
}
