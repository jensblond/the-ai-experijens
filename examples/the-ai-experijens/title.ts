import Phaser from "phaser";
import { bestLine, keptBest } from "./best";
import { onKey } from "./keys";
import { AMBER, SAND, TEAL, WIDTH } from "./place";
import { change, OPTIONS, settings, type Setting } from "./settings";
import { sfx, toggleMute } from "./sound";
import { crisp, TEXT } from "./text";

// TODO(Jens): the line under the name and the controls, at most 38 letters each.
const TAGLINE = "His last day. Their last AI myths.";
const CONTROLS = [
  "Left/Right  walk",
  "Space       talk, next line",
  "Up/Down     choose, ride the lift",
  "Return      lock in a comeback",
  "M           sound on or off",
];
const LINE_HEIGHT = 12;
const SETTINGS = Object.keys(OPTIONS) as Setting[];

/** The first screen: the name, the controls and this browser's best; Space starts the office. */
export class Title extends Phaser.Scene {
  /** The lines tests read: the name, and the best, hidden while none is kept. */
  name!: Phaser.GameObjects.Text;
  best!: Phaser.GameObjects.Text;
  /** One line per setting, `>` before the chosen one; up and down choose, left and right change it. */
  options: Phaser.GameObjects.Text[] = [];
  private chosen = 0;

  constructor() {
    super("title");
  }

  create() {
    const line = (y: number, text: string, color = SAND) =>
      crisp(this.add.text(WIDTH / 2, y, text, { ...TEXT, color }).setOrigin(0.5, 0));
    this.name = line(20, "THE AI EXPERIJENS", AMBER);
    line(36, TAGLINE);
    // The font is monospaced: padding every line to the longest keeps the columns lined up.
    const width = Math.max(...CONTROLS.map((each) => each.length));
    CONTROLS.forEach((each, row) => line(62 + row * LINE_HEIGHT, each.padEnd(width)));
    this.options = SETTINGS.map((_, row) => line(126 + row * LINE_HEIGHT, ""));
    this.show();
    const best = keptBest();
    this.best = line(152, bestLine(best), TEAL[0]).setVisible(best > 0);
    const go = line(166, "Press Space", AMBER);
    this.tweens.add({ targets: go, alpha: 0, duration: 600, yoyo: true, repeat: -1, hold: 400 });
    onKey(this, "keydown-SPACE", () => this.scene.start("office"));
    onKey(this, "keydown-M", toggleMute);
    onKey(this, "keydown-UP", () => this.choose(-1));
    onKey(this, "keydown-DOWN", () => this.choose(1));
    onKey(this, "keydown-LEFT", () => this.change(-1));
    onKey(this, "keydown-RIGHT", () => this.change(1));
  }

  private choose(step: number) {
    this.chosen = Phaser.Math.Clamp(this.chosen + step, 0, SETTINGS.length - 1);
    sfx.click();
    this.show();
  }

  private change(step: number) {
    change(SETTINGS[this.chosen], step);
    sfx.click();
    this.show();
  }

  /** Writes each setting's line, the chosen one marked and amber. */
  private show() {
    SETTINGS.forEach((key, row) => {
      const mark = row === this.chosen ? ">" : " ";
      const { label, names } = OPTIONS[key];
      this.options[row]
        .setText(`${mark} ${label.padEnd(11)}< ${names[settings[key]].padEnd(6)} >`)
        .setColor(row === this.chosen ? AMBER : SAND);
    });
  }
}
