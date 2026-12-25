import React from 'react';
import { cn } from '@/lib/utils';

interface FormFieldProps {
  label: string;
  required?: boolean;
  labelIcon?: React.ReactNode;
  leadingIcon?: React.ReactNode;
  htmlFor?: string;
  className?: string;
  children: React.ReactNode;
}

export const INPUT_BASE_CLASS =
  'w-full rounded-xl border border-input bg-background/85 text-sm text-foreground placeholder:text-muted-foreground/65 focus:outline-none focus:ring-2 focus:ring-primary/55 focus:border-primary transition-all';

export function FormField({
  label,
  required,
  labelIcon,
  leadingIcon,
  htmlFor,
  className,
  children,
}: FormFieldProps) {
  return (
    <div className={cn('space-y-2', className)}>
      <label
        htmlFor={htmlFor}
        className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground"
      >
        {labelIcon}
        <span>{label}</span>
        {required && <span className="text-primary">*</span>}
      </label>
      <div className="relative">
        {leadingIcon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/80"
          >
            {leadingIcon}
          </span>
        )}
        {children}
      </div>
    </div>
  );
}
