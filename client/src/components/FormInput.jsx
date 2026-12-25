import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

/**
 * Accessible form input with optional hint, inline error, and password visibility toggle.
 */
export default function FormInput({
  id,
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  inputMode,
  hint,
  error,
  rightLabel,
  autoComplete,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const resolvedType = isPassword && showPassword ? 'text' : type;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="font-label text-xs font-semibold text-on-surface">
          {label}
        </label>
        {rightLabel}
      </div>

      <div className="relative flex items-center">
        <input
          id={id}
          name={id}
          type={resolvedType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          inputMode={inputMode}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          className={`w-full rounded-[10px] bg-surface-container border px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-1 transition-colors duration-150 ${
            isPassword ? 'pr-12' : ''
          } ${
            error
              ? 'border-error focus:border-error focus:ring-error'
              : 'border-outline-variant focus:border-primary focus:ring-primary'
          }`}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? `Hide ${label}` : `Show ${label}`}
            className="absolute right-3 text-on-surface-variant hover:text-on-surface p-1 transition-colors"
          >
            {showPassword ? (
              <EyeOff className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Eye className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {hint && !error && (
        <span id={`${id}-hint`} className="font-body text-xs text-on-surface-variant">
          {hint}
        </span>
      )}

      {error && (
        <span
          id={`${id}-error`}
          role="alert"
          className="font-body text-xs text-on-error-container"
        >
          {error}
        </span>
      )}
    </div>
  );
}
