import type { ReactNode, ButtonHTMLAttributes } from 'react';
import './GlassButton.css';

interface GlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export function GlassButton({
  children,
  variant = 'secondary',
  size = 'md',
  fullWidth = false,
  className = '',
  ...props
}: GlassButtonProps) {
  return (
    <button
      className={`glass-btn glass-btn--${variant} glass-btn--${size} ${fullWidth ? 'glass-btn--full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
