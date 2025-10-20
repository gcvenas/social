import React from "react";

export const AvatarImage = ({ src, alt, className }) => (
  <img src={src} alt={alt} className={`w-18 h-18 object-cover ${className}`} />
);
