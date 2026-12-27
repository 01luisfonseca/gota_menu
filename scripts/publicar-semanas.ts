import { isDeepStrictEqual } from "node:util";
import { initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { leerSemanas } from "./semanas.ts";

// Agrega o actualiza en Firestore las semanas de `semanas/`. Nunca borra.
const semanas = leerSemanas();
initializeApp();
const coleccion = getFirestore().collection("semanas");

for (const semana of semanas) {
  const doc = coleccion.doc(semana.inicio);
  const previa = await doc.get();
  if (isDeepStrictEqual(previa.data(), semana)) {
    console.log(`${semana.inicio}: sin cambios`);
    continue;
  }
  await doc.set(semana);
  console.log(`${semana.inicio}: ${previa.exists ? "actualizada" : "agregada"}`);
}
