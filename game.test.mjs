import assert from 'node:assert/strict';
import test from 'node:test';
import { questions, subjects } from './deck.mjs';
import { limit, nextTurn } from './game.mjs';

test('every catalog answer can be guessed within the question limit', () => {
  const names = new Set(subjects.map(subject => subject.name));
  assert.equal(names.size, subjects.length);
  for (const subject of subjects) {
    for (const key of subject.traits) assert.ok(questions[key], key);
    const history = [];
    const asked = new Set();
    while (history.length < limit) {
      const turn = nextTurn(history);
      if (turn.kind === 'won') break;
      assert.ok(['clue', 'guess'].includes(turn.kind), subject.name);
      const key = turn.key ?? turn.subject.id;
      assert.ok(!asked.has(key), 'Repeated question');
      asked.add(key);
      const yes = turn.kind === 'guess' ? turn.subject === subject : subject.traits.has(key);
      history.push({ turn, answer: yes ? 'yes' : 'no' });
    }
    const result = nextTurn(history);
    assert.equal(result.kind, 'won', subject.name);
    assert.equal(result.subject, subject);
  }
});

test('skips consume turns, the last turn is a guess, and undo restores the guess', () => {
  const history = [];
  while (history.length < limit - 1) {
    const turn = nextTurn(history);
    assert.equal(turn.kind, 'clue');
    history.push({ turn, answer: 'skip' });
  }
  const turn = nextTurn(history);
  assert.equal(turn.kind, 'guess');
  history.push({ turn, answer: 'no' });
  assert.equal(nextTurn(history).kind, 'lost');
  history.pop();
  assert.deepEqual(nextTurn(history), turn);
});

test('category games only consider their own deck and distinguish rejection from conflicting clues', () => {
  const animalCount = subjects.filter(subject => subject.group === 'animals').length;
  assert.equal(nextTurn([], 'animals').matches, animalCount);
  const rejected = subjects.filter(subject => subject.group === 'animals')
    .map(subject => ({ turn: { kind: 'guess', subject }, answer: 'no' }));
  assert.equal(nextTurn(rejected, 'animals').reason, 'rejected');
  const impossible = [{ turn: { kind: 'clue', key: 'animals' }, answer: 'no' }];
  assert.deepEqual(nextTurn(impossible, 'animals'), { kind: 'lost', matches: 0, reason: 'conflict' });
});
