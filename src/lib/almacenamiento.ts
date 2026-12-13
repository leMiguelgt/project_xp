import Storage from "expo-sqlite/kv-store";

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
