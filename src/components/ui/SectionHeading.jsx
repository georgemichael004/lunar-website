import { cn } from "@/lib/utils";

const alignClasses = {
  left: "text-left items-start",
  center: "text-center items-center mx-auto",
  right: "text-right items-end ml-auto",
};

export default function SectionHeading({
  eyebrow,
  heading,
  description,
  align = "center",
  className,
  headingClassName,
  descriptionClassName,
  eyebrowClassName,
  as: HeadingTag = "h2",
}) {
  const alignment = alignClasses[align] || alignClasses.center;

  return (
    <div className={cn("flex flex-col max-w-3xl mb-12 sm:mb-16", alignment, className)}>
      {eyebrow && (
        <span
          className={cn(
            "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#3EBA7C]/10 text-[#3EBA7C] mb-3",
            eyebrowClassName
          )}
        >
          {eyebrow}
        </span>
      )}
      {heading && (
        <HeadingTag
          className={cn(
            "text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#212761] leading-tight mb-4",
            headingClassName
          )}
        >
          {heading}
        </HeadingTag>
      )}
      {description && (
        <p
          className={cn(
            "text-base sm:text-lg text-[#667085] leading-relaxed max-w-2xl",
            descriptionClassName
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
