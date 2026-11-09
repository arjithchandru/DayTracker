import type {
  ButtonHTMLAttributes,
  MouseEventHandler,
  ReactNode,
} from 'react';
import styles from '../../styles/DayTracker.module.css';

interface ActionButtonProps {
  label: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
  variant?: 'primary' | 'secondary' | 'danger';
  isDisabled?: boolean;
}

const ActionButton = ({
  label,
  onClick,
  type = 'button',
  variant = 'primary',
  isDisabled = false,
}: ActionButtonProps) => {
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