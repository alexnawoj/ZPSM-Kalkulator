const course: string = 'ZPSM';
const year: number = 2026;
console.log(`${course} ${year} - environment is up`);

import { Calculator } from './calculator.ts';

const calc = new Calculator([2, 'seven', 4, null, 8]);
const calc2 = new Calculator(['a', null, 0]);

console.log(calc.add());
console.log(calc.substract());
console.log(calc.multiply());
console.log(calc.divide());
console.log(calc2.add());
console.log(calc2.divide());