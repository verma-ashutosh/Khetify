import React from 'react';
import { clsx } from 'clsx';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'outlined' | 'interactive';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  padding = 'md',
  className,
  ...props
}) => {
  const baseStyles = 'rounded-2xl transition-all duration-200 overflow-hidden';

  const variants = {
    default: 'bg-white shadow-soft border border-slate-100',
    glass: 'glass-panel shadow-soft',
    outlined: 'bg-white border-2 border-slate-200',
    interactive: 'bg-white shadow-soft border border-slate-100 hover:shadow-floating hover:border-[#36513D]/30 cursor-pointer active:scale-[0.99]'
  };

  const paddings = {
    none: 'p-0',
    sm: 'p-3',
    md: 'p-4 sm:p-5',
    lg: 'p-6'
  };

  return (
    <div className={clsx(baseStyles, variants[variant], paddings[padding], className)} {...props}>
      {children}
    </div>
  );
};
