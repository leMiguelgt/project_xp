import Storage from "expo-sqlite/kv-store";

// EXPERIENCIA
const LLAVE_XP = "xp";

export function cargarXp(): number {
  // se lee con numero
  const guardado = Storage.getItemSync(LLAVE_XP);
  return guardado ? Number(guardado) : 0;
}

export function guardarXp(xp: number) {
  // se guarda en String
  Storage.setItemSync(LLAVE_XP, String(xp));
}

// FECHAS ENTRENADAS
const LLAVE_FECHAS = "fechasEntrenadas";

export function cargarFechas(): string[] {
  // recupera el texto y lo transforma en una lista con parse
  const guardado = Storage.getItemSync(LLAVE_FECHAS);
  return guardado ? JSON.parse(guardado) : [];
}

export function guardarFechas(fechas: string[]) {
  // la lista de datos se guarda en texto con el stringify
  Storage.setItemSync(LLAVE_FECHAS, JSON.stringify(fechas));
}

// SOLO PARA DEV
export function borrarProgreso() {
  Storage.clearSync();
}
