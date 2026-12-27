const CLAVE = "menu-gota-v1";

export const MAX_PERSONAS = 6;

export interface Guardado {
  personas: number;
  /** Productos comprados, por fecha de inicio de la semana. */
  comprados: Record<string, string[]>;
}

export function leerGuardado(): Guardado {
  try {
    const dato = JSON.parse(localStorage.getItem(CLAVE) ?? "{}") as Partial<Guardado>;
    const personas = Math.round(Number(dato.personas)) || 1;
    return {
      personas: Math.min(MAX_PERSONAS, Math.max(1, personas)),
      comprados: dato.comprados ?? {},
    };
  } catch {
    return { personas: 1, comprados: {} };
  }
}

export function guardar(dato: Guardado): void {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(dato));
  } catch {
    // Sin almacenamiento (por ejemplo, en modo privado) la página funciona igual.
  }
}
