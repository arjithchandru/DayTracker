import {
  convertTimeStringToMinutes,
  convertMinutesToTimeString,
} from './timeUtils';
import type { Task, TaskFormValues, TaskValidationResult } from '../types';

export const findDuplicateTaskByName = (
  existingTasks: Task[],
  candidateTaskName: string
): Task | undefined => {
  const normalizedCandidate = candidateTaskName.trim().toLowerCase();
  return existingTasks.find(
    (task) => task.taskName.trim().toLowerCase() === normalizedCandidate
  );
};

export const findOverlappingTask = (
  existingTasks: Task[],
  startMinutes: number,
  endMinutes: number
): Task | undefined => {
  return existingTasks.find((existingTask) => {
    return (
      startMinutes < existingTask.endMinutes &&
      endMinutes > existingTask.startMinutes
    );
  });
};

export const validateTaskFormInput = (
  formValues: TaskFormValues,
  existingTasks: Task[]
): TaskValidationResult => {
  const trimmedName = formValues.taskName ? formValues.taskName.trim() : '';

  if (!trimmedName) {
    return {
      isValid: false,
      errorMessage: 'Task name is mandatory. Please enter a task name.',
    };
  }

  const duplicateTask = findDuplicateTaskByName(existingTasks, trimmedName);
  if (duplicateTask) {
    return {
      isValid: false,
      errorMessage: `Duplicate task "${trimmedName}" already exists in this scenario. Please provide a unique task name.`,
    };
  }

  const startMinutes = convertTimeStringToMinutes(formValues.fromTime);
  const endMinutes = convertTimeStringToMinutes(formValues.toTime);

  if (startMinutes === null || endMinutes === null) {
    return {
      isValid: false,
      errorMessage: 'Please select both From Time and To Time.',
    };
  }

  if (endMinutes <= startMinutes) {
    return {
      isValid: false,
      errorMessage: 'To Time must be later than From Time within the same day.',
    };
  }

  const conflictingTask = findOverlappingTask(
    existingTasks,
    startMinutes,
    endMinutes
  );

  if (conflictingTask) {
    const conflictStart = convertMinutesToTimeString(
      conflictingTask.startMinutes
    );
    const conflictEnd = convertMinutesToTimeString(
      conflictingTask.endMinutes
    );
    return {
      isValid: false,
      errorMessage: `Time overlaps with "${conflictingTask.taskName}" (${conflictStart} - ${conflictEnd}). Please adjust the hours or provide a new time slot.`,
    };
  }

  return {
    isValid: true,
    errorMessage: '',
    startMinutes,
    endMinutes,
  };
};