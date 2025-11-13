import React from "react";

type AlertVariant = "default" | "success" | "warning" | "danger" | "info" | "neutral";

const variantStyles: Record<AlertVariant, string> = {
  default: "bg-gray-100 text-gray-700 border-gray-300",
  success: "bg-green-50 text-green-800 border-green-200",
  warning: "bg-yellow-50 text-yellow-800 border-yellow-200",
  danger: "bg-red-50 text-red-800 border-red-200",
  info: "bg-blue-50 text-blue-800 border-blue-200",
  neutral: "bg-gray-50 text-gray-800 border-gray-200",
};

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
}

export const Alert: React.FC<AlertProps> = ({
  children,
  variant = "default",
  className = "",
  ...props
}) => (
  <div
    role="alert"
    className={`border rounded-md px-4 py-3 ${variantStyles[variant]} ${className}`}
    {...props}
  >
    {children}
  </div>
);