import React, { ReactNode } from "react";
import { Alert, AlertProps } from "./Alert";

export interface AlertGroupProps {
  variant?: AlertProps["variant"];
  children: ReactNode;
}

export const AlertGroup: React.FC<AlertGroupProps> = ({
  variant = "default",
  children,
}) => (
  <div className="space-y-2">
    {React.Children.map(children, (child) =>
      React.isValidElement(child)
        ? React.cloneElement(child, { variant })
        : child
    )}
  </div>
);