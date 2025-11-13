import React from "react";

type PaginationVariant = "default" | "success" | "warning" | "danger" | "info" | "neutral";

const variantStyles: Record<PaginationVariant, string> = {
  default: "bg-gray-100 text-gray-800",
  success: "bg-green-100 text-green-800",
  warning: "bg-yellow-100 text-yellow-800",
  danger: "bg-red-100 text-red-800",
  info: "bg-blue-100 text-blue-800",
  neutral: "bg-gray-200 text-black",
};

export interface PaginationProps {
  pages: number;
  page: number;
  onChange: (idx: number) => void;
  variant?: PaginationVariant;
}

export const Pagination: React.FC<PaginationProps> = ({
  pages, page, onChange, variant = "default",
}) => (
  <nav aria-label="pagination">
    <ul className="inline-flex">
      {Array.from({ length: pages }).map((_, idx) => (
        <li key={idx}>
          <button
            className={`mx-1 px-3 py-1 rounded ${variantStyles[variant]} focus:outline-none focus:ring ${page === idx ? "font-bold ring-2" : ""}`}
            onClick={() => onChange(idx)}
            aria-current={page === idx ? "page" : undefined}
          >
            {idx + 1}
          </button>
        </li>
      ))}
    </ul>
  </nav>
);