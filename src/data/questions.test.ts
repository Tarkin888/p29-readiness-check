/// <reference types="node" />
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sections, sanitiseSavedAnswers } from './questions';

test('the assessment has five domains of five questions', () => {
  assert.equal(sections.length, 5);
  for (const section of sections) assert.equal(section.questions.length, 5);
});

test('question identifiers remain numbered 1 to 25 across sections', () => {
  assert.deepEqual(sections.flatMap(section => section.questions.map(question => question.id)),
    Array.from({ length: 25 }, (_, index) => `q${index + 1}`));
});

test('each question has five options scored 0 to 4 in order', () => {
  for (const question of sections.flatMap(section => section.questions)) {
    assert.deepEqual(question.options.map(option => option.value), [0, 1, 2, 3, 4]);
  }
});

test('all highest selections still total 100 points', () => {
  const total = sections.flatMap(section => section.questions)
    .reduce((sum, question) => sum + Math.max(...question.options.map(option => option.value)), 0);
  assert.equal(total, 100);
});

test('saved answers with an option that no longer exists are cleared', () => {
  assert.deepEqual(sanitiseSavedAnswers({ q1: 5, q2: -1, q3: 1.5, q4: '3', q5: null, q26: 2 }), {});
});

test('valid saved option identifiers, including zero, are retained', () => {
  assert.deepEqual(sanitiseSavedAnswers({ q1: 0, q2: 1, q3: 2, q4: 3, q5: 4 }),
    { q1: 0, q2: 1, q3: 2, q4: 3, q5: 4 });
});