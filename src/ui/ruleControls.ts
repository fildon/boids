import { config } from "../stateManagement/config";

const { boid } = config;

const rules = [
  {
    key: "1",
    buttonId: "separation",
    isOn: () => boid.repulsionRadius > 0,
    setRadius: (on: boolean) =>
      (boid.repulsionRadius = on ? boid.repulsionRadiusDefault : 0),
  },
  {
    key: "2",
    buttonId: "alignment",
    isOn: () => boid.alignmentRadius > 0,
    setRadius: (on: boolean) =>
      (boid.alignmentRadius = on ? boid.alignmentRadiusDefault : 0),
  },
  {
    key: "3",
    buttonId: "cohesion",
    isOn: () => boid.attractionRadius > 0,
    setRadius: (on: boolean) =>
      (boid.attractionRadius = on ? boid.attractionRadiusDefault : 0),
  },
];

// Each rule can be switched on and off with its button or its number key
export function setUpRuleControls(): void {
  rules.forEach(({ key, buttonId, isOn, setRadius }) => {
    const button = document.getElementById(buttonId);
    const toggle = () => {
      setRadius(!isOn());
      button.setAttribute("aria-pressed", String(isOn()));
    };
    button.addEventListener("click", toggle);
    window.addEventListener("keyup", (event) => {
      if (event.key === key) {
        toggle();
      }
    });
  });
}
