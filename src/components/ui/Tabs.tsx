import React from "react";

type TabVariant = "default" | "success" | "warning" | "danger" | "info" | "neutral";

const variantStyles: Record<TabVariant, string> = {
  default: "text-gray-700 border-gray-300 data-[active=true]:border-b-2 data-[active=true]:border-blue-600",
  success: "text-green-700 data-[active=true]:border-green-600",
  warning: "text-yellow-700 data-[active=true]:border-yellow-600",
  danger: "text-red-700 data-[active=true]:border-red-600",
  info: "text-blue-700 data-[active=true]:border-blue-600",
  neutral: "text-gray-500 data-[active=true]:border-gray-600",
};

export interface TabsProps {
  tabs: { label: string }[];
  activeTab: number;
  onChange: (idx: number) => void;
  variant?: TabVariant;
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTab,
  onChange,
  variant = "default",
}) => (
  <div className="flex space-x-2 border-b">
    {tabs.map((tab, idx) => (
      <button
        key={tab.label}
        className={`px-4 py-2 focus:outline-none focus:ring ${variantStyles[variant]} ${activeTab === idx ? "data-[active=true]" : ""}`}
        role="tab"
        aria-selected={activeTab === idx}
        tabIndex={0}
        onClick={() => onChange(idx)}
        data-active={activeTab === idx}
      >
        {tab.label}
      </button>
    ))}
  </div>
);