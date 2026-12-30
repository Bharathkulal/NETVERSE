import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';

const VARIANT_CLASSES = {
  primary:
    'bg-fg text-bg hover:opacity-90 border border-transparent nv-shadow-xs',
  secondary:
    'bg-surface text-fg border border-border hover:border-border-strong hover:bg-surface-subtle nv-shadow-xs',
  accent:
    'bg-accent text-[#171717] hover:opacity-90 border border-transparent nv-shadow-xs',
  outline:
    'bg-transparent text-fg border border-border-strong hover:bg-surface-subtle',
  ghost:
    'bg-transparent text-fg-secondary border border-transparent hover:text-fg hover:bg-surface-subtle',
};

const SIZE_CLASSES = {
  sm: 'h-9 px-3.5 text-sm gap-1.5 rounded-lg',
  md: 'h-10 px-4.5 text-sm gap-2 rounded-xl',
  lg: 'h-12 px-6 text-base gap-2.5 rounded-xl',
  icon: 'h-9 w-9 p-0 rounded-lg justify-center',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  to,
  href,
  type = 'button',
  disabled = false,
  ...props
}) {
  const classes = cn(
    'inline-flex items-center justify-center font-medium whitespace-nowrap transition-all duration-150 cursor-pointer select-none',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong',
    'disabled:opacity-50 disabled:pointer-events-none',
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    className
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} disabled={disabled} className={classes} {...props}>
      {children}
    </button>
  );
}
