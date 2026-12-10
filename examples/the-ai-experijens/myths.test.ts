import { expect, test } from "vitest";
import { FLOORS } from "./myths";

const LINE = 38;
const colleagues = FLOORS.flatMap((floor) => floor.colleagues);
const everyMyth = FLOORS.flatMap((floor) => [...floor.colleagues, floor.boss]).flatMap(
  (person) => person.myths,
);

test("three floors of three colleagues, four myths each", () => {
  expect(FLOORS).toHaveLength(3);
  for (const floor of FLOORS) expect(floor.colleagues).toHaveLength(3);
  for (const colleague of colleagues) expect(colleague.myths).toHaveLength(4);
});

test("every myth has four different comebacks, exactly one of them right", () => {
  for (const myth of everyMyth) {
    expect(new Set(myth.comebacks).size, myth.myth).toBe(4);
    expect(myth.comebacks[myth.right], myth.myth).toBeDefined();
  }
});

test("every boss asks four hype lines, each answered by a comeback their floor teaches", () => {
  for (const { colleagues, boss } of FLOORS) {
    const taught = colleagues.flatMap((colleague) =>
      colleague.myths.map((myth) => myth.comebacks[myth.right]),
    );
    expect(boss.myths).toHaveLength(4);
    for (const myth of boss.myths) {
      expect(taught, myth.myth).toContain(myth.comebacks[myth.right]);
    }
  }
});

test("48 different lines, none asked twice", () => {
  expect(new Set(everyMyth.map((myth) => myth.myth)).size).toBe(48);
});

test("no comeback in two places, except a taught one reused once as a boss line's right answer", () => {
  const places = new Map<string, number>();
  for (const comeback of everyMyth.flatMap((myth) => myth.comebacks))
    places.set(comeback, (places.get(comeback) ?? 0) + 1);
  const bossRight = FLOORS.flatMap(({ boss }) => boss.myths.map((myth) => myth.comebacks[myth.right]));
  for (const [comeback, count] of places) expect(count, comeback).toBe(bossRight.includes(comeback) ? 2 : 1);
});

test("every comeback fits one panel line, every myth two", () => {
  for (const myth of everyMyth) {
    expect(myth.myth.length, myth.myth).toBeLessThanOrEqual(2 * LINE);
    for (const comeback of myth.comebacks) expect(comeback.length, comeback).toBeLessThanOrEqual(LINE);
  }
});

test("every name is different", () => {
  const names = FLOORS.flatMap((floor) => [...floor.colleagues, floor.boss]).map((person) => person.name);
  expect(new Set(names).size).toBe(names.length);
});
