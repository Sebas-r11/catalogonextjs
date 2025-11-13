import React from "react";

type InputVariant = "default" | "success" | "warning" | "danger" | "info" | "neutral";
type InputSize = "sm" | "md" | "lg";

const variantStyles: Record<InputVariant, string> = {
  default: "border-gray-400 focus:border-blue-600",
  success: "border-green-400 focus:border-green-600",
  warning: "border-yellow-400 focus:border-yellow-600",
  danger: "border-red-400 focus:border-red-600",
  info: "border-blue-400 focus:border-blue-600",
  neutral: "border-gray-200 focus:border-gray-500",
};

const sizeStyles: Record<InputSize, string> = {
  sm: "py-1 px-2 text-xs",
  md: "py-2 px-3 text-sm",
  lg: "py-3 px-4 text-base",
};

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: InputVariant;
  size?: InputSize;
}

export const Input: React.FC<InputProps> = ({
  variant = "default",
  size = "md",
  className = "",
  ...props
}) => (
  <input
    className={`rounded border focus:outline-none focus:ring-2 ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    {...props}
  />
);