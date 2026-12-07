import { cn } from "@/lib/utils";

type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "center" | "left";
  className?: string;
};

export function SectionTitle({
  eyebrow,
  title,
  lead,
  align = "center",
  className,
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-3xl min-w-0 space-y-3 px-4 sm:space-y-4",
        align === "center" && "text-center",
        className
      )}
    >
      {eyebrow ? (
        <p className="text-sm font-semibold tracking-wide text-[var(--ritanowa-gold)] sm:text-base md:text-lg">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-balance text-2xl font-bold leading-snug tracking-tight text-foreground sm:text-3xl md:text-4xl">
        {title}
      </h2>
      <svg aria-hidden="true" viewBox="0 0 180 12" className={cn("h-2 w-32 text-[#d7b477] sm:w-40", align === "center" && "mx-auto")}><path d="M3 7 Q22 2 44 6 T86 6 T129 5 T177 7" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity=".8"/><path d="M8 9 Q50 5 91 8 T171 8" fill="none" stroke="currentColor" strokeWidth="1" opacity=".45"/></svg>
      {lead ? (
        <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
          {lead}
        </p>
      ) : null}
    </div>
  );
}
