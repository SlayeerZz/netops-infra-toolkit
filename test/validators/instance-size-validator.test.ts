import { describe, it, expect } from '@jest/globals';
import {
  isValidInstanceSize,
  estimateMonthlyCost,
} from '../../src/validators/instance-size-validator';

describe('isValidInstanceSize', () => {
  it('acepta el tamaño small', () => {
    expect(isValidInstanceSize('small')).toBe(true);
  });

  it('acepta el tamaño medium', () => {
    expect(isValidInstanceSize('medium')).toBe(true);
  });

  it('acepta el tamaño large', () => {
    expect(isValidInstanceSize('large')).toBe(true);
  });

  it('acepta el tamaño xlarge', () => {
    expect(isValidInstanceSize('xlarge')).toBe(true);
  });

  it('rechaza un tamaño no permitido', () => {
    expect(isValidInstanceSize('xxlarge')).toBe(false);
  });

  it('rechaza un texto vacio', () => {
    expect(isValidInstanceSize('')).toBe(false);
  });

  it('rechaza tamaños escritos en mayusculas', () => {
    expect(isValidInstanceSize('SMALL')).toBe(false);
  });
});

describe('estimateMonthlyCost', () => {
  it('calcula el costo de small', () => {
    expect(estimateMonthlyCost('small')).toBe(10);
  });

  it('calcula el costo de medium', () => {
    expect(estimateMonthlyCost('medium')).toBe(25);
  });

  it('calcula el costo de large', () => {
    expect(estimateMonthlyCost('large')).toBe(50);
  });

  it('calcula el costo de xlarge', () => {
    expect(estimateMonthlyCost('xlarge')).toBe(100);
  });
});