import { cn } from '../../utils/cn';

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
  headingAs: Heading = 'h2',
}) {
  const centered = align === 'center';
  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        centered ? 'items-center text-center mx-auto max-w-2xl' : 'items-start max-w-3xl',
        className
      )}
    >
      {eyebrow && (
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
          {eyebrow}
        </p>
      )}
      {title && (
        <Heading className="font-display text-3xl leading-[1.12] tracking-[-0.015em] text-fg sm:text-4xl lg:text-[2.75rem]">
          {title}
        </Heading>
      )}
      {description && (
        <p className="text-base leading-relaxed text-fg-secondary sm:text-[17px]">
          {description}
        </p>
      )}
    </div>
  );
}
