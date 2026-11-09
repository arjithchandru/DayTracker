import { TASK_COLOR_PALETTE } from '../../constants/dayTrackerConstants';
import type { TaskColorClass } from '../../types';
import styles from '../../styles/DayTracker.module.css';

interface ColorSwatchPickerProps {
  selectedColorClass: TaskColorClass;
  onSelectColor: (colorClass: TaskColorClass) => void;
}

const ColorSwatchPicker = ({
  selectedColorClass,
  onSelectColor,
}: ColorSwatchPickerProps) => {
  return (
    <div className={styles.formFieldGroup}>
      <span className={styles.fieldLabel}>Task Color</span>
      <div className={styles.colorSwatchContainer}>
        {TASK_COLOR_PALETTE.map((swatch) => {
          const isSelected = selectedColorClass === swatch.cssClass;
          const swatchButtonClasses = [
            styles.colorSwatchButton,
            styles[swatch.cssClass],
            isSelected ? styles.colorSwatchSelected : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <button
              key={swatch.id}
              type="button"
              title={swatch.label}
              aria-label={swatch.label}
              className={swatchButtonClasses}
              onClick={() => onSelectColor(swatch.cssClass)}
            />
          );
        })}
      </div>
    </div>
  );
};

export default ColorSwatchPicker;