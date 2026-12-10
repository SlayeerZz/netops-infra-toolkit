import { describe, it, expect } from '@jest/globals';
import { isValidPort } from '../../src/validators/port-validator';

describe('isValidPort', () => {
  it('acepta el puerto HTTP 80', () => {
    expect(isValidPort(80)).toBe(true);
  });

  it('acepta el puerto HTTPS 443', () => {
    expect(isValidPort(443)).toBe(true);
  });

  it('acepta el puerto mínimo permitido', () => {
    expect(isValidPort(1)).toBe(true);
  });

  it('acepta el puerto máximo permitido', () => {
    expect(isValidPort(65535)).toBe(true);
  });

  it('rechaza el puerto 0', () => {
    expect(isValidPort(0)).toBe(false);
  });

  it('rechaza puertos negativos', () => {
    expect(isValidPort(-1)).toBe(false);
  });

  it('rechaza puertos superiores a 65535', () => {
    expect(isValidPort(65536)).toBe(false);
  });

  it('rechaza números decimales', () => {
    expect(isValidPort(80.5)).toBe(false);
  });
});