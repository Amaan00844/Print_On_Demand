import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'cyber';
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants: Record<string, string> = {
      primary: 'bg-neon-lime text-black hover:bg-[#A3E635] shadow-[0_10px_30px_-10px_rgba(193,255,114,0.3)] font-black uppercase tracking-widest',
      secondary: 'glass text-white hover:bg-white/10',
      outline: 'border-2 border-white/10 bg-transparent hover:bg-white/5 text-white font-bold uppercase tracking-widest',
      ghost: 'hover:bg-white/5 text-white/60 hover:text-white transition-all',
      cyber: 'bg-white text-black hover:bg-electric-blue hover:text-white shadow-2xl font-black uppercase tracking-[0.3em]',
    };

    const sizes: Record<string, string> = {
      sm: 'px-6 py-2 text-[10px]',
      md: 'px-8 py-3 text-xs',
      lg: 'px-10 py-5 text-sm',
      xl: 'px-12 py-8 text-lg',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-2xl transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:pointer-events-none',
          variants[variant] || variants.primary,
          sizes[size] || sizes.md,
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
