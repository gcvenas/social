import React from "react";

export function Progress({
  value,
  className = "",
  height = "0.5rem",
  color = "bg-pink-500",
}) {
  const clampedValue = Math.min(100, Math.max(0, value));

  return (
    <div
      className={`w-full bg-gray-200 rounded-full overflow-hidden ${className}`}
      style={{ height }}
    >
      <div
        className={`${color} h-full transition-all duration-300`}
        style={{ width: `${clampedValue}%` }}
      />
    </div>
  );
}
