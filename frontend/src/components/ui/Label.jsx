import React from "react";

export const Label = ({ children, htmlFor, className }) => (
  <label htmlFor={htmlFor} className={`block font-semibold mb-1 ${className}`}>
    {children}
  </label>
);
