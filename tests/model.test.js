import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseExercises, formatPack} from '../site/model.js';

test('reports original line number and accepts a blank hint', () => {
  assert.throws(() => parseExercises('Question | Hint | Answer\n\nBad row'), /Line 3/);
  assert.deepEqual(parseExercises('Why? || Because.'), [{question:'Why?',hint:'',answer:'Because.'}]);
});

test('reports the original line number for CRLF input with blank lines', () => {
  const input = ['Two plus two? | Add. | Four.', '', '  ', 'Bad row'].join('\r\n');
  assert.throws(() => parseExercises(input), {message: /^Line 4:/});
});

test('student copy never includes an answer field', () => {
  const items = parseExercises('Find x. | Try subtraction. | x equals seven.');
  const student = formatPack('Algebra', items, false, false);
  assert.match(student, /Hint: Try subtraction/);
  assert.doesNotMatch(student, /seven|Built with/);
  assert.match(formatPack('Algebra', items, true, true), /Answer: x equals seven/);
});
