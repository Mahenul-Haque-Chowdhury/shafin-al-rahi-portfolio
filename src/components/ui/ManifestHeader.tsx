import { Fragment, type ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { DrawRule } from "@/components/motion/DrawRule";

type Props = {
  index: string;
  items: readonly string[];
  /** Live content (e.g. the clock) kept outside the SplitText target so React can keep updating it. */
  trailing?: ReactNode;
  className?: string;
};

const sep = <span aria-hidden="true" className="mx-3 text-muted">·</span>;

/** Mono manifest row, e.g. "(02)  ABOUT  ·  DHAKA, BD", with a rule that draws under it. */
export function ManifestHeader({ index, items, trailing, className = "" }: Props) {
  return (
    <div className={`px-gutter ${className}`}>
      <div className="label pb-3">
        <Reveal as="p" type="words" className="inline">
          <span className="mr-3">({index})</span>
          {items.map((item, i) => (
            <Fragment key={item}>
              {i > 0 && sep}
              <span className={i === 0 ? undefined : "text-muted"}>{item}</span>
            </Fragment>
          ))}
        </Reveal>
        {trailing && (
          <span className="text-muted">
            {sep}
            {trailing}
          </span>
        )}
      </div>
      <DrawRule />
    </div>
  );
}
