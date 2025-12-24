"use client";

import { useState } from "react";

export default function DonutChart() {
  const [hovered, setHovered] = useState(true);

  const data = [
    { label: "Afternoon", value: 40, color: "#4F5DFF" },
    { label: "Evening", value: 32, color: "#7C88FF" },
    { label: "Morning", value: 28, color: "#C7CEFF" },
  ];

  const radius = 70;
  const circumference = 2 * Math.PI * radius;

  let offset = 0;

  return (
    <div className="relative flex justify-center items-center">
      {hovered && (
        <div className="absolute top-0 right-0 translate-x-16 bg-[#2E3057] text-white text-sm p-4 rounded-lg shadow-lg">
          <p className="font-medium">Afternoon</p>
          <p className="text-xs opacity-80">1pm – 4pm</p>
          <p className="mt-1 font-semibold">1,890 orders</p>
        </div>
      )}


      <svg width="180" height="180" viewBox="0 0 180 180">
        <g transform="translate(90,90) rotate(-90)">
          {data.map((slice, i) => {
            const strokeDasharray = `${
              (slice.value / 100) * circumference
            } ${circumference}`;
            const strokeDashoffset = -offset;
            offset += (slice.value / 100) * circumference;

            return (
              <circle
                key={i}
                r={radius}
                cx="0"
                cy="0"
                fill="transparent"
                stroke={slice.color}
                strokeWidth="16"
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                onMouseEnter={() => setHovered(true)}
              />
            );
          })}
        </g>
      </svg>
    </div>
  );
}
