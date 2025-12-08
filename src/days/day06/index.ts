/**
 * Advent of Code 2025 - Day 6
 */

import { product, sum, transpose } from '../../lib/index.js';

type OperatorType = '*' | '+';

export function part1(input: string): number {
  // Parse input
  const lines = input
    .trim()
    .split('\n')
    .map((line) => line.trim().split(/ +/));

  const operators = lines.splice(lines.length - 1, 1)[0];

  const numberLines = transpose(lines.map((row) => row.map((value) => parseInt(value))));

  console.debug(numberLines);
  console.debug(operators);

  let grandTotal = 0;
  for (const [index, operator] of operators.entries()) {
    if (operator === '*') {
      const productValue = product(numberLines[index]);
      console.debug('Product of', lines[index], 'is', productValue);
      grandTotal += productValue;
      continue;
    }
    if (operator === '+') {
      const sumValue = sum(numberLines[index]);
      console.debug('Sum of', lines[index], 'is', sumValue);
      grandTotal += sumValue;
      continue;
    }
    throw new Error(`Unknown operator: ${operator}!`);
  }

  return grandTotal;
}

export function part2(input: string): number {
  // Parse input
  const lines = input.split('\n');

  const dataLines = lines.slice(0, -1);

  const columnsWithAlignment = getColumnsWithAlignment(input);
  console.debug(columnsWithAlignment);

  let grandTotal = 0;
  for (const column of columnsWithAlignment) {
    const nums = [];
    for (let x = column.maxLength - 1; x >= 0; x--) {
      const num = [];
      for (let y = 0; y < dataLines.length; y++) {
        num.push(dataLines[y][x + column.start]);
      }
      nums.push(parseInt(num.join('')));
    }
    if (column.operator === '*') {
      const productValue = product(nums);
      console.debug('Product of', nums, 'is', productValue);
      grandTotal += productValue;
      continue;
    } else if (column.operator === '+') {
      const sumValue = sum(nums);
      console.debug('Sum of', nums, 'is', sumValue);
      grandTotal += sumValue;
      continue;
    }
  }

  return grandTotal;
}

function getColumnsWithAlignment(input: string): Array<{
  alignment: 'left' | 'right';
  maxLength: number;
  operator: OperatorType;
  start: number;
}> {
  const lines = input.split('\n');
  const operatorLine = lines[lines.length - 1];
  const dataLines = lines.slice(0, -1);

  const columnStarts: number[] = [];
  for (let i = 0; i < operatorLine.length; i++) {
    if (operatorLine[i] !== ' ') {
      columnStarts.push(i);
    }
  }

  console.debug('Column starts', columnStarts);

  const result = [];
  for (const [index, columnStart] of columnStarts.entries()) {
    let alignment: 'left' | 'right' = 'right';
    if (
      dataLines.every((line) => {
        // If every character above the operator is a number, it's a left aligned column!
        // I AM GLAD I THOUGHT OF THIS, EVEN THOUGH I DIDN'T NEED IT IN THE END, GREAT JOB...
        return line[columnStart] !== ' ';
      })
    ) {
      alignment = 'left';
    }
    const endOfColumnIndex = columnStarts[index + 1] ?? operatorLine.length + 1;
    const maxLength = endOfColumnIndex - columnStart - 1;
    result.push({
      alignment,
      maxLength,
      operator: operatorLine[columnStart] as OperatorType,
      start: columnStart,
    });
  }

  return result;
}
