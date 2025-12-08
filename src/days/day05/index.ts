/**
 * Advent of Code 2025 - Day 5
 */

import { parseLines } from '../../lib/utils.js';

type Range = {
  end: number;
  start: number;
};

export function part1(input: string): number {
  const lines = parseLines(input);
  console.debug(lines);
  const ranges = [];

  const newLineIdx = lines.findIndex((val) => val === '');

  for (const line of lines.slice(0, newLineIdx)) {
    console.debug(line);
    const split = line.split('-');
    ranges.push({
      start: parseInt(split[0]),
      // eslint-disable-next-line perfectionist/sort-objects
      end: parseInt(split[1]),
    });
  }
  console.debug(ranges);

  const ingredientIds: number[] = [];
  for (const line of lines.slice(newLineIdx + 1)) {
    ingredientIds.push(parseInt(line));
  }
  console.debug(ingredientIds);

  const freshIngredientIds: number[] = [];
  for (const ingredientId of ingredientIds) {
    for (const range of ranges) {
      if (ingredientId >= range.start && ingredientId <= range.end) {
        freshIngredientIds.push(ingredientId);
        break;
      }
    }
  }

  console.log(freshIngredientIds);
  return freshIngredientIds.length;
}

export function part2(input: string): number {
  const lines = parseLines(input);
  console.debug(lines);
  const ranges: Range[] = [];

  const newLineIdx = lines.findIndex((val) => val === '');

  for (const line of lines.slice(0, newLineIdx)) {
    console.debug(line);
    const split = line.split('-');
    ranges.push({
      start: parseInt(split[0]),
      // eslint-disable-next-line perfectionist/sort-objects
      end: parseInt(split[1]),
    });
  }
  console.debug(ranges);

  const rangesSorted = ranges.sort((a, b) => {
    return a.start - b.start;
  });

  console.debug(rangesSorted);

  let lastRange = rangesSorted[0];
  let freshIds = numFreshIdsInRange(lastRange);

  for (const range of rangesSorted.slice(1)) {
    console.debug('\n');
    console.debug('Fresh IDs:', freshIds);
    console.debug('Last range:', lastRange);
    console.debug('Checking range', range);
    if (range.start <= lastRange.end) {
      // This range starts in the previous range.
      if (range.end <= lastRange.end) {
        // This range is fully encompassed by previous range, we ignore it!
        continue;
      }
      freshIds += numFreshIdsInRange({
        start: lastRange.end + 1,
        // eslint-disable-next-line perfectionist/sort-objects
        end: range.end,
      });
      lastRange = range;
      continue;
    }
    freshIds += numFreshIdsInRange(range);
    lastRange = range;
  }

  return freshIds;
}

function numFreshIdsInRange(range: Range): number {
  const numIds = 1 + (range.end - range.start);
  console.debug(numIds, 'fresh IDs in range', range);
  return numIds;
}
