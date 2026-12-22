import { expect, test, vi } from 'vitest';
import { Ray, Vector3 } from 'three';
import { FLOORS } from '../src/config';
import { translations } from '../src/i18n';
import { MODES } from '../src/three/modes';

const floor = FLOORS[0];

test.each(Object.entries(MODES))('%s has everything a mode needs', (id, mode) => {
  expect(mode.id).toBe(id);
  expect(mode.Controls).toBeTypeOf('function');
  expect(mode.pickPoint).toBeTypeOf('function');
  expect(mode.goTo).toBeTypeOf('function');
  expect(translations.en[mode.hint]).toBeTruthy();
});

test('walk mode only accepts clicks on the floor', () => {
  const onFloor = new Vector3(1, floor.floorY, 2);
  const onWall = new Vector3(1, floor.floorY + 1.5, 2);
  expect(MODES.walk.pickPoint({ point: onFloor }, floor)).toBe(onFloor);
  expect(MODES.walk.pickPoint({ point: onWall }, floor)).toBeNull();
});

test('overview mode ignores clicks that miss the floor', () => {
  const lookingUp = new Ray(new Vector3(0, 10, 0), new Vector3(0, 1, 0));
  expect(MODES.overview.pickPoint({ ray: lookingUp }, floor)).toBeNull();
});

test('jumping in from the overview continues in walk mode', () => {
  const setMode = vi.fn();
  MODES.overview.goTo(new Vector3(1, floor.floorY, 2), setMode);
  expect(setMode).toHaveBeenCalledWith('walk');
});
