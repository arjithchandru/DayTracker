import type {
  TASK_CATEGORIES,
  TASK_COLOR_PALETTE,
} from './constants/dayTrackerConstants';

export type TaskCategory =
  (typeof TASK_CATEGORIES)[keyof typeof TASK_CATEGORIES];

export type TaskColorClass =
  (typeof TASK_COLOR_PALETTE)[number]['cssClass'];

export interface Task {
  id: string;
  taskName: string;
  description: string;
  category: TaskCategory;
  startMinutes: number;
  endMinutes: number;
  colorClass: TaskColorClass;
}

export interface Scenario {
  id: string;
  name: string;
  tasks: Task[];
}

export interface TaskFormValues {
  taskName: string;
  description: string;
  category: TaskCategory;
  fromTime: string;
  toTime: string;
  colorClass: TaskColorClass;
}

export type TaskValidationResult =
  | {
      isValid: false;
      errorMessage: string;
    }
  | {
      isValid: true;
      errorMessage: '';
      startMinutes: number;
      endMinutes: number;
    };

export interface CategoryTotals {
  productiveMinutes: number;
  neutralMinutes: number;
  nonProductiveMinutes: number;
  trackedMinutes: number;
  untrackedMinutes: number;
}

export interface GapSegment {
  id: string;
  isGap: true;
  taskName: string;
  startMinutes: number;
  endMinutes: number;
  durationMinutes: number;
  colorClass: 'taskColorUntrackedGap';
}

export interface TaskSegment extends Task {
  isGap: false;
  durationMinutes: number;
}

export type DaySegment = GapSegment | TaskSegment;

export interface ScenarioProductivityAnalysis {
  categoryTotals: CategoryTotals;
  longNonProductiveTasks: Task[];
  daySegments: DaySegment[];
  untrackedGaps: GapSegment[];
}