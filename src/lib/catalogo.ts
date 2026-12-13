export type Lugar = "casa" | "gym";

// TIPOS DE MUSCULOS
export type Musculo =
  | "pecho"
  | "espalda"
  | "hombros"
  | "biceps"
  | "triceps"
  | "abdomen"
  | "cuadriceps"
  | "isquiotibiales"
  | "gluteos"
  | "pantorrillas"
  | "aductores"
  | "abductores";

export const MUSCULOS: Record<
  Musculo,
  { nombre: string; tamanio: "grande" | "pequeno" }
> = {
  pecho: { nombre: "Pecho", tamanio: "grande" },
  espalda: { nombre: "Espalda", tamanio: "grande" },
  hombros: { nombre: "Hombros", tamanio: "pequeno" },
  biceps: { nombre: "Bíceps", tamanio: "pequeno" },
  triceps: { nombre: "Tríceps", tamanio: "pequeno" },
  abdomen: { nombre: "Abdomen", tamanio: "pequeno" },
  cuadriceps: { nombre: "Cuádriceps", tamanio: "grande" },
  isquiotibiales: { nombre: "Isquiotibiales", tamanio: "grande" },
  gluteos: { nombre: "Glúteos", tamanio: "grande" },
  pantorrillas: { nombre: "Pantorrillas", tamanio: "pequeno" },
  abductores: { nombre: "Aductores", tamanio: "pequeno" },
  aductores: { nombre: "Abductores", tamanio: "pequeno" },
};

// ATAJOS
export const ATAJOS: { nombre: string; musculos: Musculo[] }[] = [
  {
    nombre: "Parte alta",
    musculos: ["pecho", "espalda", "hombros", "biceps", "triceps"],
  },
  {
    nombre: "Parte baja",
    musculos: [
      "cuadriceps",
      "isquiotibiales",
      "gluteos",
      "pantorrillas",
      "abductores",
      "aductores",
    ],
  },
  {
    nombre: "Empuje",
    musculos: ["pecho", "hombros", "triceps"],
  },
  {
    nombre: "Tirón",
    musculos: ["espalda", "biceps"],
  },
];

// COMO SE DEFINE TIPO DE EJERCICIO
export type Ejercicio = {
  id: string;
  nombre: string;
  musculoPrincipal: Musculo;
  musculosSecundarios: Musculo[];
  lugares: Lugar[];
  tipo: "fuerza" | "cardio" | "estiramiento";
  series: number;
  repeticiones: string;
  pasos: string[];
  erroresComunes: string[];
};

// CATALOGO DE EJERCICIOS
export const CATALOGO: Ejercicio[] = [
  // EJERCICIOS DE PECHO
  {
    id: "lagartijas",
    nombre: "Lagartijas",
    musculoPrincipal: "pecho",
    musculosSecundarios: ["triceps", "hombros"],
    lugares: ["casa", "gym"],
    tipo: "fuerza",
    series: 3,
    repeticiones: "10",
    pasos: [
      "Manos un poco más abiertas que los hombros.",
      "Cuerpo recto de la cabeza a los talones.",
      "Baja hasta que el pecho casi toque el piso.",
      "Empuja hasta estirar los brazos.",
    ],
    erroresComunes: ["Dejar caer la cadera", "Abrir demasiado los codos"],
  },
  {
    id: "press-banca",
    nombre: "Press de banca",
    musculoPrincipal: "pecho",
    musculosSecundarios: ["triceps", "hombros"],
    lugares: ["gym"],
    tipo: "fuerza",
    series: 4,
    repeticiones: "8",
    pasos: [
      "Acostado en el banco, pies firmes en el piso.",
      "Toma la barra un poco más abierta que los hombros.",
      "Baja la barra controlada hasta la parte media del pecho.",
      "Empuja hacia arriba sin despegar la espalda del banco.",
    ],
    erroresComunes: [
      "Rebotar la barra en el pecho",
      "Levantar la cadera del banco",
    ],
  },
  // EJERCICIOS DE CUADRICEPS
  {
    id: "sentadilla",
    nombre: "Sentadilla",
    musculoPrincipal: "cuadriceps",
    musculosSecundarios: ["gluteos", "aductores"],
    lugares: ["casa", "gym"],
    tipo: "fuerza",
    series: 3,
    repeticiones: "12",
    pasos: [
      "Pies a la anchura de los hombros, puntas ligeramente hacia afuera.",
      "Baja como si te sentaras en una silla, con el pecho arriba.",
      "Baja hasta que los muslos queden paralelos al piso.",
      "Empuja con los talones para subir.",
    ],
    erroresComunes: [
      "Levantar los talones",
      "Juntar las rodillas hacia adentro",
    ],
  },
  // EJERCICIO DE PANTORRILLAS
  {
    id: "elevacion-talones",
    nombre: "Elevación de talones",
    musculoPrincipal: "pantorrillas",
    musculosSecundarios: [],
    lugares: ["casa", "gym"],
    tipo: "fuerza",
    series: 3,
    repeticiones: "15",
    pasos: [
      "De pie, con las puntas en el borde de un escalón.",
      "Sube en puntas lo más alto que puedas.",
      "Baja lento hasta estirar la pantorrilla.",
    ],
    erroresComunes: ["Hacerlo muy rápido", "Doblar las rodillas"],
  },
];

// Ejercicios de esos musculos que se pueden hacer en ese lugar
export function filtrarEjercicios(
  lugar: Lugar,
  musculos: Musculo[],
): Ejercicio[] {
  return CATALOGO.filter(
    (e) => e.lugares.includes(lugar) && musculos.includes(e.musculoPrincipal),
  );
}

const MAXIMO_POR_SESION = 8;

// Cuantos ejercicios se recomiendan segun el musculo elegido
export function recomendacion(musculos: Musculo[]) {
  let min = 0;
  let max = 0;
  for (const m of musculos) {
    if (MUSCULOS[m].tamanio === "grande") {
      min += 2;
      max += 3;
    } else {
      min += 1;
      max += 2;
    }
  }

  return {
    min: Math.min(min, MAXIMO_POR_SESION),
    max: Math.min(max, MAXIMO_POR_SESION),
  };
}
