export type Lugar = "casa" | "gym";

type Ejercicio = { nombre: string; series: number; repeticiones: string };

export const RUTINAS: Record<
  Lugar,
  { titulo: string; ejercicios: Ejercicio[] }
> = {
  casa: {
    titulo: "Rutina en casa 🏠",
    ejercicios: [
      { nombre: "Sentadillas", series: 3, repeticiones: "15" },
      { nombre: "Lagartijas", series: 3, repeticiones: "10" },
      { nombre: "Zancadas", series: 3, repeticiones: "10 por pierna" },
      { nombre: "Plancha", series: 3, repeticiones: "30 seg" },
      { nombre: "Abdominales", series: 3, repeticiones: "15" },
    ],
  },
  gym: {
    titulo: "Rutina en el gym 🏋️",
    ejercicios: [
      { nombre: "Sentadilla con barra", series: 4, repeticiones: "8" },
      { nombre: "Press de banca", series: 4, repeticiones: "8" },
      { nombre: "Remo con barra", series: 4, repeticiones: "10" },
      { nombre: "Press militar", series: 4, repeticiones: "10" },
      { nombre: "Peso muerto rumano", series: 4, repeticiones: "10" },
    ],
  },
};
