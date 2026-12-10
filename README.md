# NetOps Infra Toolkit

Conjunto de utilidades TypeScript para validar y automatizar tareas de
infraestructura cloud de **NetOps Solutions**: validación de bloques CIDR,
nombres de recursos, tamaños de instancia permitidos, y scripts de apoyo
para operaciones (respaldo, configuración de acceso a la nube).

## Instalación

```bash
npm install
```

## Ejecutar las pruebas unitarias

```bash
npm test
```

## Ejecutar las pruebas con cobertura

```bash
npm run test:coverage
```

## Estructura del proyecto

```
src/
  validators/
    cidr-validator.ts
    resource-name-validator.ts
    instance-size-validator.ts
  utils/
    backup-runner.ts
    cloud-config.ts
test/
  validators/
    cidr-validator.test.ts
    resource-name-validator.test.ts
```


## Estrategia de branching - GitFlow

Para organizar el desarrollo del proyecto NetOps Infra Toolkit se utiliza
una estrategia basada en GitFlow, que permite separar el código estable,
las nuevas funcionalidades y las correcciones de errores.

### Ramas del proyecto

| Rama | Propósito |
|---|---|
| main | Mantiene el código estable del proyecto. |
| develop | Integra los cambios y nuevas funcionalidades en desarrollo. |
| feature/port-validator | Implementa la validación de puertos de red. |
| release/1.1.0 | Prepara la siguiente versión estable del proyecto. |
| hotfix/resource-name-validator | Corrige el error de validación de nombres terminados en guion. |

### Flujo de trabajo implementado

1. Se creó una rama feature desde develop.
2. Se implementó un validador de puertos con ocho pruebas unitarias.
3. Se integró la funcionalidad en develop mediante el Pull Request #2.
4. Se creó la rama release/1.1.0 aplicando versionamiento semántico.
5. Se creó una rama hotfix desde main para corregir un error existente.
6. Se integró la corrección en main mediante el Pull Request #3.
7. Se sincronizó main con develop mediante el Pull Request #4.
8. Se actualizaron los cambios correspondientes en la rama release.

### Versionamiento semántico

El proyecto utiliza Semantic Versioning (MAJOR.MINOR.PATCH):

- MAJOR: cambios incompatibles con versiones anteriores.
- MINOR: incorporación de funcionalidades compatibles.
- PATCH: correcciones de errores.

La versión 1.1.0 incorpora el nuevo validador de puertos de red
y mantiene las funcionalidades anteriores.

### Validación de los cambios

- Pruebas unitarias en main: 10 de 10 aprobadas.
- Pruebas unitarias en develop: 18 de 18 aprobadas.
- Pruebas unitarias en release: 18 de 18 aprobadas.

La liberación definitiva de la versión 1.1.0 queda sujeta a la
aprobación de los controles de calidad y seguridad del pipeline CI/CD.

## Resultados finales de la EFT

### Version estable 1.1.0

- Version publicada mediante la etiqueta Git v1.1.0.
- 41 de 41 pruebas unitarias aprobadas.
- 100% de cobertura de codigo.
- 4 de 4 pruebas de aceptacion aprobadas.
- Quality Gate de SonarCloud aprobado.
- Analisis de Snyk aprobado para el umbral alto y critico.
- Despliegue exitoso en produccion simulada.

### Seguridad implementada

- Dependency Graph.
- Dependabot Alerts y Security Updates.
- Secret Scanning y Push Protection.
- Analisis estatico mediante CodeQL.
- Proteccion de la rama main mediante Rulesets.
- Bloqueo de integracion ante comprobaciones fallidas.
- Entorno production con aprobacion manual obligatoria.
- Restriccion de despliegues exclusivamente desde main.

### Riesgos residuales

Dependabot detecta una vulnerabilidad moderada en glob
(CVE-2026-144291), dependencia transitiva de las herramientas
de pruebas Jest y ts-jest.

Su actualizacion automatica presenta incompatibilidades.
La alerta permanece abierta para una futura correccion.

### Despliegue continuo

El pipeline construye la imagen Docker, ejecuta las pruebas,
valida los controles de calidad y seguridad y solicita una
aprobacion manual antes del despliegue en produccion.

El entorno de produccion es simulado mediante un contenedor
temporal ejecutado en GitHub Actions.

### Repositorio Docker Hub

https://hub.docker.com/r/vichooozzz/netops-infra-toolkit

Etiquetas utilizadas:

- develop: imagen de desarrollo.
- latest: imagen estable de produccion.
- sha-COMMIT: identificacion de la imagen por commit.