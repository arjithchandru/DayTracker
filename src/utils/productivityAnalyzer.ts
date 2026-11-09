import {
  MINUTES_IN_FULL_DAY,
  NON_PRODUCTIVE_ALERT_THRESHOLD_MINUTES,
  TASK_CATEGORIES,
} from '../constants/dayTrackerConstants';
import { sortTasksByStartTime } from './timeUtils';
import type {
  CategoryTotals,
  DaySegment,
  GapSegment,
  ScenarioProductivityAnalysis,
  Task,
} from '../types';

export const calculateCategoryTotals = (tasks: Task[]): CategoryTotals => {
  const totals: CategoryTotals = {
    productiveMinutes: 0,
    neutralMinutes: 0,
    nonProductiveMinutes: 0,
    trackedMinutes: 0,
    untrackedMinutes: MINUTES_IN_FULL_DAY,
  };

  tasks.forEach((task) => {
    const duration = task.endMinutes - task.startMinutes;
    totals.trackedMinutes += duration;

    if (task.category === TASK_CATEGORIES.PRODUCTIVE) {
      totals.productiveMinutes += duration;
    } else if (task.category === TASK_CATEGORIES.NEUTRAL) {
      totals.neutralMinutes += duration;
    } else if (task.category === TASK_CATEGORIES.NON_PRODUCTIVE) {
      totals.nonProductiveMinutes += duration;
    }
  });

  totals.untrackedMinutes = Math.max(
    0,
    MINUTES_IN_FULL_DAY - totals.trackedMinutes
  );
  return totals;
};

export const findExceedingNonProductiveTasks = (tasks: Task[]): Task[] => {
  return tasks.filter((task) => {
    const duration = task.endMinutes - task.startMinutes;
    return (
      task.category === TASK_CATEGORIES.NON_PRODUCTIVE &&
      duration > NON_PRODUCTIVE_ALERT_THRESHOLD_MINUTES
    );
  });
};

export const buildDaySegmentsWithGaps = (tasks: Task[]): DaySegment[] => {
  const sortedTasks = sortTasksByStartTime(tasks);
  const segments: DaySegment[] = [];
  let cursorMinutes = 0;

  sortedTasks.forEach((task) => {
    if (task.startMinutes > cursorMinutes) {
      const gap: GapSegment = {
        id: `gap-${cursorMinutes}-${task.startMinutes}`,
        isGap: true,
        taskName: 'Untracked Time Gap',
        startMinutes: cursorMinutes,
        endMinutes: task.startMinutes,
        durationMinutes: task.startMinutes - cursorMinutes,
        colorClass: 'taskColorUntrackedGap',
      };
      segments.push(gap);
    }

    segments.push({
      ...task,
      isGap: false,
      durationMinutes: task.endMinutes - task.startMinutes,
    });

    cursorMinutes = task.endMinutes;
  });

  if (cursorMinutes < MINUTES_IN_FULL_DAY) {
    segments.push({
      id: `gap-${cursorMinutes}-${MINUTES_IN_FULL_DAY}`,
      isGap: true,
      taskName: 'Untracked Time Gap',
      startMinutes: cursorMinutes,
      endMinutes: MINUTES_IN_FULL_DAY,
      durationMinutes: MINUTES_IN_FULL_DAY - cursorMinutes,
      colorClass: 'taskColorUntrackedGap',
    });
  }

  return segments;
};

export const analyzeScenarioProductivity = (
  tasks: Task[]
): ScenarioProductivityAnalysis => {
  const categoryTotals = calculateCategoryTotals(tasks);
  const longNonProductiveTasks = findExceedingNonProductiveTasks(tasks);
  const daySegments = buildDaySegmentsWithGaps(tasks);
  const untrackedGaps = daySegments.filter(
    (segment): segment is GapSegment => segment.isGap
  );

  return {
    categoryTotals,
    longNonProductiveTasks,
    daySegments,
    untrackedGaps,
  };
};