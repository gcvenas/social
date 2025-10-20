import React from "react";

export const DialogContent = ({ children, className }) => (
  <div className={`bg-white p-4 rounded shadow ${className}`}>{children}</div>
);
