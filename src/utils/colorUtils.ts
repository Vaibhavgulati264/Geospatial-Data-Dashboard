import type { ColorRule } from '../types';

export const DEFAULT_COLORS = [
  '#EF4444', // Red
  '#F97316', // Orange  
  '#EAB308', // Yellow
  '#10B981', // Green
  '#3B82F6', // Blue
  '#8B5CF6', // Purple
  '#EC4899', // Pink
  '#6B7280'  // Gray
];

export const OPERATORS = [
  { value: '<', label: 'Less than (<)' },
  { value: '<=', label: 'Less than or equal (≤)' },
  { value: '>', label: 'Greater than (>)' },
  { value: '>=', label: 'Greater than or equal (≥)' },
  { value: '=', label: 'Equal to (=)' }
] as const;

export function evaluateColorRule(value: number, rule: ColorRule): boolean {
  switch (rule.operator) {
    case '<':
      return value < rule.value;
    case '<=':
      return value <= rule.value;
    case '>':
      return value > rule.value;
    case '>=':
      return value >= rule.value;
    case '=':
      return Math.abs(value - rule.value) < 0.1;
    default:
      return false;
  }
}

export function applyColorRules(value: number, rules: ColorRule[]): string {
  // Sort rules by value to apply them in order
  const sortedRules = [...rules].sort((a, b) => a.value - b.value);
  
  for (let i = sortedRules.length - 1; i >= 0; i--) {
    const rule = sortedRules[i];
    if (evaluateColorRule(value, rule)) {
      return rule.color;
    }
  }
  
  return '#6B7280'; // Default gray
}