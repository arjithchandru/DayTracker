import styles from '../../styles/DayTracker.module.css';

const SelectDropdown = ({ id, label, value, options, onChange }) => {
  const handleSelectChange = (event) => {
    onChange(event.target.value);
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