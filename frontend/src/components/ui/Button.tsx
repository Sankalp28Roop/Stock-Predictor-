import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "danger";
}

export function Button({ children, variant = "primary", className = "", ...props }: ButtonProps) {
  let baseStyle = "px-4 py-2 font-sans font-semibold text-xs tracking-wider rounded-md uppercase transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-[#00E599] disabled:opacity-50 disabled:cursor-not-allowed";
  
  let variantStyles = {
    primary: "bg-[#00E599] text-[#0C0D0D] hover:bg-[#00B87A] active:scale-[0.98]",
    secondary: "bg-transparent border border-[#2E2F33] text-[#EDEDED] hover:bg-[#242528] hover:border-[#EDEDED] active:scale-[0.98]",
    danger: "bg-[#FF4444] text-white hover:bg-red-700 active:scale-[0.98]"
  };

  return (
    <button
      className={`${baseStyle} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
