import React from "react";

export const TabsTrigger = ({ children, onClick, className }) => (
  <button
    onClick={onClick}
    className={`px-3 py-1 bg-gray-200 rounded ${className}`}
  >
    {children}
  </button>
);
