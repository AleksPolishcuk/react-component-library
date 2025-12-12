import React, { useState, type InputHTMLAttributes, forwardRef } from 'react';
import styles from './Input.module.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  clearable?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      type = 'text',
      label,
      error,
      clearable = false,
      value,
      onChange,
      className = '',
      ...props
    },
    ref
  ) => {
    const [inputType, setInputType] = useState(type);
    const [inputValue, setInputValue] = useState(value || '');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      setInputValue(newValue);
      onChange?.(e);
    };

    const handleClear = () => {
      setInputValue('');
      // Створюємо подію для очищення
      const clearEvent = {
        target: { value: '' },
        currentTarget: { value: '' },
      } as React.ChangeEvent<HTMLInputElement>;
      onChange?.(clearEvent);
    };

    const togglePasswordVisibility = () => {
      setInputType((prev) => (prev === 'password' ? 'text' : 'password'));
    };

    return (
      <div className={`${styles.inputContainer} ${className}`}>
        {label && <label className={styles.label}>{label}</label>}
        <div className={styles.inputWrapper}>
          <input
            ref={ref}
            type={inputType}
            value={inputValue}
            onChange={handleChange}
            className={`${styles.input} ${error ? styles.error : ''}`}
            {...props}
          />
          {type === 'password' && (
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className={styles.iconButton}
              aria-label={
                inputType === 'password' ? 'Show password' : 'Hide password'
              }
            >
              {inputType === 'password' ? '👁️' : '🔒'}
            </button>
          )}
          {clearable && inputValue && (
            <button
              type="button"
              onClick={handleClear}
              className={styles.iconButton}
              aria-label="Clear input"
            >
              ✕
            </button>
          )}
        </div>
        {error && <span className={styles.errorMessage}>{error}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
