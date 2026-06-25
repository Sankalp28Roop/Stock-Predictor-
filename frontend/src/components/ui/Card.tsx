import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  raised?: boolean;
}

export function Card({ children, raised = false, className = "", ...props }: CardProps) {
  return (
    <div
      className={`rounded-lg border border-[#2E2F33] p-5 transition-all duration-300 ${
        raised ? "bg-[#242528]" : "bg-[#1A1B1E]"
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`mb-4 flex items-center justify-between border-b border-[#2E2F33]/50 pb-3 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className = "", ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3 className={`font-sans text-sm font-semibold tracking-wide text-[#EDEDED] uppercase ${className}`} {...props}>
      {children}
    </h3>
  );
}

export function CardContent({ children, className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`text-[#A0A0A0] text-sm leading-relaxed ${className}`} {...props}>
      {children}
    </div>
  );
}
