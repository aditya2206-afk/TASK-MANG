import React from "react";

export default function Button({
  children,
  className = "",
  variant = "primary",
  size = "md",
  leftIcon,
  ...props
}) {
  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-5 py-3 text-base",
  };

  const base = `inline-flex items-center justify-center rounded-md font-semibold shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-1 transition ${sizes[size]}`;
  const variants = {
    primary: "bg-primary text-white hover:brightness-95 focus:ring-primary/50",
    success: "bg-green-500 text-white hover:brightness-95 focus:ring-green-300",
    warning:
      "bg-yellow-400 text-slate-900 hover:brightness-95 focus:ring-yellow-200",
    danger: "bg-red-500 text-white hover:brightness-95 focus:ring-red-300",
    ghost: "bg-transparent text-slate-700 hover:bg-slate-100",
  };

  return (
    <button
      className={`${base} ${variants[variant] || variants.primary} ${className}`}
      {...props}
    >
      {leftIcon && <span className="mr-2 -ml-1 inline-flex">{leftIcon}</span>}
      {children}
    </button>
  );
}
