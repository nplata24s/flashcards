import './Toggle.css';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}

export function Toggle({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}: ToggleProps) {
  return (
    <label className={`toggle ${disabled ? 'toggle--disabled' : ''}`}>
      <div className="toggle__info">
        <span className="toggle__label">{label}</span>
        {description && (
          <span className="toggle__description">{description}</span>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-disabled={disabled}
        disabled={disabled}
        className={`toggle__switch ${checked ? 'toggle__switch--on' : ''}`}
        onClick={() => !disabled && onChange(!checked)}
      >
        <span className="toggle__knob" />
      </button>
    </label>
  );
}

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  indent?: boolean;
}

export function Checkbox({
  checked,
  onChange,
  label,
  description,
  indent,
}: CheckboxProps) {
  return (
    <label className={`checkbox ${indent ? 'checkbox--indent' : ''}`}>
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        className={`checkbox__box ${checked ? 'checkbox__box--checked' : ''}`}
        onClick={() => onChange(!checked)}
      >
        {checked && <span className="checkbox__check">✓</span>}
      </button>
      <div className="checkbox__info">
        <span className="checkbox__label">{label}</span>
        {description && (
          <span className="checkbox__description">{description}</span>
        )}
      </div>
    </label>
  );
}
