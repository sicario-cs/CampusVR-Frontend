import { expect, test } from 'vitest';
import { translations } from '../src/i18n';

test('English and Arabic have the same texts', () => {
  expect(Object.keys(translations.ar).sort()).toEqual(Object.keys(translations.en).sort());
  expect(Object.keys(translations.ar.categories).sort()).toEqual(Object.keys(translations.en.categories).sort());
});
