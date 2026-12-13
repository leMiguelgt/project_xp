export type Lugar = "casa" | "gym";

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

// atajos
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
