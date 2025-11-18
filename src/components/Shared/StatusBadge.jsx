import React from "react";

const StatusBadge = ({ status, size = "md" }) => {
  const statusConfig = {
    pending: {
      label: "Pending",
      color: "bg-amber-100 text-amber-800 border-amber-200",
    },
    approved: {
      label: "Approved",
      color: "bg-green-100 text-green-800 border-green-200",
    },
    completed: {
      label: "Completed",
      color: "bg-blue-100 text-blue-800 border-blue-200",
    },
    cancelled: {
      label: "Cancelled",
      color: "bg-red-100 text-red-800 border-red-200",
    },
    active: {
      label: "Active",
      color: "bg-green-100 text-green-800 border-green-200",
    },
    inactive: {
      label: "Inactive",
      color: "bg-red-100 text-red-800 border-red-200",
    },
  };

  const sizeClasses = {
    sm: "px-3 py-1 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-5 py-2 text-base",
  };

  const config = statusConfig[status] || statusConfig.pending;

  return (
    <span
      className={`inline-flex items-center font-semibold rounded-full border ${config.color} ${sizeClasses[size]}`}
    >
      {config.label}
    </span>
  );
};

export default StatusBadge;
