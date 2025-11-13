import React from "react";

type ProgressVariant = "default" | "success" | "warning" | "danger" | "info" | "neutral";

const variantStyles: Record<ProgressVariant, string> = {
  default: "bg-blue-600",
  success: "bg-green-600",
  warning: "bg-yellow-500",
  danger: "bg-red-600",
  info: "bg-blue-400",
  neutral: "bg-gray-400",
};

export interface ProgressProps {
  value: number; // from 0 to 100
  variant?: ProgressVariant;
}

export const Progress: React.FC<ProgressProps> = ({
  value,
  variant = "default",
}) => (
  <div className="w-full bg-gray-200 rounded h-2.5">
    <div
      className={`h-2.5 rounded ${variantStyles[variant]}`}
      style={{ width: `${value}%` }}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    />
  </div>
);