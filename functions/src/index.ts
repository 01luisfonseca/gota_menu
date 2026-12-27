import { initializeApp } from "firebase-admin/app";
import { getFirestore, type DocumentData } from "firebase-admin/firestore";
import { onRequest } from "firebase-functions/https";
import { crearLimite, leerIps } from "./limite.js";

const CONSULTAS_POR_MINUTO = 30;
/**
 * Tope por conexión, más alto porque Hosting reúne a muchos visitantes en una.
 * Frena a quien llama directo a la función inventando X-Forwarded-For.
 */
const CONSULTAS_POR_CONEXION = 300;
const CACHE_MS = 5 * 60_000;
/** Proxies entre el visitante y la función: Firebase Hosting. */
const PROXIES = 1;

initializeApp();
const db = getFirestore();
const limiteVisitante = crearLimite(CONSULTAS_POR_MINUTO, 60_000);
const limiteConexion = crearLimite(CONSULTAS_POR_CONEXION, 60_000);
let cache: { semanas: DocumentData[]; vence: number } | undefined;

async function leerSemanas() {
  if (!cache || Date.now() >= cache.vence) {
    const { docs } = await db.collection("semanas").orderBy("inicio").get();
    cache = { semanas: docs.map((d) => d.data()), vence: Date.now() + CACHE_MS };
  }
  return cache.semanas;
}

// Una sola instancia: el conteo por IP vive en memoria y el gasto queda acotado.
export const semanas = onRequest(
  { region: "us-central1", maxInstances: 1, invoker: "public" },
  async (req, res) => {
    if (req.method !== "GET") {
      res.set("Allow", "GET").status(405).json({ error: "Solo lectura" });
      return;
    }
    const { visitante, conexion } = leerIps(req.get("x-forwarded-for"), PROXIES);
    const espera = limiteVisitante(visitante) || limiteConexion(conexion);
    if (espera > 0) {
      res.set("Retry-After", String(espera)).status(429).json({ error: "Demasiadas consultas" });
      return;
    }
    // firebase.json marca /api como `no-store`: así la CDN no responde sin pasar por el límite.
    res.json(await leerSemanas());
  },
);
