import Link from "next/link";

type SubpageHeaderProps = {
  title: string;
  description?: string;
};

export function SubpageHeader({ title, description }: SubpageHeaderProps) {
  return (
    <header className="border-b border-border/60 bg-[color-mix(in_srgb,var(--ritanowa-sand)_25%,var(--background))] py-8 sm:py-12 md:py-16">
      <div className="page-container min-w-0 max-w-3xl">
        <p className="mb-3 flex flex-wrap items-center gap-x-1 text-sm font-medium text-[var(--ritanowa-gold-text)] sm:text-base">
          <Link
            href="/"
            className="rounded-full text-[var(--ritanowa-terracotta-text)] hover:underline"
          >
            トップ
          </Link>
          <span className="text-muted-foreground"> / </span>
          <span className="text-muted-foreground">{title}</span>
        </p>
        <h1 className="text-balance text-[clamp(1.5rem,4.5vw,2.25rem)] font-bold leading-snug tracking-tight">
          {title}
        </h1>
        {description ? (
          <p className="mt-3 text-pretty text-base leading-[1.8] text-muted-foreground sm:text-lg md:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </header>
  );
}
