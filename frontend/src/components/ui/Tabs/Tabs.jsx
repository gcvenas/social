import React from "react";

export const Tabs = ({ children, className }) => (
  <div className={`border-b ${className}`}>{children}</div>
);
