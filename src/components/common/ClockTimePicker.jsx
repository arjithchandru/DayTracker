import dayjs from 'dayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DesktopTimePicker } from '@mui/x-date-pickers/DesktopTimePicker';
import { renderTimeViewClock } from '@mui/x-date-pickers/timeViewRenderers';
import styles from '../../styles/DayTracker.module.css';

const convertTimeTextToDayjs = (timeText) => {
  if (!timeText) {
    return null;
  }
  const [hours, minutes] = timeText.split(':').map(Number);
  return dayjs().hour(hours).minute(minutes).second(0);
};

const ClockTimePicker = ({ label, value, onChange }) => {
  const handleTimeChange = (newDayjsValue) => {
    if (!newDayjsValue || !newDayjsValue.isValid()) {
      onChange('');
      return;
    }
    onChange(newDayjsValue.format('HH:mm'));
  };

  return (
    <div className={styles.formFieldGroup}>
      <span className={styles.fieldLabel}>{label} *</span>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DesktopTimePicker
          ampm={false}
          value={convertTimeTextToDayjs(value)}
          onChange={handleTimeChange}
          viewRenderers={{
            hours: renderTimeViewClock,
            minutes: renderTimeViewClock,
          }}
          slotProps={{
            textField: {
              size: 'small',
              fullWidth: true,
            },
          }}
        />
      </LocalizationProvider>
    </div>
  );
};

export default ClockTimePicker;