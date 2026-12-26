import { cn } from "@/lib/utils";

/** The centre column. Every block on the page sits in it. */
export function Column({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full border-x md:max-w-3xl", className)} {...props} />;
}

/** The hatched band between two panels. */
export function Band() {
  return (
    <div aria-hidden className="rule-top">
      <div className="hatch relative left-1/2 h-8 w-screen -translate-x-1/2" />
    </div>
  );
}

export function Panel({
  title,
  count,
  children,
  id,
}: {
  title: string;
  count?: number;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id}>
      <div className="rule-top px-4">
        <h2 className="pt-2 pb-1 text-3xl font-medium tracking-tight">
          {title}
          {count !== undefined && (
            <sup className="ml-1 text-sm font-normal tracking-normal text-muted-foreground">({count})</sup>
          )}
        </h2>
      </div>
      <div className="rule-top">{children}</div>
    </section>
  );
}

export function Tags({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className="border bg-muted/50 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function IconBox({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-6 shrink-0 place-items-center border border-foreground/60 bg-background [&_svg]:size-3.5",
        className,
      )}
    >
      {children}
    </span>
  );
}
