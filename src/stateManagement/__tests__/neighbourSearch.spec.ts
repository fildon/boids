import { Vector } from "../../geometry/vector";
import { config } from "../config";
import { CreatureStorage } from "../creatureStorage";

const { maxX, maxY } = config.screen;

afterEach(() => {
  config.screen.maxX = maxX;
  config.screen.maxY = maxY;
});

// Both sides of every multiple of 100, plus some ordinary window sizes
const sizes = [
  60, 99, 100, 101, 199, 200, 210, 299, 301, 390, 400, 401, 499, 500, 501, 510,
  599, 600, 601, 789, 844, 1010, 1210, 1440,
];

const ids = (creatures: { id?: number }[]) =>
  creatures.map(({ id }) => id).sort((a, b) => a - b);

describe("finding neighbours", () => {
  it.each(sizes)("matches checking every boid, at size %i", (size) => {
    [
      [size, 750],
      [750, size],
      [size, size],
    ].forEach(([width, height]) => {
      config.screen.maxX = width;
      config.screen.maxY = height;
      const storage = new CreatureStorage();
      for (let i = 0; i < 100; i++) {
        storage.addBoid();
      }
      storage.update();
      const boids = storage.getAllBoids();

      [30, 40, 200].forEach((radius) => {
        boids.forEach(({ position }) => {
          const expected = boids.filter(
            (other) => other.position.distance(position) < radius
          );
          expect(ids(storage.getBoidsInArea(position, radius))).toEqual(
            ids(expected)
          );
        });
      });
    });
  });

  it("sees across the edge of the screen", () => {
    config.screen.maxX = 1210;
    config.screen.maxY = 750;
    const storage = new CreatureStorage();
    const acrossTheEdge = storage.addBoid(new Vector(1050, 300));
    storage.update();

    expect(storage.getBoidsInArea(new Vector(5, 300), 200)).toEqual([
      acrossTheEdge,
    ]);
  });
});
