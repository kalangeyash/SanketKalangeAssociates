import { cn } from "@/lib/utils";

export default function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "mb-6 flex items-center gap-3 font-mono text-2xs uppercase tracking-[0.28em] text-limestone",
        className,
      )}
    >
      <span className="inline-block h-px w-6 shrink-0 bg-limestone" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
