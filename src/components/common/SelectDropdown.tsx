import type { ChangeEvent } from 'react';
import styles from '../../styles/DayTracker.module.css';

interface SelectOption<T extends string> {
  value: T;
  label: string;
}

interface SelectDropdownProps<T extends string> {
  id: string;
  label: string;
  value: T;
  options: readonly SelectOption<T>[];
  onChange: (value: T) => void;
}

const SelectDropdown = <T extends string,>({
  id,
  label,
  value,
  options,
  onChange,
}: SelectDropdownProps<T>) => {
  const handleSelectChange = (event: ChangeEvent<HTMLSelectElement>): void => {
    const selectedOption = options.find(
      (option) => option.value === event.target.value
    );
    if (selectedOption) {
      onChange(selectedOption.value);
    }
  };

  return (
    <div className={styles.formFieldGroup}>
      <label htmlFor={id} className={styles.fieldLabel}>
        {label}
      </label>
      <select
        id={id}
        className={styles.selectInput}
        value={value}
        onChange={handleSelectChange}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectDropdown;