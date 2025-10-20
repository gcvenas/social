import React from "react";

export const DialogTrigger = ({ children, onClick, className }) => (
  <button
    onClick={onClick}
    className={`px-2 py-1 bg-blue-500 text-white rounded ${className}`}
  >
    {children}
  </button>
);
