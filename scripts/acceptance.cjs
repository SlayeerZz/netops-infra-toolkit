const assert = require('node:assert/strict');

const {
  isValidPort
} = require('../dist/validators/port-validator');

const {
  isValidResourceName
} = require('../dist/validators/resource-name-validator');

const {
  isValidInstanceSize,
  estimateMonthlyCost
} = require('../dist/validators/instance-size-validator');

const {
  CLOUD_CONFIG,
  getDatabaseConnectionString
} = require('../dist/utils/cloud-config');

function acceptanceTest(name, callback) {
  callback();
  console.log(`[PASS] ${name}`);
}

console.log('=== PRUEBAS DE ACEPTACION ===');

acceptanceTest('Configuracion de servidor web', () => {
  assert.equal(isValidResourceName('web-server-01'), true);
  assert.equal(isValidPort(443), true);
  assert.equal(isValidInstanceSize('medium'), true);
  assert.equal(estimateMonthlyCost('medium'), 25);
});

acceptanceTest('Rechazo de infraestructura invalida', () => {
  assert.equal(isValidResourceName('web-server-'), false);
  assert.equal(isValidPort(65536), false);
  assert.equal(isValidInstanceSize('invalid'), false);
});

acceptanceTest('Configuracion segura de entorno cloud', () => {
  process.env.AWS_ACCESS_KEY_ID = 'test-value';
  process.env.AWS_SECRET_ACCESS_KEY = 'test-value';
  process.env.DB_PASSWORD = 'test@value';

  assert.equal(CLOUD_CONFIG.provider, 'aws');
  assert.equal(CLOUD_CONFIG.region, 'us-east-1');
  assert.equal(CLOUD_CONFIG.accessKeyId, 'test-value');
  assert.equal(CLOUD_CONFIG.secretAccessKey, 'test-value');

  assert.equal(
    getDatabaseConnectionString(),
    'postgres://admin:test%40value@db.internal:5432/infra'
  );
});

acceptanceTest('Bloqueo ante ausencia de credenciales', () => {
  delete process.env.AWS_ACCESS_KEY_ID;
  delete process.env.AWS_SECRET_ACCESS_KEY;
  delete process.env.DB_PASSWORD;

  assert.throws(() => CLOUD_CONFIG.accessKeyId);
  assert.throws(() => CLOUD_CONFIG.secretAccessKey);
  assert.throws(() => getDatabaseConnectionString());
});

console.log('=== 4/4 PRUEBAS DE ACEPTACION APROBADAS ===');
console.log('Aplicacion apta para continuar al despliegue.');
