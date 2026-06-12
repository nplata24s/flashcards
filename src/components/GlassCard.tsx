import type { ReactNode, CSSProperties } from 'react';
import './GlassCard.css';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: 'default' | 'strong' | 'subtle';
  style?: CSSProperties;
  padding?: 'sm' | 'md' | 'lg';
}

export function GlassCard({
  children,
  className = '',
  onClick,
  variant = 'default',
  style,
  padding = 'md',
}: GlassCardProps) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      className={`glass-card glass-card--${variant} glass-card--pad-${padding} ${onClick ? 'glass-card--clickable' : ''} ${className}`}
      onClick={onClick}
      style={style}
      type={onClick ? 'button' : undefined}
    >
      {children}
    </Tag>
  );
}
