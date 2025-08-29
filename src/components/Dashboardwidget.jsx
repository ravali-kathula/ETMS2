import React from "react";

const DashboardWidget = ({
  title,
  value,
  subtitle,
  icon: Icon,
  className = "",
  trend,
  valueClass = "text-3xl font-bold text-gray-900",
  titleClass = "text-base font-medium text-gray-600",
  subtitleClass = "text-sm text-gray-500 mt-1",
  trendValueClass = "text-sm font-medium",
  trendLabelClass = "text-xs text-gray-500 ml-1",
}) => {
  return (
    <div
      className={`bg-white rounded-xl shadow-sm p-5 ${className}`}
    >
      <div className="flex justify-between items-start">
        <div>
          <h4 className={titleClass}>{title}</h4>
          <div className={valueClass}>{value}</div>
          {subtitle && <p className={subtitleClass}>{subtitle}</p>}
        </div>
        <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
          <Icon className="h-5 w-5" />
        </div>
      </div>

      {trend && (
        <div className="flex items-center mt-4">
          <span
            className={`${trendValueClass} ${
              trend.value > 0 ? "text-green-600" : "text-red-600"
            }`}
          >
            {trend.value > 0 ? "↑" : "↓"} {Math.abs(trend.value)}%
          </span>
          <span className={trendLabelClass}>{trend.label}</span>
        </div>
      )}
    </div>
  );
};

export default DashboardWidget;