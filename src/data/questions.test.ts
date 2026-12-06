/// <reference types="node" />
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sections, sanitiseSavedAnswers, restoreVersionedAnswers, QUESTION_SET_VERSION } from './questions';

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

const completedAnswers = Object.fromEntries(
  Array.from({ length: 25 }, (_, index) => [`q${index + 1}`, index % 5]),
);
const retainedAnswers = Object.fromEntries(
  Object.entries(completedAnswers).filter(([id]) => !['q8', 'q10', 'q13', 'q15', 'q19'].includes(id)),
);

test('unversioned progress clears only questions 8, 10, 13, 15 and 19', () => {
  const answers = restoreVersionedAnswers(completedAnswers, undefined);
  assert.deepEqual(answers, retainedAnswers);
  assert.equal(Object.keys(answers).length, 20);
  assert.deepEqual(
    sections.filter(section => section.questions.every(question => answers[question.id] !== undefined)).map(section => section.id),
    [1, 5],
  );
  assert.equal(Object.keys(completedAnswers).length, 25);
});

test('a different question-set version clears only the five revised answers', () => {
  assert.deepEqual(restoreVersionedAnswers(completedAnswers, '1.1'), retainedAnswers);
  assert.deepEqual(restoreVersionedAnswers(completedAnswers, '2.0'), retainedAnswers);
});

test('question set 1.2 preserves all valid answers after migration and re-answering', () => {
  assert.equal(QUESTION_SET_VERSION, '1.2');
  assert.deepEqual(restoreVersionedAnswers(completedAnswers, '1.2'), completedAnswers);
});