import styles from '../../styles/DayTracker.module.css';

const FormInput = ({
  id,
  label,
  value,
  onChange,
  placeholder,
  isRequired = false,
  isMultiline = false,
}) => {
  const handleInputChange = (event) => {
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