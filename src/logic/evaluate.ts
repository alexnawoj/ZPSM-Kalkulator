export class ExpressionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ExpressionError';
  }
}

const PRECEDENCE: Record<string, number> = { '+': 1, '-': 1, '*': 2, '/': 2, 'u-': 3, '%': 3, '^': 3, 'π': 2, '√': 3 };
const RIGHT_ASSOCIATIVE = new Set(['^']);
const SINGLE_OPERATORS: RegExp = /[%π√]/
const DOUBLE_OPERATORS: RegExp = /[+\-*\/÷^]/

export function evaluate(input: string): number | { error: string } {
  try {

      if (input.length < 1) throw new ExpressionError('Empty expression');

      // catch expression ending with operator
      if (input.charAt(input.length - 1).match(/[+\-*\/÷^√]/)) throw new ExpressionError('Invalid syntax');

      // catch wild dot
      if (input.match(new RegExp(`(^|[${DOUBLE_OPERATORS}])\\.(?!\\d)|\\.$`))) throw new ExpressionError('Invalid syntax');

      let expression = parse(input);

      expression = toPostfix(expression);

      return evaluatePostfix(expression);

  } catch (e) {
      if (e instanceof Error)
        return { error: e.message }

      return { error: 'Unknown error' };
  }
}

export function parse(input: string): string {
  return input.replaceAll('×', '*').replaceAll('÷', '/').replaceAll('−', '-');
}

// turn expression into objects with roles, in order to get precedence
export function tokenize(expression: string): { type: string, value: string}[] {
  const tokens: { type: string, value: string }[] = [];
  let i: number = 0;

  while (i < expression.length) {
    const ch = expression[i];

    if (/\s/.test(ch)) { i++; continue; }

    // Operands may be multi-character: 12, 3.5, count, x1
    if (/[A-Za-z0-9_.]/.test(ch)) {
      let j = i;
      while (j < expression.length && /[A-Za-z0-9_.]/.test(expression[j])) j++;
      tokens.push({ type: 'operand', value: expression.slice(i, j) });
      i = j;
      continue;
    }

    if (ch === '(' || ch === ')') {
      tokens.push({ type: ch === '(' ? 'lparen' : 'rparen', value: ch });
      i++;
      continue;
    }

    if (ch in PRECEDENCE) {
      tokens.push({ type: 'operator', value: ch });
      i++;
      continue;
    }

    throw new SyntaxError(`Unexpected character "${ch}" at position ${i}`);
  }

  return tokens;
}

export function toPostfix(expression: string): string {
  const output = [];
  const stack = [];
  let expectingOperand = true;

  for (const token of tokenize(expression)) {
    if (token.type === 'operand') {
      output.push(token.value);
      expectingOperand = false;

    } else if (token.type === 'lparen') {
      stack.push(token.value);

    } else if (token.type === 'rparen') {
      while (stack.length && stack[stack.length - 1] !== '(') {
        output.push(stack.pop());
      }
      if (!stack.length) throw new ExpressionError('Unbalanced brackets: missing "("');
      stack.pop();                                                  // discard the "("
      expectingOperand = false;                                  

    } else {
        let op = token.value;

        if (op === '-' && expectingOperand) {
            stack.push('u-');
            continue;
        } 

        while (stack.length) {
          const top = stack[stack.length - 1];
          if (top === '(') break;

          const higher = PRECEDENCE[top] > PRECEDENCE[op];
          const equalLeft =
            PRECEDENCE[top] === PRECEDENCE[op] &&
            !RIGHT_ASSOCIATIVE.has(op);

          if (!higher && !equalLeft) break;
          output.push(stack.pop()!);
        }

        stack.push(op);
        expectingOperand = true;
    }
  }

  while (stack.length) {
    const top = stack.pop();
    if (top === '(') throw new ExpressionError('Unbalanced brackets: missing ")"');
    output.push(top);
  }

  return output.join(' ');
}

export function evaluatePostfix(postfix: string): number {
  const stack: number[] = [];

  for (const token of postfix.split(/\s+/).filter(Boolean)) {

    if (token === 'u-') {
      const a = stack.pop();

      if (a === undefined) {
        throw new SyntaxError('Malformed postfix expression');
      }

      stack.push(-a);
      continue;
    }

    if (token in PRECEDENCE) {
      const b = stack.pop();
      const a = stack.pop();

      // things that always have a == undefined
      if (token.match(SINGLE_OPERATORS)) {
        if (b === undefined) throw new ExpressionError('Invalid syntax');
        
        switch (token) {
          case '%': stack.push(b / 100); break;
          case 'π': stack.push(b * Math.PI); break;
          case '√': {
            if (b < 0) throw new ExpressionError('Cannot square negative');
            stack.push(Math.sqrt(b)); break;
          }
        }

        return stack[0]
      }

      if (a === undefined || b === undefined) throw new ExpressionError('Invalid syntax');
      switch (token) {
        case '+': stack.push(a + b); break;
        case '-': stack.push(a - b); break;
        case '*': stack.push(a * b); break;
        case '/': {
          if (b == 0) throw new ExpressionError('Division by zero');
          stack.push(a / b); break;
        }
        case '^': stack.push(Math.pow(a, b)); break;
        
      }
    } else {
      stack.push(Number(token));
    }
  }

  if (stack.length !== 1) throw new ExpressionError('Invalid syntax');
  return stack[0];
}
