import {
  MINUTES_IN_FULL_DAY,
  TIMELINE_HOUR_MARKERS,
} from '../../constants/dayTrackerConstants';
import { buildDaySegmentsWithGaps } from '../../utils/productivityAnalyzer';
import {
  convertMinutesToTimeString,
  formatDurationFromMinutes,
} from '../../utils/timeUtils';
import styles from '../../styles/DayTracker.module.css';
import type { Scenario } from '../../types';

interface DayTimelineComparisonPanelProps {
  scenarios: Scenario[];
  activeScenarioId: string;
}

const DayTimelineComparisonPanel = ({
  scenarios,
  activeScenarioId,
}: DayTimelineComparisonPanelProps) => {
  return (
    <section className={styles.bottomTimelineCard}>
      <div className={styles.timelineHeaderRow}>
        <h2 className={styles.panelHeading}>
          24-Hour Horizontal Day Graph (Top-to-Bottom Scenario Comparison)
        </h2>
        <span className={styles.timelineLegendNote}>
          Hover over any time block to inspect task details & duration
        </span>
      </div>

      <div className={styles.hourAxisRow}>
        <div className={styles.scenarioRowLabelPlaceholder} />
        <div className={styles.hourAxisTrack}>
          {TIMELINE_HOUR_MARKERS.map((hour) => (
            <span key={hour} className={styles.hourMarkerText}>
              {String(hour).padStart(2, '0')}:00
            </span>
          ))}
        </div>
      </div>

      <div className={styles.scenariosStackContainer}>
        {scenarios.map((scenario) => {
          const segments = buildDaySegmentsWithGaps(scenario.tasks);
          const isCurrentScenario = scenario.id === activeScenarioId;
          const rowWrapperClass = isCurrentScenario
            ? styles.timelineScenarioRowActive
            : styles.timelineScenarioRow;

          return (
            <div key={scenario.id} className={rowWrapperClass}>
              <div className={styles.scenarioRowHeader}>
                <strong className={styles.scenarioRowName}>
                  {scenario.name}
                </strong>
                <span className={styles.scenarioTaskCount}>
                  {scenario.tasks.length} tasks
                </span>
              </div>

              <div className={styles.timelineBarWrapper}>
                <svg
                  viewBox={`0 0 ${MINUTES_IN_FULL_DAY} 44`}
                  preserveAspectRatio="none"
                  className={styles.timelineSvgBar}
                >
                  {segments.map((segment) => {
                    const startText = convertMinutesToTimeString(
                      segment.startMinutes
                    );
                    const endText = convertMinutesToTimeString(
                      segment.endMinutes
                    );
                    const durationText = formatDurationFromMinutes(
                      segment.durationMinutes
                    );
                    const tooltipLabel = segment.isGap
                      ? `Untracked Gap: ${startText} - ${endText} (${durationText})`
                      : `${segment.taskName} (${segment.category}): ${startText} - ${endText} (${durationText})`;

                    return (
                      <g key={segment.id}>
                        <rect
                          x={segment.startMinutes}
                          y="0"
                          width={segment.durationMinutes}
                          height="44"
                          className={styles[segment.colorClass]}
                        >
                          <title>{tooltipLabel}</title>
                        </rect>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default DayTimelineComparisonPanel;