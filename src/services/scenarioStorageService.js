const INITIAL_SCENARIOS = [
  {
    id: 'scenario-1',
    name: 'Scenario 1',
    tasks: [],
  },
];

// Abstraction layer ready to swap in REST API or IndexedDB persistence later
export const loadInitialScenarios = () => {
  return INITIAL_SCENARIOS;
};

export const saveScenariosToStorage = (scenarios) => {
  return scenarios;
};