import React from "react";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: "success" | "warning" | "danger" | "info" | "neutral";
}

export function Badge({ children, variant = "neutral", className = "", ...props }: BadgeProps) {
  let baseStyle = "inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-semibold uppercase tracking-wider border";
  
  let variantStyles = {
    success: "bg-[#00E599]/10 text-[#00E599] border-[#00E599]/30",
    warning: "bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/30",
    danger: "bg-[#FF4444]/10 text-[#FF4444] border-[#FF4444]/30",
    info: "bg-[#0EA5E9]/10 text-[#0EA5E9] border-[#0EA5E9]/30",
    neutral: "bg-[#242528] text-[#A0A0A0] border-[#2E2F33]"
  };

  return (
    <span
      className={`${baseStyle} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
