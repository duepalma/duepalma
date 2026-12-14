import test from 'node:test';
import assert from 'node:assert/strict';
import {palmaDate} from './palma-date.mjs';
test('2026-12-14T22:59:59Z in Palma',()=>assert.equal(palmaDate(new Date('2026-12-14T22:59:59Z')),'2026-12-14'));
test('2026-12-14T23:00:00Z in Palma',()=>assert.equal(palmaDate(new Date('2026-12-14T23:00:00Z')),'2026-12-15'));
test('2026-07-14T21:59:59Z in Palma',()=>assert.equal(palmaDate(new Date('2026-07-14T21:59:59Z')),'2026-07-14'));
test('2026-07-14T22:00:00Z in Palma',()=>assert.equal(palmaDate(new Date('2026-07-14T22:00:00Z')),'2026-07-15'));
