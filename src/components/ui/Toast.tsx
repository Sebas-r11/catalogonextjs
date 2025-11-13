import React from "react";

type ToastVariant = "default" | "success" | "warning" | "danger" | "info" | "neutral";

const variantStyles: Record<ToastVariant, string> = {
  default: "bg-gray-800 text-white",
  success: "bg-green-700 text-white",
  warning: "bg-yellow-600 text-white",
  danger: "bg-red-700 text-white",
  info: "bg-blue-700 text-white",
  neutral: "bg-gray-400 text-black",
};

export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: ToastVariant;
}

export const Toast: React.FC<ToastProps> = ({
  children,
  variant = "default",
  className = "",
  ...props
}) => (
  <div
    className={`rounded shadow-lg px-4 py-2 fixed bottom-4 right-4 ${variantStyles[variant]} ${className}`}
    role="status"
    {...props}
  >
    {children}
  </div>
);