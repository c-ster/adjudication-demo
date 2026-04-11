"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "danger" | "success" | "ghost" | "outline" | "amber";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-tech-cyan hover:bg-tech-cyan-light text-white border-tech-cyan/50 glow-cyan",
  danger: "bg-red-600 hover:bg-red-500 text-white border-red-500/50 glow-red",
  success:
    "bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-500/50",
  amber:
    "bg-nps-gold hover:bg-yellow-400 text-nps-navy border-nps-gold/50 glow-gold font-semibold",
  ghost: "bg-transparent hover:bg-navy-700 text-slate-300 border-transparent",
  outline:
    "bg-transparent hover:bg-navy-800 text-slate-200 border-slate-600 hover:border-slate-500",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const sizeStyles = {
      sm: "px-3 py-1.5 text-xs",
      md: "px-4 py-2 text-sm",
      lg: "px-6 py-3 text-base",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-md border font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-tech-cyan/50 disabled:opacity-50 disabled:pointer-events-none",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...(props as any)}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
export default Button;
