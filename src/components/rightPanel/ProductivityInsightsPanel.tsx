import { analyzeScenarioProductivity } from '../../utils/productivityAnalyzer';
import {
  convertMinutesToTimeString,
  formatDurationFromMinutes,
} from '../../utils/timeUtils';
import styles from '../../styles/DayTracker.module.css';
import type { Scenario } from '../../types';

interface ProductivityInsightsPanelProps {
  activeScenario: Scenario;
  allScenarios: Scenario[];
}

const ProductivityInsightsPanel = ({
  activeScenario,
  allScenarios,
}: ProductivityInsightsPanelProps) => {
  const {
    categoryTotals,
    longNonProductiveTasks,
    untrackedGaps,
  } = analyzeScenarioProductivity(activeScenario.tasks);

  return (
    <section className={styles.panelCard}>
      <h2 className={styles.panelHeading}>
        Productivity & Optimization — {activeScenario.name}
      </h2>

      <div className={styles.metricsGrid}>
        <div className={`${styles.metricBox} ${styles.metricProductive}`}>
          <span className={styles.metricLabel}>Productive Hours</span>
          <strong className={styles.metricValue}>
            {formatDurationFromMinutes(categoryTotals.productiveMinutes)}
          </strong>
        </div>

        <div className={`${styles.metricBox} ${styles.metricNeutral}`}>
          <span className={styles.metricLabel}>Neutral Hours</span>
          <strong className={styles.metricValue}>
            {formatDurationFromMinutes(categoryTotals.neutralMinutes)}
          </strong>
        </div>

        <div className={`${styles.metricBox} ${styles.metricNonProductive}`}>
          <span className={styles.metricLabel}>Non-Productive Hours</span>
          <strong className={styles.metricValue}>
            {formatDurationFromMinutes(categoryTotals.nonProductiveMinutes)}
          </strong>
        </div>

        <div className={`${styles.metricBox} ${styles.metricUntracked}`}>
          <span className={styles.metricLabel}>Untracked 24h Time</span>
          <strong className={styles.metricValue}>
            {formatDurationFromMinutes(categoryTotals.untrackedMinutes)}
          </strong>
        </div>
      </div>

      <div className={styles.optimizationContainer}>
        <h3 className={styles.subHeading}>Time Optimization Opportunities</h3>

        <div className={styles.alertGroup}>
          <h4 className={styles.alertGroupTitle}>
            Non-Productive Tasks Exceeding 1h 30m
          </h4>
          {longNonProductiveTasks.length === 0 ? (
            <p className={styles.positiveFeedbackText}>
              No non-productive tasks exceed 1h 30m in this scenario.
            </p>
          ) : (
            <ul className={styles.optimizationAlertList}>
              {longNonProductiveTasks.map((task) => {
                const duration = task.endMinutes - task.startMinutes;
                return (
                  <li key={task.id} className={styles.warningAlertItem}>
                    <strong>{task.taskName}</strong> takes{' '}
                    {formatDurationFromMinutes(duration)} (
                    {convertMinutesToTimeString(task.startMinutes)} –{' '}
                    {convertMinutesToTimeString(task.endMinutes)}). Consider
                    reducing or splitting this block.
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className={styles.alertGroup}>
          <h4 className={styles.alertGroupTitle}>
            Untracked Gaps in 24-Hour Cycle
          </h4>
          {untrackedGaps.length === 0 ? (
            <p className={styles.positiveFeedbackText}>
              All 24 hours are fully accounted for!
            </p>
          ) : (
            <ul className={styles.optimizationAlertList}>
              {untrackedGaps.map((gap) => (
                <li key={gap.id} className={styles.gapAlertItem}>
                  Untracked window from{' '}
                  <strong>{convertMinutesToTimeString(gap.startMinutes)}</strong>{' '}
                  to{' '}
                  <strong>{convertMinutesToTimeString(gap.endMinutes)}</strong> (
                  {formatDurationFromMinutes(gap.durationMinutes)} available to
                  plan).
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {allScenarios.length > 1 && (
        <div className={styles.scenarioSummaryComparison}>
          <h3 className={styles.subHeading}>Multi-Scenario Hours Comparison</h3>
          <table className={styles.comparisonTable}>
            <thead>
              <tr>
                <th>Scenario</th>
                <th>Productive</th>
                <th>Neutral</th>
                <th>Non-Productive</th>
                <th>Untracked</th>
              </tr>
            </thead>
            <tbody>
              {allScenarios.map((scenario) => {
                const totals = analyzeScenarioProductivity(
                  scenario.tasks
                ).categoryTotals;
                return (
                  <tr key={scenario.id}>
                    <td>{scenario.name}</td>
                    <td>{formatDurationFromMinutes(totals.productiveMinutes)}</td>
                    <td>{formatDurationFromMinutes(totals.neutralMinutes)}</td>
                    <td>
                      {formatDurationFromMinutes(totals.nonProductiveMinutes)}
                    </td>
                    <td>{formatDurationFromMinutes(totals.untrackedMinutes)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default ProductivityInsightsPanel;