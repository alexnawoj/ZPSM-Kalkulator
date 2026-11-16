import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { evaluate, ExpressionError } from './evaluate.ts';

describe('operator precedence', () => {
  test('multiplication binds tighter than addition', () => {
    assert.equal(evaluate('2+2×2'), 6);
  });
  test('brackets should take effect in evaluation', () => {
    assert.equal(evaluate('(2+2)×2'), 8);
  });
  test('subtraction should take place before division', () => {
    assert.equal(evaluate('10−6÷2'), 7);
  });
  test('operations are evaluated from left to right', () => {
    assert.equal(evaluate('10−3−2'), 5);
  });
});

describe('operator validity', () => {
  test('multiplication', () => {
    assert.equal(evaluate('3×4'), 12);
  });
  test('division', () => {
    assert.equal(evaluate('6÷2'), 3);
  });
  test('percent', () => {
    assert.equal(evaluate('9%'), 0.09);
  });
  test('power', () => {
    assert.equal(evaluate('2^2'), 4);
  });
  test('pi', () => {
    assert.equal(evaluate('3π'), 9.42477796076938);
  });
  test('square', () => {
    assert.equal(evaluate('√6'), 2.449489742783178);
  });
  test('square negation', () => {
    assert.equal(evaluate('-√4'), 2);
  });
});

describe('floating point numbers', () => {
  test('comma is preserved after operation', () => {
    assert.equal(evaluate('1.5+1'), 2.5);
  });
  test('approximate floating point numbers evaluation', () => {
    assert.ok(Math.abs(evaluate('0.1+0.2') - 0.3) < 1e-9);
  });
});

describe('numbers with a sign', () => {
  test('minus takes effect on operations', () => {
    assert.equal(evaluate('−5+3'), -2);
  });
});

describe('what has to fail', () => {
  test('division by zero is an error, not Infinity', () => {
    assert.deepStrictEqual(evaluate('1÷0'), { error: 'Division by zero' });
  });
  test('empty expression', () => {
    assert.deepStrictEqual(evaluate(''), { error: 'Empty expression' });
  });
  test('unfinished expression', () => {
    assert.deepStrictEqual(evaluate('2+'), { error: 'Invalid syntax' });
  });
  test('bracket not closed', () => {
    assert.deepStrictEqual(evaluate('(1÷0'), { error: 'Unbalanced brackets: missing \")\"' });
  });
  test('bracket closed but never opened', () => {
    assert.deepStrictEqual(evaluate('1÷0)'), { error: 'Unbalanced brackets: missing \"(\"' });
  });
  test('can\'t square negative number', () => {
    assert.deepStrictEqual(evaluate('√-2'), { error: 'Cannot square negative' });
  });
  test('square with no number', () => {
    assert.deepStrictEqual(evaluate('6-√'), { error: 'Invalid syntax' });
  });
  test('1/x with no number', () => {
    assert.deepStrictEqual(evaluate('1/'), { error: 'Invalid syntax' });
  });
  test('single dot', () => {
    assert.deepStrictEqual(evaluate('.'), { error: 'Invalid syntax' });
  });
});
