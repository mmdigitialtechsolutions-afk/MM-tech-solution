import { cn } from "@/lib/utils";

interface HeadingProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "h4";
  className?: string;
  gradient?: boolean;
}

const headingStyles = {
  h1: "text-4xl sm:text-5xl lg:text-6xl font-bold",
  h2: "text-3xl sm:text-4xl lg:text-[2.5rem] font-semibold",
  h3: "text-2xl sm:text-[1.75rem] font-medium",
  h4: "text-xl font-medium",
};

export function Heading({
  children,
  as: Tag = "h2",
  className,
  gradient = false,
}: HeadingProps) {
  return (
    <Tag
      className={cn(
        "font-[family-name:var(--font-heading)] leading-tight tracking-tight",
        headingStyles[Tag],
        gradient && "gradient-text",
        className
      )}
    >
      {children}
    </Tag>
  );
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  label?: string;
  align?: "left" | "center";
  gradient?: boolean;
}

export function SectionHeader({
  title,
  subtitle,
  label,
  align = "center",
  gradient = false,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12 lg:mb-16",
        align === "center" && "text-center mx-auto max-w-3xl"
      )}
    >
      {label && (
        <span className="mb-4 inline-block rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5 text-sm font-medium text-accent">
          {label}
        </span>
      )}
      <Heading as="h2" gradient={gradient} className="mb-4">
        {title}
      </Heading>
      {subtitle && (
        <p className="text-base lg:text-lg text-muted leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
