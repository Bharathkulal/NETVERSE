import { cn } from '../../utils/cn';

const ELEVATION_CLASSES = {
  none: '',
  xs: 'nv-shadow-xs',
  sm: 'nv-shadow-sm',
  md: 'nv-shadow-md',
};

export function Surface({
  children,
  as: Component = 'div',
  subtle = false,
  elevation = 'xs',
  interactive = false,
  className,
  ...props
}) {
  return (
    <Component
      className={cn(
        'rounded-2xl border border-border transition-colors duration-200',
        subtle ? 'bg-surface-subtle' : 'bg-surface',
        ELEVATION_CLASSES[elevation],
        interactive && 'hover:border-border-strong',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
