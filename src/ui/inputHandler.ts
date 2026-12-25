// Pressing the rule buttons should not also steer the fish
function isOnControls(event: Event): boolean {
  return (
    event.target instanceof Element && !!event.target.closest("#controls")
  );
}

export class InputHandler {
  private left = false;
  private right = false;
  private up = false;
  private down = false;

  constructor() {
    window.addEventListener("touchcancel", () => {
      this.left = false;
      this.right = false;
    });
    window.addEventListener("touchend", () => {
      this.left = false;
      this.right = false;
    });
    window.addEventListener("mouseup", () => {
      this.left = false;
      this.right = false;
    });
    window.addEventListener("keyup", (event) => {
      this.setArrow(event.key, false);
    });

    window.addEventListener("touchstart", (event) =>
      this.handleTouchSteering(event)
    );
    window.addEventListener("touchmove", (event) =>
      this.handleTouchSteering(event)
    );
    window.addEventListener("mousedown", (event) =>
      this.handleMouseSteering(event)
    );
    window.addEventListener("keydown", (event) => {
      this.setArrow(event.key, true);
    });
  }

  public getHeadingUpdate(): number {
    return 0.1 * (+this.right - +this.left);
  }

  public getSpeedUpdate(): number {
    return 0.5 * (+this.up - +this.down);
  }

  private handleTouchSteering(event: TouchEvent): void {
    if (isOnControls(event)) {
      return;
    }
    let allRight = true;
    let allLeft = true;
    for (let i = 0; i < event.touches.length; i++) {
      event.touches.item(i).clientX < window.innerWidth / 2
        ? (allRight = false)
        : (allLeft = false);
    }
    this.left = allLeft;
    this.right = allRight;
  }

  private handleMouseSteering(event: MouseEvent): void {
    if (isOnControls(event)) {
      return;
    }
    if (event.clientX < window.innerWidth / 2) {
      this.left = true;
      return;
    }
    this.right = true;
  }

  private setArrow(key: string, newState: boolean): void {
    const arrowMap = {
      ArrowLeft: () => (this.left = newState),
      ArrowRight: () => (this.right = newState),
      ArrowUp: () => (this.up = newState),
      ArrowDown: () => (this.down = newState),
    };
    arrowMap[key]?.();
  }
}
