export type Unidad = "u" | "g" | "kg" | "paq" | "at";

export interface Producto {
  nombre: string;
  /** Cantidad para una persona. Sin cantidad se muestra «al gusto». */
  cantidad?: number;
  unidad?: Unidad;
}

export interface Dia {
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

export const FESTIVOS: Record<string, string> = {
  "2026-12-31": "Fin de año",
  "2027-01-01": "Año nuevo",
};

const DESAYUNO_A = "A · 3 huevos pericos, arroz y 1 taza de papaya";
const DESAYUNO_B = "B · 1 arepa con 60 g de queso campesino descremado y 1 huevo tibio";
const ALMUERZO_D = "D · Merluza al horno (120 g crudos), arroz, brócoli y zanahoria al vapor";
const QUESO_CON_PERA = "60 g de queso campesino descremado con 1 pera";

/** Semanas en orden cronológico. Para publicar otra, agrégala al final. */
export const SEMANAS: Semana[] = [
  {
    inicio: "2026-12-28",
    etiqueta: "Reglas y comidas fijas",
    nota: "Una sola proteína animal al día: 120 g crudos de pechuga o merluza. Máximo 3 huevos al día y 2 porciones de queso campesino descremado.",
    dias: [
      {
        desayuno: DESAYUNO_A,
        almuerzo:
          "C · Pechuga sin piel a la plancha (120 g crudos), arroz, ensalada de pepino y tomate, 1 papa mediana",
        merienda: QUESO_CON_PERA,
      },
      {
        desayuno: DESAYUNO_B,
        almuerzo: ALMUERZO_D,
        merienda: "1 manzana con 20 g de maní sin sal",
      },
      {
        desayuno: DESAYUNO_B,
        almuerzo:
          "E · Tortilla de 2 huevos con espinaca y champiñones, arroz, ½ aguacate. Día sin carne",
        merienda: "1 taza de fresas con 60 g de queso campesino descremado",
      },
      {
        desayuno: DESAYUNO_A,
        almuerzo:
          "½ taza de lentejas cocidas, arroz, ensalada verde, ½ aguacate. Sin carne al almuerzo: la proteína del día va en la cena de Fin de año",
        merienda: "1 banano",
        nota: "Fin de año: en la cena, pavo o pechuga sin piel, 120 g crudos (unos 90 g ya cocido). No: pernil, lechona, tamal, jamón, cerveza ni licor. Brinda con agua con gas y limón.",
      },
      {
        desayuno: DESAYUNO_B,
        almuerzo:
          "C · Pechuga sin piel a la plancha (120 g crudos), arroz, ensalada, 1 papa mediana. Si hay almuerzo familiar, pavo o pollo sin piel en la misma cantidad",
        merienda: QUESO_CON_PERA,
        nota: "Año nuevo: la proteína del día es la del almuerzo, sea en casa o en familia. Nada de cerdo, jamón, cerveza ni licor.",
      },
      {
        desayuno: DESAYUNO_A,
        almuerzo: ALMUERZO_D,
        merienda: "1 taza de mora con 20 g de almendras (unas 15)",
      },
      {
        desayuno: DESAYUNO_B,
        almuerzo: "Ajiaco con 120 g crudos de pechuga, sin crema de leche, con arroz y ½ aguacate",
        merienda: "60 g de queso campesino descremado con 1 manzana",
      },
    ],
    mercado: [
      {
        grupo: "Proteínas",
        productos: [
          { nombre: "Huevos", cantidad: 15, unidad: "u" },
          { nombre: "Pechuga de pollo sin piel", cantidad: 400, unidad: "g" },
          { nombre: "Pavo o pechuga para Fin de año", cantidad: 150, unidad: "g" },
          { nombre: "Filetes de merluza", cantidad: 250, unidad: "g" },
          { nombre: "Queso campesino descremado", cantidad: 500, unidad: "g" },
        ],
      },
      {
        grupo: "Granos y leguminosas",
        productos: [
          { nombre: "Arroz", cantidad: 2, unidad: "kg" },
          { nombre: "Lentejas", cantidad: 250, unidad: "g" },
          { nombre: "Arepas", cantidad: 1, unidad: "paq" },
        ],
      },
      {
        grupo: "Frutos secos",
        productos: [
          { nombre: "Maní sin sal", cantidad: 100, unidad: "g" },
          { nombre: "Almendras", cantidad: 100, unidad: "g" },
        ],
      },
      {
        grupo: "Tubérculos y verduras",
        productos: [
          { nombre: "Papa pastusa y criolla", cantidad: 1.5, unidad: "kg" },
          { nombre: "Tomate", cantidad: 500, unidad: "g" },
          { nombre: "Champiñones", cantidad: 250, unidad: "g" },
          { nombre: "Mazorca", cantidad: 1, unidad: "u" },
          { nombre: "Guascas", cantidad: 1, unidad: "at" },
          { nombre: "Aguacate", cantidad: 2, unidad: "u" },
          { nombre: "Cebolla larga y cabezona" },
          { nombre: "Pepino, lechuga y espinaca" },
          { nombre: "Brócoli y zanahoria" },
        ],
      },
      {
        grupo: "Frutas",
        productos: [
          { nombre: "Papaya", cantidad: 1, unidad: "u" },
          { nombre: "Pera", cantidad: 2, unidad: "u" },
          { nombre: "Manzana", cantidad: 2, unidad: "u" },
          { nombre: "Fresas", cantidad: 250, unidad: "g" },
          { nombre: "Mora", cantidad: 250, unidad: "g" },
          { nombre: "Banano", cantidad: 1, unidad: "u" },
        ],
      },
    ],
  },
];
