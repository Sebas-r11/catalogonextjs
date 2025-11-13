import React from "react";

// Tipos de botón: colores para diferentes situaciones
type ButtonVariant = "default" | "success" | "warning" | "danger" | "info" | "neutral";
// Tamaños disponibles: pequeño, mediano y grande
type ButtonSize = "sm" | "md" | "lg";
// Clases CSS para cada tipo de botón
const variantStyles: Record<ButtonVariant, string> = {
  default: "bg-gray-800 text-white hover:bg-gray-700",      // Botón estándar
  success: "bg-green-600 text-white hover:bg-green-700",   // Botón de éxito
  warning: "bg-yellow-500 text-white hover:bg-yellow-600", // Botón de advertencia
  danger: "bg-red-600 text-white hover:bg-red-700",        // Botón de peligro
  info: "bg-blue-600 text-white hover:bg-blue-700",        // Botón informativo
  neutral: "bg-gray-400 text-black hover:bg-gray-500",     // Botón neutral
};
// Clases CSS para cada tamaño
const sizeStyles: Record<ButtonSize, string> = {
  sm: "py-1 px-3 text-xs",    // Botón pequeño
  md: "py-2 px-4 text-sm",    // Botón mediano
  lg: "py-3 px-6 text-base",  // Botón grande
};
// Props del botón: color, tamaño y lo que acepta un botón normal
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}
// Componente Button: muestra un botón con color y tamaño personalizable
export const Button: React.FC<ButtonProps> = ({
  children, // Lo que va dentro del botón
  variant = "default", // Color por defecto
  size = "md", // Tamaño por defecto
  className = "", // Clases extra
  ...props // Cualquier otra cosa que acepte un botón
}) => (
  <button
  // Aplica estilos según el color y tamaño elegidos
    className={`rounded focus:outline-none focus:ring-2 focus:ring-blue-400 ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
  {...props} // Pasa el resto de las props
  >
  {/* Contenido del botón */}
    {children}
  </button>
);