import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({
  children,
  className = "",
}: CardProps) {
  return (
    <div
      className={`
        rounded-(--radius-lg)
        border border-(--border)
        bg-(--surface)
        transition-all
        duration-200
        hover:border-(--border-strong)
        hover:shadow-sm
        ${className}
      `}
    >
      {children}
    </div>
  );
}