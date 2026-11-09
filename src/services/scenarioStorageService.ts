import type { Scenario } from '../types';

const INITIAL_SCENARIOS: Scenario[] = [
  {
    id: 'scenario-1',
    name: 'Scenario 1',
    tasks: [],
  },
];

export const loadInitialScenarios = (): Scenario[] => {
  return INITIAL_SCENARIOS;
};

export const saveScenariosToStorage = (
  scenarios: Scenario[]
): Scenario[] => {
  return scenarios;
};