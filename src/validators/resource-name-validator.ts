/**
 * Valida nombres de recursos cloud (buckets, instancias, etc.).
 * Reglas: debe iniciar con una letra minúscula, solo puede contener
 * letras minúsculas, números y guiones, tener máximo 24 caracteres
 * y no puede terminar en guion.
 */
export function isValidResourceName(name: string): boolean {
  const regex = /^[a-z](?:[a-z0-9-]{0,22}[a-z0-9])?$/;
  return regex.test(name);
}