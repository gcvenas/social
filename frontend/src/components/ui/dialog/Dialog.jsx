import React from "react";

export const Dialog = ({ children, className }) => (
  <div className={`p-4 border rounded-lg ${className}`}>{children}</div>
);
