import { cn } from '../../utils/cn';

const SIZE_CLASSES = {
  narrow: 'max-w-3xl',
  default: 'max-w-7xl',
  wide: 'max-w-[88rem]',
  full: 'max-w-none',
};

export function Container({ children, size = 'default', className, ...props }) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-5 sm:px-8 lg:px-10',
        SIZE_CLASSES[size] || SIZE_CLASSES.default,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
