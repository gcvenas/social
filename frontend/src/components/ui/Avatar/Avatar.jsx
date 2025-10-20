import React from "react";

export const Avatar = ({ children, className }) => (
  <div className={`rounded-full overflow-hidden ${className}`}>{children}</div>
);
