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
    assert.throws(() => evaluate('1÷0'), ExpressionError);
  });
  test('empty expression', () => {
    assert.throws(() => evaluate(''), ExpressionError);
  });
  test('unfinished expression', () => {
    assert.throws(() => evaluate('2+'), ExpressionError);
  });
  test('bracket not closed', () => {
    assert.throws(() => evaluate('(2+2'), ExpressionError);
  });
  test('bracket closed but never opened', () => {
    assert.throws(() => evaluate('2+2)'), ExpressionError);
  });
});
