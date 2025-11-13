import React, { useState } from "react";

type AccordionVariant = "default" | "success" | "warning" | "danger" | "info" | "neutral";

const variantStyles: Record<AccordionVariant, string> = {
  default: "border-gray-200",
  success: "border-green-200",
  warning: "border-yellow-200",
  danger: "border-red-200",
  info: "border-blue-200",
  neutral: "border-gray-400",
};

export interface AccordionProps {
  items: { title: string; content: React.ReactNode }[];
  variant?: AccordionVariant;
}

export const Accordion: React.FC<AccordionProps> = ({
  items, variant = "default",
}) => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="w-full">
      {items.map((item, idx) => (
        <div
          key={idx}
          className={`border-b ${variantStyles[variant]}`}
        >
          <button
            className="w-full text-left px-4 py-2 font-semibold focus:outline-none focus:ring"
            aria-expanded={open === idx}
            onClick={() => setOpen(open === idx ? null : idx)}
          >
            {item.title}
          </button>
          {open === idx && (
            <div className="px-4 py-2">
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};