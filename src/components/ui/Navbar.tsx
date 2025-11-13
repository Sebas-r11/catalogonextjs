import React from "react";

export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {
  brand?: React.ReactNode;
  right?: React.ReactNode;
}

export const Navbar: React.FC<NavbarProps> = ({
  brand,
  right,
  className = "",
  ...props
}) => (
  <nav
    className={`w-full flex items-center justify-between bg-gray-900 text-white px-4 py-3 ${className}`}
    role="navigation"
    aria-label="main navigation"
    {...props}
  >
    <div>{brand}</div>
    <div>{right}</div>
  </nav>
);