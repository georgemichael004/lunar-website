import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = {
  primary:
    "bg-[#3EBA7C] text-white hover:bg-[#35a36c] active:bg-[#2d8c5d] shadow-sm font-semibold border border-transparent",
  secondary:
    "bg-[#212761] text-white hover:bg-[#1a1f4d] active:bg-[#13173a] shadow-sm font-semibold border border-transparent",
  outline:
    "bg-white text-[#212761] border border-[#E6E8EF] hover:bg-[#F7F7F7] hover:border-[#212761]/30 font-medium",
  ghost:
    "bg-transparent text-[#212761] hover:bg-[#F7F7F7] font-medium border border-transparent",
};

const buttonSizes = {
  sm: "px-3 py-1.5 text-xs rounded-lg gap-1.5",
  md: "px-5 py-2.5 text-sm rounded-xl gap-2",
  lg: "px-6 py-3.5 text-base rounded-xl gap-2.5",
};

const Button = forwardRef(function Button(
  {
    children,
    className,
    variant = "primary",
    size = "md",
    type = "button",
    disabled = false,
    as: Component = "button",
    ...props
  },
  ref
) {
  const variantStyles = buttonVariants[variant] || buttonVariants.primary;
  const sizeStyles = buttonSizes[size] || buttonSizes.md;

  const isButton = Component === "button";

  return (
    <Component
      ref={ref}
      {...(isButton ? { type, disabled } : {})}
      className={cn(
        "inline-flex items-center justify-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3EBA7C] disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
        variantStyles,
        sizeStyles,
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
});

Button.displayName = "Button";

export default Button;
