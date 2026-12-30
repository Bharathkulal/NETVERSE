import { cn } from '../../utils/cn';

const TONE_CLASSES = {
  neutral: 'bg-surface-subtle text-fg-secondary border-border',
  accent: 'bg-accent-soft text-accent-strong border-accent/30',
  blue: 'bg-sci-blue-soft text-sci-blue border-sci-blue/25',
  cyan: 'bg-sci-cyan-soft text-sci-cyan border-sci-cyan/25',
  green: 'bg-sci-green-soft text-sci-green border-sci-green/25',
  amber: 'bg-sci-amber-soft text-sci-amber border-sci-amber/25',
  red: 'bg-sci-red-soft text-sci-red border-sci-red/25',
};

export function Badge({ children, tone = 'neutral', className, ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide whitespace-nowrap',
        TONE_CLASSES[tone] || TONE_CLASSES.neutral,
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
