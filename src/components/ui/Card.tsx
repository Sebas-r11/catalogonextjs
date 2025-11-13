import React from "react";
// Define los las variantes que puede tener la tarjeta.
type CardVariant = "default" | "success" | "warning" | "danger" | "info" | "neutral";
// Asocia cada variante con una clase
const variantStyles: Record<CardVariant, string> = {
  default: "bg-white border-gray-300",
  success: "bg-green-50 border-green-200",
  warning: "bg-yellow-50 border-yellow-200",
  danger: "bg-red-50 border-red-200",
  info: "bg-blue-50 border-blue-200",
  neutral: "bg-gray-50 border-gray-200",
};
// Propiedades que acepta el componente Card.
// - variant: permite elegir el estilo visual de la tarjeta.
// - Hereda todas las propiedades
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
}
// Componente funcional Card
// Renderiza un contenedor visual con estilos y contenido personalizado.
// - children: contenido interno de la tarjeta.
// - variant: determina el color y estilo de la tarjeta.
// - className: permite agregar clases adicionales.
// - ...props: cualquier otra propiedad estándar de un div.
export const Card: React.FC<CardProps> = ({
  children, // Elementos hijos que se mostrarán dentro de la tarjeta
  variant = "default", // Variante visual por defecto
  className = "", // Clases adicionales
  ...props
}) => (
  <div
    // Aplica estilos base y los estilos según la variante seleccionada
    className={`border rounded-lg shadow-sm p-6 ${variantStyles[variant]} ${className}`}
    {...props} // Permite pasar cualquier otra prop al div
  >
    {/* Renderiza el contenido interno */}
    {children}
  </div>
);