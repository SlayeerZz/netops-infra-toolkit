import { describe, it, expect, beforeEach, afterEach } from '@jest/globals';
import {
  CLOUD_CONFIG,
  getDatabaseConnectionString,
} from '../../src/utils/cloud-config';

describe('CLOUD_CONFIG', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
    delete process.env.AWS_ACCESS_KEY_ID;
    delete process.env.AWS_SECRET_ACCESS_KEY;
    delete process.env.DB_PASSWORD;
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it('utiliza AWS como proveedor cloud', () => {
    expect(CLOUD_CONFIG.provider).toBe('aws');
  });

  it('utiliza la region us-east-1', () => {
    expect(CLOUD_CONFIG.region).toBe('us-east-1');
  });

  it('obtiene el identificador desde el entorno', () => {
    process.env.AWS_ACCESS_KEY_ID = 'test-value';
    expect(CLOUD_CONFIG.accessKeyId).toBe('test-value');
  });

  it('obtiene la clave desde el entorno', () => {
    process.env.AWS_SECRET_ACCESS_KEY = 'test-value';
    expect(CLOUD_CONFIG.secretAccessKey).toBe('test-value');
  });

  it('rechaza la ausencia del identificador', () => {
    expect(() => CLOUD_CONFIG.accessKeyId).toThrow();
  });

  it('rechaza la ausencia de la clave', () => {
    expect(() => CLOUD_CONFIG.secretAccessKey).toThrow();
  });

  it('genera la cadena de conexion', () => {
    process.env.DB_PASSWORD = 'test-value';

    expect(getDatabaseConnectionString()).toBe(
      'postgres://admin:test-value@db.internal:5432/infra'
    );
  });

  it('codifica caracteres especiales', () => {
    process.env.DB_PASSWORD = 'test@value';

    expect(getDatabaseConnectionString()).toBe(
      'postgres://admin:test%40value@db.internal:5432/infra'
    );
  });

  it('rechaza la ausencia de la clave de base de datos', () => {
    expect(() => getDatabaseConnectionString()).toThrow();
  });
});