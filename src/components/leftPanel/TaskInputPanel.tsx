import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  TASK_CATEGORIES,
  TASK_CATEGORY_OPTIONS,
  TASK_COLOR_PALETTE,
} from '../../constants/dayTrackerConstants';
import { validateTaskFormInput } from '../../utils/taskValidationUtils';
import {
  convertMinutesToTimeString,
  formatDurationFromMinutes,
  sortTasksByStartTime,
} from '../../utils/timeUtils';
import FormInput from '../common/FormInput';
import SelectDropdown from '../common/SelectDropdown';
import ClockTimePicker from '../common/ClockTimePicker';
import ColorSwatchPicker from '../common/ColorSwatchPicker';
import ActionButton from '../common/ActionButton';
import styles from '../../styles/DayTracker.module.css';
import type { Scenario, Task, TaskFormValues } from '../../types';

interface TaskInputPanelProps {
  activeScenario: Scenario;
  onAddTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
}

const INITIAL_FORM_STATE: TaskFormValues = {
  taskName: '',
  description: '',
  category: TASK_CATEGORIES.PRODUCTIVE,
  fromTime: '09:00',
  toTime: '10:30',
  colorClass: TASK_COLOR_PALETTE[0].cssClass,
};

const TaskInputPanel = ({
  activeScenario,
  onAddTask,
  onDeleteTask,
}: TaskInputPanelProps) => {
  const [formState, setFormState] =
    useState<TaskFormValues>(INITIAL_FORM_STATE);
  const [validationError, setValidationError] = useState('');

  const updateFormField = <K extends keyof TaskFormValues,>(
    fieldName: K,
    value: TaskFormValues[K]
  ): void => {
    setFormState((previous) => ({
      ...previous,
      [fieldName]: value,
    }));
    if (validationError) {
      setValidationError('');
    }
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    const validationResult = validateTaskFormInput(
      formState,
      activeScenario.tasks
    );

    if (!validationResult.isValid) {
      setValidationError(validationResult.errorMessage);
      return;
    }

    const newTask: Task = {
      id: `task-${Date.now()}`,
      taskName: formState.taskName.trim(),
      description: formState.description.trim(),
      category: formState.category,
      startMinutes: validationResult.startMinutes,
      endMinutes: validationResult.endMinutes,
      colorClass: formState.colorClass,
    };

    onAddTask(newTask);
    setValidationError('');
    setFormState((previous) => ({
      ...previous,
      taskName: '',
      description: '',
      fromTime: formState.toTime,
    }));
  };

  const sortedTasks = sortTasksByStartTime(activeScenario.tasks);

  return (
    <section className={styles.panelCard}>
      <h2 className={styles.panelHeading}>
        Add Task — {activeScenario.name}
      </h2>

      <form onSubmit={handleFormSubmit} className={styles.taskForm}>
        <FormInput
          id="taskNameInput"
          label="Task Name"
          value={formState.taskName}
          onChange={(value) => updateFormField('taskName', value)}
          placeholder="e.g., Deep Coding Session"
          isRequired
        />

        <FormInput
          id="taskDescriptionInput"
          label="Description (Optional)"
          value={formState.description}
          onChange={(value) => updateFormField('description', value)}
          placeholder="Optional details about this block"
          isMultiline
        />

        <SelectDropdown
          id="taskCategorySelect"
          label="Productivity Category"
          value={formState.category}
          options={TASK_CATEGORY_OPTIONS}
          onChange={(value) => updateFormField('category', value)}
        />

        <div className={styles.timePickerGrid}>
          <ClockTimePicker
            label="From Time"
            value={formState.fromTime}
            onChange={(value) => updateFormField('fromTime', value)}
          />
          <ClockTimePicker
            label="To Time"
            value={formState.toTime}
            onChange={(value) => updateFormField('toTime', value)}
          />
        </div>

        <ColorSwatchPicker
          selectedColorClass={formState.colorClass}
          onSelectColor={(value) => updateFormField('colorClass', value)}
        />

        {validationError && (
          <div role="alert" className={styles.validationErrorBanner}>
            {validationError}
          </div>
        )}

        <ActionButton label="Add Task to Day" type="submit" variant="primary" />
      </form>

      <div className={styles.taskListSection}>
        <h3 className={styles.subHeading}>Scheduled Tasks</h3>
        {sortedTasks.length === 0 ? (
          <p className={styles.emptyStateText}>
            No tasks scheduled in {activeScenario.name} yet.
          </p>
        ) : (
          <ul className={styles.scheduledTaskList}>
            {sortedTasks.map((task) => {
              const duration = task.endMinutes - task.startMinutes;
              return (
                <li key={task.id} className={styles.scheduledTaskItem}>
                  <span
                    className={`${styles.taskColorDot} ${styles[task.colorClass]}`}
                  />
                  <div className={styles.scheduledTaskDetails}>
                    <div className={styles.scheduledTaskTitleRow}>
                      <strong>{task.taskName}</strong>
                      <span className={styles.categoryBadge}>
                        {task.category}
                      </span>
                    </div>
                    <span className={styles.scheduledTaskTime}>
                      {convertMinutesToTimeString(task.startMinutes)} –{' '}
                      {convertMinutesToTimeString(task.endMinutes)} (
                      {formatDurationFromMinutes(duration)})
                    </span>
                    {task.description && (
                      <p className={styles.scheduledTaskDesc}>
                        {task.description}
                      </p>
                    )}
                  </div>
                  <ActionButton
                    label="Remove"
                    variant="danger"
                    onClick={() => onDeleteTask(task.id)}
                  />
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
};

export default TaskInputPanel;