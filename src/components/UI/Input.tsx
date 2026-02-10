import { InputHTMLAttributes, TextareaHTMLAttributes, forwardRef } from 'react';
import './Input.css';

interface BaseInputProps {
  label?: string;
  error?: string;
  className?: string;
}

interface InputProps
  extends InputHTMLAttributes<HTMLInputElement>,
    BaseInputProps {}

interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement>,
    BaseInputProps {
  rows?: number;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    const inputId = props.id || `input-${props.name || 'default'}`;
    const inputClasses = `input ${error ? 'input--error' : ''} ${className}`.trim();

    return (
      <div className="input-wrapper">
        {label && (
          <label htmlFor={inputId} className="input-label">
            {label}
            {props.required && <span className="input-required">*</span>}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          className={inputClasses}
          {...props}
        />
        {error && <span className="input-error">{error}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className = '', rows = 4, ...props }, ref) => {
    const textareaId = props.id || `textarea-${props.name || 'default'}`;
    const textareaClasses = `input input--textarea ${
      error ? 'input--error' : ''
    } ${className}`.trim();

    return (
      <div className="input-wrapper">
        {label && (
          <label htmlFor={textareaId} className="input-label">
            {label}
            {props.required && <span className="input-required">*</span>}
          </label>
        )}
        <textarea
          id={textareaId}
          ref={ref}
          className={textareaClasses}
          rows={rows}
          {...props}
        />
        {error && <span className="input-error">{error}</span>}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
