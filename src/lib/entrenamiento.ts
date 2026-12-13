// CARGAR Y GUARDAR DATOS
import {
  cargarXp,
  cargarFechas,
  guardarXp,
  guardarFechas,
} from "@/lib/almacenamiento";
// CALCULAR RACHA Y MULTIPLICADORES
import { calcularRacha, fechaTexto, multiplicadorRacha } from "@/lib/racha";
import { XP_POR_ENTRENAMIENTO } from "./xp";

// registar el entrenamiento de hoy y regresa cuanto xp gano
export function registrarEntrenamiento(): number {
  const hoy = fechaTexto();
  const fechas = cargarFechas();

  if (fechas.includes(hoy)) return 0; // solo un entreno por dia

  const nuevasFechas = [...fechas, hoy];
  const racha = calcularRacha(nuevasFechas);
  const xpGanada = Math.round(XP_POR_ENTRENAMIENTO * multiplicadorRacha(racha));

  // guarda y pone las fechas de racha y experiencia
  guardarFechas(nuevasFechas);
  guardarXp(cargarXp() + xpGanada); // suma y guarda la nueva xp
  return xpGanada;
}

export function formatearTiempo(segundos: number): string {
  const min = String(Math.floor(segundos / 60)).padStart(2, "0");
  const seg = String(segundos % 60).padStart(2, "0");
  return `${min}:${seg}`;
}
