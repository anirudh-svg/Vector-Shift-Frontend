/**
 * Unit tests for variable parser utility
 * Tests variable detection and handle position calculation
 */

import { parseVariables, calculateHandlePosition } from './variableParser';

describe('parseVariables', () => {
  test('detects single variable', () => {
    const result = parseVariables('Hello {{name}}');
    expect(result).toEqual(['name']);
  });

  test('detects multiple variables', () => {
    const result = parseVariables('Hello {{firstName}} {{lastName}}');
    expect(result).toEqual(['firstName', 'lastName']);
  });

  test('removes duplicate variables', () => {
    const result = parseVariables('{{name}} and {{name}} again');
    expect(result).toEqual(['name']);
  });

  test('ignores invalid variable names starting with numbers', () => {
    const result = parseVariables('{{123invalid}}');
    expect(result).toEqual([]);
  });

  test('ignores invalid variable names with special characters', () => {
    const result = parseVariables('{{invalid-name}} {{also.invalid}}');
    expect(result).toEqual([]);
  });

  test('accepts valid JavaScript identifiers', () => {
    const result = parseVariables('{{_valid}} {{$also}} {{valid123}}');
    expect(result).toEqual(['_valid', '$also', 'valid123']);
  });

  test('handles empty string', () => {
    const result = parseVariables('');
    expect(result).toEqual([]);
  });

  test('handles null input', () => {
    const result = parseVariables(null);
    expect(result).toEqual([]);
  });

  test('handles text without variables', () => {
    const result = parseVariables('Just plain text');
    expect(result).toEqual([]);
  });

  test('handles malformed patterns', () => {
    const result = parseVariables('{{incomplete} {notvalid}} {{valid}}');
    expect(result).toEqual(['valid']);
  });

  test('handles complex text with multiple variables', () => {
    const text = `
      Hello {{firstName}} {{lastName}},
      Your order {{orderId}} is ready.
      Total: {{amount}}
    `;
    const result = parseVariables(text);
    expect(result).toEqual(['firstName', 'lastName', 'orderId', 'amount']);
  });
});

describe('calculateHandlePosition', () => {
  test('calculates position for single handle', () => {
    const result = calculateHandlePosition(0, 1);
    expect(result).toBe(50); // (0+1)/(1+1) * 100 = 50%
  });

  test('calculates positions for two handles', () => {
    expect(calculateHandlePosition(0, 2)).toBeCloseTo(33.33, 1);
    expect(calculateHandlePosition(1, 2)).toBeCloseTo(66.67, 1);
  });

  test('calculates positions for three handles', () => {
    expect(calculateHandlePosition(0, 3)).toBe(25);
    expect(calculateHandlePosition(1, 3)).toBe(50);
    expect(calculateHandlePosition(2, 3)).toBe(75);
  });

  test('calculates positions for four handles', () => {
    expect(calculateHandlePosition(0, 4)).toBe(20);
    expect(calculateHandlePosition(1, 4)).toBe(40);
    expect(calculateHandlePosition(2, 4)).toBe(60);
    expect(calculateHandlePosition(3, 4)).toBe(80);
  });
});

console.log('All variable parser tests defined!');
console.log('Run with: npm test');
