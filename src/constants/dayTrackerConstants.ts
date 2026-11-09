export const MAX_SCENARIOS_ALLOWED = 3;
export const MINUTES_IN_FULL_DAY = 1440;
export const NON_PRODUCTIVE_ALERT_THRESHOLD_MINUTES = 90;

export const TASK_CATEGORIES = {
  PRODUCTIVE: 'Productive',
  NEUTRAL: 'Neutral',
  NON_PRODUCTIVE: 'Non Productive',
} as const;

export const TASK_CATEGORY_OPTIONS = [
  { value: TASK_CATEGORIES.PRODUCTIVE, label: 'Productive' },
  { value: TASK_CATEGORIES.NEUTRAL, label: 'Neutral' },
  { value: TASK_CATEGORIES.NON_PRODUCTIVE, label: 'Non Productive' },
] as const;

export const TASK_COLOR_PALETTE = [
  { id: 'colorCobalt', label: 'Cobalt Blue', cssClass: 'taskColorCobalt' },
  { id: 'colorEmerald', label: 'Emerald Green', cssClass: 'taskColorEmerald' },
  { id: 'colorAmber', label: 'Amber Gold', cssClass: 'taskColorAmber' },
  { id: 'colorCoral', label: 'Coral Red', cssClass: 'taskColorCoral' },
  { id: 'colorViolet', label: 'Royal Violet', cssClass: 'taskColorViolet' },
  { id: 'colorTeal', label: 'Deep Teal', cssClass: 'taskColorTeal' },
  { id: 'colorMagenta', label: 'Magenta Rose', cssClass: 'taskColorMagenta' },
  { id: 'colorSlate', label: 'Slate Cyan', cssClass: 'taskColorSlate' },
] as const;

export const TIMELINE_HOUR_MARKERS = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
  22, 23, 24,
] as const;