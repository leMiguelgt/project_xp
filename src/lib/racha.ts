// convertir la fecha en texto se toma localmente del celular
export function fechaTexto(fecha: Date = new Date()): string {
  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, "0"); // obtiene el mes si es un digito se agrega un 0 antes
  const dia = String(fecha.getDate()).padStart(2, "0"); // se obtiene el dia si es un digito se agrega un 0 antes
  return `${anio}-${mes}-${dia}`;
}

// cuantos dias seguido hay de entrenamiento
export function calcularRacha(fechas: string[]): number {
  const entrenados = new Set(fechas);
  const dia = new Date();

  // si el dia de hoy no entrenados, la racha sigue activa
  if (!entrenados.has(fechaTexto(dia))) {
    dia.setDate(dia.getDate() - 1);
  }

  let racha = 0;
  while (entrenados.has(fechaTexto(dia))) {
    racha++;
    dia.setDate(dia.getDate() - 1); // dia hacia atras
  }
  return racha;
}

// un 10% de mantener la racha por dia, maximo x2
export function multiplicadorRacha(racha: number): number {
  return Math.min(1 + racha * 0.1, 2);
}
