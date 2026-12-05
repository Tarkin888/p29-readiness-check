/// <reference types="node" />
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getMaturityLevel, getPriorityGaps, getPriorityAction } from './scoring';

test('the five maturity thresholds remain unchanged', () => {
  for (const [score, level] of [[0, 'Initial'], [20, 'Initial'], [21, 'Developing'], [40, 'Developing'], [41, 'Defined'], [60, 'Defined'], [61, 'Managed'], [80, 'Managed'], [81, 'Optimised'], [100, 'Optimised']] as const) {
    assert.equal(getMaturityLevel(score).name, level);
  }
});

test('priorities include scores at 80 percent and exclude scores above 80', () => {
  const scores = [80, 85, 100].map((percentage, i) => ({ name: String(i), score: percentage / 5, percentage }));
  assert.deepEqual(getPriorityGaps(scores).map(s => s.percentage), [80]);
});

test('priorities are lowest first with at most three entries', () => {
  const scores = [75, 20, 60, 40, 50].map((percentage, i) => ({ name: String(i), score: percentage / 5, percentage }));
  assert.deepEqual(getPriorityGaps(scores).map(s => s.percentage), [20, 40, 50]);
});

test('ties retain domain order and selecting priorities never mutates the input', () => {
  const scores = [80, 50, 50, 50, 40].map((percentage, i) => ({ name: String(i + 1), score: percentage / 5, percentage }));
  const original = scores.map(s => ({ ...s }));
  assert.deepEqual(getPriorityGaps(scores).map(s => s.name), ['5', '2', '3']);
  assert.deepEqual(scores, original);
});

test('there are no priorities when every domain is above 80 percent', () => {
  assert.deepEqual(getPriorityGaps([85, 90, 95, 100, 85].map((percentage, i) => ({ name: String(i), score: percentage / 5, percentage }))), []);
});

test('the action switches from build to strengthen at 50 percent', () => {
  assert.equal(getPriorityAction(49), 'build');
  assert.equal(getPriorityAction(50), 'strengthen');
  assert.equal(getPriorityAction(80), 'strengthen');
});