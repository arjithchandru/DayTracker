export const convertTimeStringToMinutes = (timeString) => {
  if (!timeString || !timeString.includes(':')) {
    return null;
  }
  const [hoursText, minutesText] = timeString.split(':');
  const hours = Number(hoursText);
  const minutes = Number(minutesText);

  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return null;
  }
  return hours * 60 + minutes;
};

export const convertMinutesToTimeString = (totalMinutes) => {
  const clampedMinutes = Math.max(0, Math.min(1440, totalMinutes));
  const hours = Math.floor(clampedMinutes / 60);
  const minutes = clampedMinutes % 60;
  const paddedHours = String(hours).padStart(2, '0');
  const paddedMinutes = String(minutes).padStart(2, '0');
  return `${paddedHours}:${paddedMinutes}`;
};

export const formatDurationFromMinutes = (totalMinutes) => {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours === 0) {
    return `${minutes}m`;
  }
  if (minutes === 0) {
    return `${hours}h`;
  }
  return `${hours}h ${minutes}m`;
};

export const sortTasksByStartTime = (tasks) => {
  return [...tasks].sort((firstTask, secondTask) => {
    return firstTask.startMinutes - secondTask.startMinutes;
  });
};