type Props = {
  index: string;
  items: readonly string[];
  className?: string;
};

/** Mono manifest row, e.g. "(02)  ABOUT  ·  DHAKA, BD", with a rule under it. */
export function ManifestHeader({ index, items, className = "" }: Props) {
  return (
    <div className={`px-gutter ${className}`}>
      <p className="label flex flex-wrap items-center gap-x-4 gap-y-1 pb-3 text-muted">
        <span className="text-fg">({index})</span>
        {items.map((item, i) => (
          <span key={item} className="flex items-center gap-4">
            {i > 0 && <span aria-hidden="true">·</span>}
            <span className={i === 0 ? "text-fg" : undefined}>{item}</span>
          </span>
        ))}
      </p>
      <div className="h-px w-full bg-rule" />
    </div>
  );
}
