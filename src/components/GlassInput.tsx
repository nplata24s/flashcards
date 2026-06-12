import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import './GlassInput.css';

interface GlassInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function GlassInput({ label, className = '', id, ...props }: GlassInputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className={`glass-field ${className}`}>
      {label && (
        <label htmlFor={inputId} className="glass-field__label">
          {label}
        </label>
      )}
      <input id={inputId} className="glass-field__input" {...props} />
    </div>
  );
}

interface GlassTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export function GlassTextarea({
  label,
  className = '',
  id,
  ...props
}: GlassTextareaProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className={`glass-field ${className}`}>
      {label && (
        <label htmlFor={inputId} className="glass-field__label">
          {label}
        </label>
      )}
      <textarea id={inputId} className="glass-field__textarea" {...props} />
    </div>
  );
}
