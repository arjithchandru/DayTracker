import type { ChangeEvent } from 'react';
import styles from '../../styles/DayTracker.module.css';

interface FormInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  isRequired?: boolean;
  isMultiline?: boolean;
}

const FormInput = ({
  id,
  label,
  value,
  onChange,
  placeholder,
  isRequired = false,
  isMultiline = false,
}: FormInputProps) => {
  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void => {
    onChange(event.target.value);
  };

  return (
    <div className={styles.formFieldGroup}>
      <label htmlFor={id} className={styles.fieldLabel}>
        {label}
        {isRequired && <span className={styles.requiredIndicator}> *</span>}
      </label>
      {isMultiline ? (
        <textarea
          id={id}
          className={styles.textAreaInput}
          value={value}
          onChange={handleInputChange}
          placeholder={placeholder}
          rows={2}
        />
      ) : (
        <input
          id={id}
          type="text"
          className={styles.textInput}
          value={value}
          onChange={handleInputChange}
          placeholder={placeholder}
        />
      )}
    </div>
  );
};

export default FormInput;