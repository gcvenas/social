import React from "react";

export const DialogHeader = ({ children, className }) => (
  <div className={`border-b mb-2 pb-2 ${className}`}>{children}</div>
);
