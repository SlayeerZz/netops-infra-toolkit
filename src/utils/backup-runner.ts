import { execFile } from 'child_process';
import { isValidResourceName } from '../validators/resource-name-validator';

/**
 * Ejecuta un respaldo del directorio de datos de un servidor.
 * Utiliza execFile para evitar la inyeccion de comandos.
 */
export function runBackupScript(
  serverName: string,
  destinationPath: string
): void {
  if (!isValidResourceName(serverName)) {
    throw new Error('Nombre de servidor invalido');
  }

  const backupPath = `${destinationPath}/${serverName}-backup.tar.gz`;
  const sourcePath = `/var/data/${serverName}`;

  execFile('/usr/bin/tar', ['-czf', backupPath, '--', sourcePath], (error, stdout) => {
    if (error) {
      console.error(`Error al respaldar ${serverName}: ${error.message}`);
      return;
    }

    console.log(stdout);
  });
}