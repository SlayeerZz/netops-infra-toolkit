import { describe, it, expect } from '@jest/globals';
import { isValidPort } from '../../src/validators/port-validator';

describe('Demostracion de bloqueo del pipeline', () => {
  it('simula una prueba de calidad fallida', () => {
    expect(isValidPort(80)).toBe(false);
  });
});