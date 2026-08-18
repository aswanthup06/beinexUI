import type {
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
}

export default function Button({
  children,
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  const variants = {
    primary: `
      bg-(--primary-900)
      text-white
      shadow-sm
      hover:bg-(--primary-hover)
      hover:shadow
      active:bg-(--primary-900)
    `,

    secondary: `
      border border-(--border)
      bg-(--surface)
      text-(--text-primary)
      shadow-sm
      hover:bg-(--surface-soft)
      hover:border-(--border-strong)
      active:bg-(--surface-soft)
    `,

    ghost: `
      text-(--text-secondary)
      hover:bg-(--surface-soft)
      hover:text-(--text-primary)
      active:bg-(--surface-soft)
    `,
  };

  return (
    <button
      type={type}
      {...props}
      className={`
  inline-flex
  h-9
  cursor-pointer
  items-center
  justify-center
  gap-2
  rounded-(--radius-sm)
  px-3.5
  text-xs
  font-medium
  tracking-[-0.01em]
  transition-all
  duration-150
  ease-out
  focus-visible:outline-2
  focus-visible:outline-offset-2
  focus-visible:outline-(--primary-700)
  disabled:cursor-not-allowed
  disabled:pointer-events-none
  disabled:opacity-50
  ${variants[variant]}
  ${className}
`}
    >
      {children}
    </button>
  );
}