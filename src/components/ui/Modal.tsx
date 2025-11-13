import React from "react";

type ModalVariant = "default" | "success" | "warning" | "danger" | "info" | "neutral";

const variantStyles: Record<ModalVariant, string> = {
  default: "bg-white",
  success: "bg-green-50",
  warning: "bg-yellow-50",
  danger: "bg-red-50",
  info: "bg-blue-50",
  neutral: "bg-gray-50",
};

export interface ModalProps extends React.HTMLAttributes<HTMLDivElement> {
  open: boolean;
  onClose?: () => void;
  variant?: ModalVariant;
}

export const Modal: React.FC<ModalProps> = ({
  children,
  open,
  onClose,
  variant = "default",
  className = "",
  ...props
}) => !open ? null : (
  <div
    className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
    role="dialog"
    aria-modal="true"
    tabIndex={-1}
    onClick={onClose}
  >
    <div className={`rounded-lg shadow-lg p-6 min-w-[300px] ${variantStyles[variant]} ${className}`} onClick={e => e.stopPropagation()} {...props}>
      {children}
    </div>
  </div>
);