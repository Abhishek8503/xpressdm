import { ButtonHTMLAttributes } from "react";

interface GoogleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
}

const GoogleIcon = () => (
  <img src="/assets/googleIcon.svg" alt="Google Icon" />
);

export function GoogleButton({ label = "Sign up with Google", className = "", ...props }: GoogleButtonProps) {
  return (
    /* Gradient border wrapper */
    <div className="p-[1.5px] rounded-[16px] grad-bg w-[50%]">
      <button
        {...props}
        className={`w-full flex items-center justify-center gap-3 py-3 px-5 rounded-[16px] bg-white text-[#060b13] font-normal text-sm max-sm:text-[10px]
          transition-opacity hover:opacity-90 ${className}`}
      >
        <GoogleIcon />
        {label}
      </button>
    </div>
  );
}
