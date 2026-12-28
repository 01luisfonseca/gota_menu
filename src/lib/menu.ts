export type Unidad = "u" | "g" | "kg" | "paq" | "at";

export interface Producto {
  nombre: string;
  /** Cantidad para una persona. Sin cantidad se muestra «al gusto». */
  cantidad?: number;
  unidad?: Unidad;
}

export interface Dia {
  /** Nombre del festivo, si lo es. */
  festivo?: string;
  desayuno: string;
  almuerzo: string;
  merienda: string;
  nota?: string;
}

export interface Semana {
  /** Lunes en que empieza la semana, como AAAA-MM-DD. */
  inicio: string;
  etiqueta?: string;
  nota?: string;
  /** Siete días, de lunes a domingo. */
  dias: Dia[];
  mercado: { grupo: string; productos: Producto[] }[];
}
