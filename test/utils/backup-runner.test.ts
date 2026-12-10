import {
  describe, it, expect, jest, beforeEach, afterEach
} from '@jest/globals';

import { execFile } from 'child_process';
import { runBackupScript } from '../../src/utils/backup-runner';

jest.mock('child_process', () => ({
  execFile: jest.fn(),
}));

type BackupCallback = (
  error: Error | null,
  stdout: string,
  stderr: string
) => void;

const mockExecFile = execFile as unknown as jest.Mock<
  (file: string, args: string[], callback: BackupCallback) => void
>;

describe('runBackupScript', () => {
  beforeEach(() => {
    mockExecFile.mockReset();
    jest.spyOn(console, 'log').mockImplementation(() => {});
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('ejecuta correctamente el respaldo', () => {
    mockExecFile.mockImplementationOnce((_file, _args, callback) => {
      callback(null, 'Respaldo exitoso', '');
    });

    runBackupScript('server01', '/backups');

    expect(mockExecFile).toHaveBeenCalledWith(
      '/usr/bin/tar',
      [
        '-czf',
        '/backups/server01-backup.tar.gz',
        '--',
        '/var/data/server01',
      ],
      expect.any(Function)
    );

    expect(console.log).toHaveBeenCalledWith('Respaldo exitoso');
  });

  it('controla los errores durante el respaldo', () => {
    mockExecFile.mockImplementationOnce((_file, _args, callback) => {
      callback(new Error('Error de respaldo'), '', '');
    });

    runBackupScript('server01', '/backups');

    expect(console.error).toHaveBeenCalledWith(
      'Error al respaldar server01: Error de respaldo'
    );
  });

  it('rechaza nombres de servidor invalidos', () => {
    expect(() => {
      runBackupScript('../server01', '/backups');
    }).toThrow('Nombre de servidor invalido');

    expect(mockExecFile).not.toHaveBeenCalled();
  });
});