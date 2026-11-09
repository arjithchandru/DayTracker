import { MAX_SCENARIOS_ALLOWED } from '../../constants/dayTrackerConstants';
import ActionButton from '../common/ActionButton';
import styles from '../../styles/DayTracker.module.css';
import type { Scenario } from '../../types';

interface ScenarioManagerBarProps {
  scenarios: Scenario[];
  activeScenarioId: string;
  onSelectScenario: (scenarioId: string) => void;
  onAddScenario: () => void;
  onRemoveScenario: (scenarioId: string) => void;
}

const ScenarioManagerBar = ({
  scenarios,
  activeScenarioId,
  onSelectScenario,
  onAddScenario,
  onRemoveScenario,
}: ScenarioManagerBarProps) => {
  const hasReachedScenarioLimit =
    scenarios.length >= MAX_SCENARIOS_ALLOWED;

  return (
    <header className={styles.topHeaderBar}>
      <div>
        <h1 className={styles.appTitle}>24-Hour Day Planner & Optimizer</h1>
        <p className={styles.appSubtitle}>
          Plan up to {MAX_SCENARIOS_ALLOWED} scenarios and compare how your time
          is spent
        </p>
      </div>

      <div className={styles.scenarioControlsWrapper}>
        <div className={styles.scenarioTabsList}>
          {scenarios.map((scenario) => {
            const isActive = scenario.id === activeScenarioId;
            const tabClass = isActive
              ? styles.scenarioTabActive
              : styles.scenarioTabButton;

            return (
              <div key={scenario.id} className={styles.scenarioTabGroup}>
                <button
                  type="button"
                  className={tabClass}
                  onClick={() => onSelectScenario(scenario.id)}
                >
                  {scenario.name} ({scenario.tasks.length} tasks)
                </button>

                <button
                  type="button"
                  className={styles.removeScenarioButton}
                  aria-label={`Remove ${scenario.name}`}
                  title={`Remove ${scenario.name}`}
                  disabled={scenarios.length <= 1}
                  onClick={() => onRemoveScenario(scenario.id)}
                >
                  ×
                </button>
              </div>
            );
          })}
        </div>

        <ActionButton
          label={
            hasReachedScenarioLimit
              ? 'Max 3 Scenarios Created'
              : '+ New Scenario'
          }
          onClick={onAddScenario}
          variant="secondary"
          isDisabled={hasReachedScenarioLimit}
        />
      </div>
    </header>
  );
};

export default ScenarioManagerBar;