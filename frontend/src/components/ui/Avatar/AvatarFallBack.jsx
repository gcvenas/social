import React from "react";

export const AvatarFallBack = ({ children, className }) => (
  <div
    className={`w-10 h-10 bg-gray-300 flex items-center justify-center text-gray-700 ${className}`}
  >
    {children}
  </div>
);
