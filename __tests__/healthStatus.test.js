import { healthStatus } from '../src/healthStatus';

describe('healthStatus', () => {
  test('should return healthy for health > 50', () => {
    expect(healthStatus({ name: 'Маг', health: 90 })).toBe('healthy');
    expect(healthStatus({ name: 'Маг', health: 51 })).toBe('healthy');
  });

  test('should return wounded for health between 15 and 50 inclusive', () => {
    expect(healthStatus({ name: 'Маг', health: 50 })).toBe('wounded');
    expect(healthStatus({ name: 'Маг', health: 15 })).toBe('wounded');
    expect(healthStatus({ name: 'Маг', health: 30 })).toBe('wounded');
  });

  test('should return critical for health < 15', () => {
    expect(healthStatus({ name: 'Маг', health: 14 })).toBe('critical');
    expect(healthStatus({ name: 'Маг', health: 0 })).toBe('critical');
  });

  test('should throw error for invalid input', () => {
    expect(() => healthStatus({ name: 'Маг' })).toThrow('Invalid character object or health value');
    expect(() => healthStatus({ name: 'Маг', health: '90' })).toThrow('Invalid character object or health value');
    expect(() => healthStatus(null)).toThrow('Invalid character object or health value');
  });
});
