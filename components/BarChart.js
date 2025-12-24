export default function BarChart() {
  const last6Days = [70, 55, 60, 50, 75, 85, 70, 55, 60, 50, 75, 85];
  const lastWeek  = [45, 70, 40, 65, 55, 45, 50, 70, 40, 65, 55, 45];

  const maxHeight = 90;

  return (
    <div>
      <svg viewBox="0 0 360 120" className="w-full h-36">
        {[30, 60, 90].map((y, i) => (
          <line
            key={i}
            x1="0"
            y1={y}
            x2="360"
            y2={y}
            stroke="#E5E7EB"
            strokeDasharray="4"
          />
        ))}


        {last6Days.map((val, i) => {
          const x = i * 30 + 6;

          return (
            <g key={i}>
              <rect
                x={x}
                y={maxHeight - lastWeek[i]}
                width="8"
                height={lastWeek[i]}
                fill="#E5E7EB"
                rx="2"
              />

              <rect
                x={x + 10}
                y={maxHeight - val}
                width="8"
                height={val}
                fill="#4F5DFF"
                rx="2"
              />
            </g>
          );
        })}
      </svg>

      <div className="flex justify-between text-xs text-gray-400 mt-2 px-1">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i}>{String(i + 1).padStart(2, "0")}</span>
        ))}
      </div>
    </div>
  );
}
