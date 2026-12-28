/** Cuenta las consultas de cada IP en ventanas fijas de tiempo. */
export function crearLimite(maximo: number, ventanaMs: number) {
  const consultas = new Map<string, number>();
  let fin = 0;

  /** Registra una consulta y devuelve los segundos de espera, o 0 si está permitida. */
  return (ip: string, ahora = Date.now()): number => {
    if (ahora >= fin) {
      consultas.clear();
      fin = ahora + ventanaMs;
    }
    const total = (consultas.get(ip) ?? 0) + 1;
    consultas.set(ip, total);
    return total > maximo ? Math.ceil((fin - ahora) / 1000) : 0;
  };
}

/**
 * IP de quien consulta según X-Forwarded-For. Cada proxy agrega al final la IP
 * que se conectó a él, y lo que está antes lo puede inventar quien consulta.
 * `conexion` es siempre real: Hosting, o quien llama directo a la función.
 * `visitante` salta los proxies propios, y solo es real si se pasó por ellos.
 */
export function leerIps(cabecera: string | undefined, proxies: number) {
  const ips = (cabecera ?? "").split(",").map((ip) => ip.trim());
  const conexion = ips.at(-1) || "desconocida";
  return { visitante: ips.at(-1 - proxies) || conexion, conexion };
}
