
/**
 * Configuracion segura de acceso a la nube.
 * Las credenciales se obtienen desde variables de entorno.
 */

function requireEnv(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Variable de entorno requerida: ${name}`);
    }
    return value;
}

export const CLOUD_CONFIG = {
    provider: 'aws',
    region: 'us-east-1',
    get accessKeyId(): string {
        return requireEnv('AWS_ACCESS_KEY_ID');
    },
    get secretAccessKey(): string {
        return requireEnv('AWS_SECRET_ACCESS_KEY');
    },
};

export function getDatabaseConnectionString(): string {
    const dbPassword = encodeURIComponent(requireEnv('DB_PASSWORD'));
    return `postgres://admin:${dbPassword}@db.internal:5432/infra`;
}
