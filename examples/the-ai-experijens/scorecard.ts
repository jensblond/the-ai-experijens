import Phaser from "phaser";
import { bake } from "./bake";
import { bestLine, keepBest } from "./best";
import { passed, percent, rank, type Score } from "./duel";
import { AMBER, BRICK, HEIGHT, NIGHT, RED, SAND, TEAL, WIDTH } from "./place";
import { crisp } from "./text";

const LINE_HEIGHT = 14;
// TODO(Jens): the certificate's wording, at most 38 letters a line.
const CERTIFICATE = ["CERTIFICATE", "The go-to guy leaves the building as"];
/** One confetti piece per palette colour, 3x2 pixels. */
const CONFETTI: Record<string, string> = { a: AMBER, t: TEAL[0], s: SAND, b: BRICK };

/** His score over the whole game: live in the top-right corner from his first pick, and on the certificate at the end. */
export class Scorecard {
  readonly rate: Phaser.GameObjects.Text;
  /** The certificate's lines tests read, `null` until the game is won: his rank, this browser's best, and PASSED or NOT PASSED. */
  title: Phaser.GameObjects.Text | null = null;
  best: Phaser.GameObjects.Text | null = null;
  verdict: Phaser.GameObjects.Text | null = null;
  /** Falls behind a passed certificate for a few seconds; `null` on one that did not pass. */
  confetti: Phaser.GameObjects.Particles.ParticleEmitter | null = null;
  private readonly scene: Phaser.Scene;
  private readonly style: Phaser.Types.GameObjects.Text.TextStyle;

  constructor(scene: Phaser.Scene, style: Phaser.Types.GameObjects.Text.TextStyle) {
    this.scene = scene;
    this.style = style;
    const pieces = Object.keys(CONFETTI).map((key) => [key.repeat(3), key.repeat(3)]);
    bake(scene, "confetti", pieces, CONFETTI);
    this.rate = crisp(
      scene.add
        .text(WIDTH - 4, 4, "", style)
        .setOrigin(1, 0)
        .setStroke(NIGHT, 4)
        .setScrollFactor(0)
        .setVisible(false),
    );
  }

  /** After a pick: the corner shows the share of right picks so far. */
  count(score: Score) {
    this.rate.setText(`Score ${percent(score)}%`).setVisible(true);
  }

  /** The end of the game: the dimmed screen with the certificate, his rank by the score, passed above the mark. */
  certify(score: Score) {
    this.rate.setVisible(false);
    const { scene } = this;
    scene.add.rectangle(0, 0, WIDTH, HEIGHT, 0x0b1118, 0.85).setOrigin(0).setScrollFactor(0);
    const ok = passed(score);
    if (ok) this.celebrate();
    const scored = percent(score) ?? 0;
    const best = keepBest(scored);
    const lines: [string, string][] = [
      [CERTIFICATE[0], AMBER],
      [CERTIFICATE[1], SAND],
      [rank(scored).toUpperCase(), AMBER],
      [`Score ${scored}%`, SAND],
      [bestLine(best), SAND],
      ["More than 80% passes.", SAND],
      [ok ? "PASSED" : "NOT PASSED", ok ? TEAL[0] : RED],
      ["Space: back to the title", SAND],
    ];
    scene.add
      .rectangle(WIDTH / 2, HEIGHT / 2, WIDTH - 16, lines.length * LINE_HEIGHT + 16, 0x1f2a44)
      .setStrokeStyle(2, Phaser.Display.Color.HexStringToColor(AMBER).color)
      .setScrollFactor(0);
    const top = HEIGHT / 2 - (lines.length * LINE_HEIGHT) / 2 + 3;
    const texts = lines.map(([text, color], line) =>
      crisp(
        scene.add
          .text(WIDTH / 2, top + line * LINE_HEIGHT, text, { ...this.style, color })
          .setOrigin(0.5, 0)
          .setScrollFactor(0),
      ),
    );
    [, , this.title, , this.best, , this.verdict] = texts;
  }

  /** Confetti from the top edge, over the dimmed screen and under the card added after it. */
  private celebrate() {
    this.confetti = this.scene.add
      .particles(0, 0, "confetti", {
        frame: Object.keys(CONFETTI).map((_, frame) => frame),
        x: { min: 0, max: WIDTH },
        y: -4,
        speedY: { min: 45, max: 80 },
        speedX: { min: -20, max: 20 },
        rotate: { min: 0, max: 360 },
        // The slowest piece reaches the floor, 180 px down, just before it dies.
        lifespan: 4000,
        quantity: 2,
        frequency: 40,
        duration: 4000,
      })
      .setScrollFactor(0);
  }
}
