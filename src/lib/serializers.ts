/**
 * Helpers for the JSON-string columns we use to emulate scalar lists on SQLite.
 * On PostgreSQL these become native String[] columns and these helpers can go.
 */

export function parseStringArray(value: string | null | undefined): string[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export function serializeStringArray(value: string[]): string {
  return JSON.stringify(value ?? []);
}
