export type KeyRole = 'digit' | 'operator' | 'equals' | 'clear' | 'extended';

export type Key = {
  label: string;
  role: KeyRole;
  span?: number;
};

export const BASIC: Key[][] = [
  [
    { label: 'AC', role: 'clear' },
    { label: '±', role: 'operator' },
    { label: '%', role: 'operator' },
    { label: '÷', role: 'operator' }
  ],
  [
    { label: '7', role: 'digit' },
    { label: '8', role: 'digit' },
    { label: '9', role: 'digit' },
    { label: '×', role: 'operator' }
  ],
  [
    { label: '4', role: 'digit' },
    { label: '5', role: 'digit' },
    { label: '6', role: 'digit' },
    { label: '-', role: 'operator' }
  ],
  [
    { label: '1', role: 'digit' },
    { label: '2', role: 'digit' },
    { label: '3', role: 'digit' },
    { label: '+', role: 'operator' }
  ],
  [
    { label: '0', role: 'digit' },
    { label: '.', role: 'operator' },
    { label: '⌫', role: 'clear' },
    { label: '=', role: 'equals', span: 2 }
  ],
];

export const EXTENDED: Key[][] = [
  [
    { label: '(', role: 'extended' },
    { label: ')', role: 'extended' }
  ],
  [
    { label: '^', role: 'extended' },
    { label: '√', role: 'extended' }
  ],
  [
    { label: '1/x', role: 'extended' },
    { label: 'π', role: 'extended' }
  ],
];