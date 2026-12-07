import { cn } from '@/lib/cn';

export function FlowzenLogo({ className, showWordmark = true }: { className?: string; showWordmark?: boolean }) {
  return (
    <div className={cn('inline-flex items-center gap-2.5 shrink-0 select-none', className)}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="28" height="28" rx="6" className="fill-primary" />
        <path
          d="M7.5 9.5H20.5M7.5 14H16.5M7.5 18.5H12.5"
          stroke="white"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      {showWordmark && (
        <span className="font-display text-base font-bold tracking-tight text-foreground whitespace-nowrap">
          FLOWZEN
        </span>
      )}
    </div>
  );
}
