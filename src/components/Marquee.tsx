import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  className?: string;
  itemClassName?: string;
  /** Seconds for one full loop. */
  duration?: number;
}

/** Infinitely looping strip — two identical sets for a seamless loop, paused on hover. */
export default function Marquee({ items, className, itemClassName, duration = 36 }: MarqueeProps) {
  return (
    <div className={cn("marquee-group flex overflow-hidden", className)}>
      <div
        className="animate-marquee flex w-max items-center"
        style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center" aria-hidden={copy === 1 || undefined}>
            {items.map((item, i) => (
              <span key={i} className={cn("whitespace-nowrap px-7", itemClassName)}>
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
