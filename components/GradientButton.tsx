import { ButtonHTMLAttributes } from "react";

interface GradientButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function GradientButton({ children, className = "", ...props }: GradientButtonProps) {
  return (
    <button
      {...props}
      className={`w-full py-4 rounded-full text-white font-normal text-base max-sm:text-xs
        grad-bg transition-opacity hover:opacity-90 active:opacity-75
        tracking-wide ${className}`}
    >
      {children}
    </button>
  );
}
