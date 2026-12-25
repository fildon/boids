import { SimulationManager } from './stateManagement/simulationManager';
import { setUpRuleControls } from './ui/ruleControls';

document.addEventListener('DOMContentLoaded', () => {
  setUpRuleControls();
  new SimulationManager().runSimulation();
}, false);
