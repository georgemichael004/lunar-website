import { cn } from "@/lib/utils";

const containerSizes = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-7xl",
  full: "max-w-full",
};

export default function Container({
  children,
  className,
  size = "lg",
  as: Component = "div",
  ...props
}) {
  const sizeClass = containerSizes[size] || containerSizes.lg;

  return (
    <Component
      className={cn("w-full mx-auto px-4 sm:px-6 lg:px-8", sizeClass, className)}
      {...props}
    >
      {children}
    </Component>
  );
}
