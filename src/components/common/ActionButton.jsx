import styles from '../../styles/DayTracker.module.css';

const ActionButton = ({
  label,
  onClick,
  type = 'button',
  variant = 'primary',
  isDisabled = false,
}) => {
  const variantClass =
    variant === 'secondary'
      ? styles.secondaryButton
      : variant === 'danger'
      ? styles.dangerButton
      : styles.primaryButton;

  return (
    <button
      type={type}
      className={variantClass}
      onClick={onClick}
      disabled={isDisabled}
    >
      {label}
    </button>
  );
};

export default ActionButton;