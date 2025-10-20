import React from "react";

export const Badge = ({ children, className }) => (
  <span
    className={`bg-gray-200 text-gray-800 text-xs px-2 py-1 rounded-full ${className}`}
  >
    {children}
  </span>
);
