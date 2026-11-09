import { useState } from 'react';
import { MAX_SCENARIOS_ALLOWED } from './constants/dayTrackerConstants';
import {
  loadInitialScenarios,
  saveScenariosToStorage,
} from './services/scenarioStorageService';
import ScenarioManagerBar from './components/scenarios/ScenarioManagerBar';
import TaskInputPanel from './components/leftPanel/TaskInputPanel';
import ProductivityInsightsPanel from './components/rightPanel/ProductivityInsightsPanel';
import DayTimelineComparisonPanel from './components/bottomPanel/DayTimelineComparisonPanel';
import styles from './styles/DayTracker.module.css';

const App = () => {
  const [scenarios, setScenarios] = useState(() => loadInitialScenarios());
  const [activeScenarioId, setActiveScenarioId] = useState(
    () => loadInitialScenarios()[0].id
  );

  const activeScenario =
    scenarios.find((scenario) => scenario.id === activeScenarioId) ||
    scenarios[0];

  const updateScenariosState = (updatedScenarios) => {
    setScenarios(updatedScenarios);
    saveScenariosToStorage(updatedScenarios);
  };

  const handleAddScenario = () => {
    if (scenarios.length >= MAX_SCENARIOS_ALLOWED) {
      return;
    }
    let nextNumber = 1;
    while (scenarios.some((scenario) => scenario.name === `Scenario ${nextNumber}`)) {
    nextNumber += 1;
  }
    const newScenario = {
      id: `scenario-${Date.now()}`,
      name: `Scenario ${nextNumber}`,
      tasks: [],
    };
    const updatedScenarios = [...scenarios, newScenario];
    updateScenariosState(updatedScenarios);
    setActiveScenarioId(newScenario.id);
  };

  const handleAddTaskToActiveScenario = (newTask) => {
    const updatedScenarios = scenarios.map((scenario) => {
      if (scenario.id !== activeScenario.id) {
        return scenario;
      }
      return {
        ...scenario,
        tasks: [...scenario.tasks, newTask],
      };
    });
    updateScenariosState(updatedScenarios);
  };

  const handleDeleteTaskFromActiveScenario = (taskId) => {
    const updatedScenarios = scenarios.map((scenario) => {
      if (scenario.id !== activeScenario.id) {
        return scenario;
      }
      return {
        ...scenario,
        tasks: scenario.tasks.filter((task) => task.id !== taskId),
      };
    });
    updateScenariosState(updatedScenarios);
  };

  const handleRemoveScenario = (scenarioId) => {
  if (scenarios.length <= 1) return;

  const removedIndex = scenarios.findIndex(
    (scenario) => scenario.id === scenarioId
  );
  const remainingScenarios = scenarios.filter(
    (scenario) => scenario.id !== scenarioId
  );

  updateScenariosState(remainingScenarios);

  if (activeScenarioId === scenarioId) {
    const nextIndex = Math.min(removedIndex, remainingScenarios.length - 1);
    setActiveScenarioId(remainingScenarios[nextIndex].id);
  }
};

  return (
    <div className={styles.appWorkspace}>
      <ScenarioManagerBar
        scenarios={scenarios}
        activeScenarioId={activeScenario.id}
        onSelectScenario={setActiveScenarioId}
        onAddScenario={handleAddScenario}
        onRemoveScenario={handleRemoveScenario}
      />

      <main className={styles.mainPanelsGrid}>
        <TaskInputPanel
          activeScenario={activeScenario}
          onAddTask={handleAddTaskToActiveScenario}
          onDeleteTask={handleDeleteTaskFromActiveScenario}
        />

        <ProductivityInsightsPanel
          activeScenario={activeScenario}
          allScenarios={scenarios}
        />
      </main>

      <DayTimelineComparisonPanel
        scenarios={scenarios}
        activeScenarioId={activeScenario.id}
      />
    </div>
  );
};

export default App;