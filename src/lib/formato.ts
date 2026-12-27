import type { Producto, Semana, Unidad } from "./menu";

export const DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

const UNIDADES: Record<Unidad, [singular: string, plural: string]> = {
  u: ["unidad", "unidades"],
  g: ["g", "g"],
  kg: ["kg", "kg"],
  paq: ["paquete", "paquetes"],
  at: ["atado", "atados"],
};

const numero = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 1 });

export function leerFecha(iso: string): Date {
  const [a, m, d] = iso.split("-").map(Number);
  return new Date(a, m - 1, d);
}

export function sumarDias(fecha: Date, dias: number): Date {
  return new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate() + dias);
}

export function aISO(fecha: Date): string {
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const dia = String(fecha.getDate()).padStart(2, "0");
  return `${fecha.getFullYear()}-${mes}-${dia}`;
}

export function nombreMes(fecha: Date): string {
  return fecha.toLocaleDateString("es-CO", { month: "long" });
}

/** Posición del día en la semana, con lunes = 0. */
export function diaDeSemana(fecha: Date): number {
  return (fecha.getDay() + 6) % 7;
}

export function rangoSemana(inicio: string): string {
  const a = leerFecha(inicio);
  const b = sumarDias(a, 6);
  const desde = a.getMonth() === b.getMonth() ? "" : ` de ${nombreMes(a)}`;
  return `${a.getDate()}${desde} al ${b.getDate()} de ${nombreMes(b)}`;
}

export function semanaRelativa(inicio: string, hoy: Date): string {
  const lunes = sumarDias(hoy, -diaDeSemana(hoy));
  const diferencia = Math.round((leerFecha(inicio).getTime() - lunes.getTime()) / (7 * 864e5));
  if (diferencia === 0) return "Esta semana";
  if (diferencia === 1) return "Próxima semana";
  if (diferencia === -1) return "Semana pasada";
  return diferencia > 1 ? `En ${diferencia} semanas` : `Hace ${-diferencia} semanas`;
}

/** Semana y día que se muestran al abrir: hoy, o lo más cercano que esté publicado. */
export function posicionInicial(
  semanas: Pick<Semana, "inicio">[],
  hoy: Date,
): { semana: number; dia: number } {
  const lunes = aISO(sumarDias(hoy, -diaDeSemana(hoy)));
  const actual = semanas.findIndex((s) => s.inicio === lunes);
  if (actual >= 0) return { semana: actual, dia: diaDeSemana(hoy) };
  const siguiente = semanas.findIndex((s) => s.inicio > lunes);
  return { semana: siguiente >= 0 ? siguiente : semanas.length - 1, dia: 0 };
}

export function cantidadPara({ cantidad, unidad = "u" }: Producto, personas: number): string {
  if (cantidad == null) return "al gusto";
  const total = cantidad * personas;
  if (unidad === "g" && total >= 1000) return `${numero.format(total / 1000)} kg`;
  return `${numero.format(total)} ${UNIDADES[unidad][total === 1 ? 0 : 1]}`;
}
