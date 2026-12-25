import { Creature } from "../creatures/creature";
import { Hunter } from "../creatures/hunter";
import { Boid } from "../creatures/boid";
import { Vector } from "../geometry/vector";
import { config } from "./config";
import PlayerFish from "../creatures/playerFish";

const minBucketSize = 100;

// Buckets divide the screen evenly, so that wrapping around an edge
// never lands on a bucket smaller than minBucketSize
function bucketCount(screenSize: number): number {
  return Math.max(1, Math.floor(screenSize / minBucketSize));
}

function bucketIndex(
  position: number,
  screenSize: number,
  count: number
): number {
  return Math.min(Math.floor((position / screenSize) * count), count - 1);
}

// The buckets within reach of a center bucket, each listed once
function bucketsInReach(
  center: number,
  reach: number,
  count: number
): number[] {
  const length = Math.min(2 * reach + 1, count);
  return Array.from(
    { length },
    (_, i) => (((center - reach + i) % count) + count) % count
  );
}

export class CreatureStorage {
  private nextId: number;
  private creatures: Map<number, Creature>;
  private bucketMap: Creature[][][];
  private bucketColumns: number;
  private bucketRows: number;

  constructor() {
    this.nextId = 0;
    this.creatures = new Map<number, Creature>();
    this.bucketMap = [];
    this.bucketColumns = 1;
    this.bucketRows = 1;
    this.update();
  }

  public update(): void {
    this.resetBucketMap();
    this.creatures.forEach((creature) => {
      const column = this.columnOf(creature.position);
      const row = this.rowOf(creature.position);
      this.bucketMap[column][row].push(creature);
    });
  }

  public addHunter(position?: Vector): Hunter {
    const newHunter = new Hunter(this.nextId, this, position);
    this.creatures.set(this.nextId, newHunter);
    this.nextId++;
    return newHunter;
  }

  public addBoid(position?: Vector): Boid {
    const newBoid = new Boid(this.nextId, this, position);
    this.creatures.set(this.nextId, newBoid);
    this.nextId++;
    return newBoid;
  }

  public addPlayerFish(): PlayerFish {
    const newPlayer = new PlayerFish();
    this.creatures.set(this.nextId, newPlayer);
    this.nextId++;
    return newPlayer;
  }

  public getAllHunters(): Hunter[] {
    return [...this.creatures.values()].filter((creature) => {
      return creature instanceof Hunter;
    }) as Hunter[];
  }

  public getAllBoids(): Boid[] {
    return [...this.creatures.values()].filter((creature) => {
      return creature instanceof Boid;
    }) as Boid[];
  }

  public getAllCreatures(): Creature[] {
    return [...this.creatures.values()];
  }

  public getHuntersInArea(center: Vector, radius: number): Hunter[] {
    return this.getCreaturesInArea(center, radius).filter((creature) => {
      return (
        creature instanceof Hunter &&
        creature.position.distance(center) < radius
      );
    }) as Hunter[];
  }

  public getBoidsInArea(center: Vector, radius: number): Boid[] {
    return this.getCreaturesInArea(center, radius).filter((creature) => {
      return (
        creature instanceof Boid && creature.position.distance(center) < radius
      );
    }) as Boid[];
  }

  public getBoidsOrPlayersInArea(center: Vector, radius: number): Creature[] {
    return this.getCreaturesInArea(center, radius).filter((creature) => {
      return (
        (creature instanceof Boid || creature instanceof PlayerFish) &&
        creature.position.distance(center) < radius
      );
    });
  }

  public getCreaturesInArea(center: Vector, radius: number): Creature[] {
    const reach = Math.ceil(radius / minBucketSize);
    const columns = bucketsInReach(
      this.columnOf(center),
      reach,
      this.bucketColumns
    );
    const rows = bucketsInReach(this.rowOf(center), reach, this.bucketRows);
    let creatures: Creature[] = [];
    columns.forEach((column) => {
      rows.forEach((row) => {
        creatures = creatures.concat(this.bucketMap[column][row]);
      });
    });
    return creatures;
  }

  public getHunterCount(): number {
    return this.getAllHunters().length;
  }

  public getBoidCount(): number {
    return this.getAllBoids().length;
  }

  public remove(creatureId: number): void {
    this.creatures.delete(creatureId);
  }

  private columnOf(position: Vector): number {
    return bucketIndex(position.x, config.screen.maxX, this.bucketColumns);
  }

  private rowOf(position: Vector): number {
    return bucketIndex(position.y, config.screen.maxY, this.bucketRows);
  }

  private resetBucketMap(): void {
    this.bucketMap = [];
    this.bucketColumns = bucketCount(config.screen.maxX);
    this.bucketRows = bucketCount(config.screen.maxY);
    for (let i = 0; i < this.bucketColumns; i++) {
      const bucketRow: Creature[][] = [];
      for (let j = 0; j < this.bucketRows; j++) {
        bucketRow.push([]);
      }
      this.bucketMap.push(bucketRow);
    }
  }
}
