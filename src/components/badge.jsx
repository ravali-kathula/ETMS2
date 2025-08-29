import React from "react";

const Badge = ({ children, variant = "default", className = "" }) => {
  const baseClasses = "inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold";
  const variants = {
    default: "bg-gray-200 text-gray-800",
    secondary: "bg-indigo-100 text-indigo-700",
    destructive: "bg-red-100 text-red-700",
    outline: "border border-gray-300 text-gray-700",
  };
  return (
    <span className={`${baseClasses} ${variants[variant] || variants.default} ${className}`}>
      {children}
    </span>
  );
};

export default Batch;