export const XP_POR_ENTRENAMIENTO = 50;

export const RANGOS = [
  { nombre: 'Bronce',   xpMinimo: 0,    icono: '🥉', color: '#CD7F32' },
  { nombre: 'Plata',    xpMinimo: 300,  icono: '🥈', color: '#A8A9AD' },
  { nombre: 'Oro',      xpMinimo: 900,  icono: '🥇', color: '#E6B800' },
  { nombre: 'Platino',  xpMinimo: 1800, icono: '💠', color: '#4FB3BF' },
  { nombre: 'Diamante', xpMinimo: 3000, icono: '💎', color: '#3C87F7' },
  { nombre: 'Inquebrantable', xpMinimo: 4500, icono: '🔥', color: '#E5484D' },
];

const NIVELES_POR_RANGO = 3;

type Nivel = (typeof RANGOS)[number] & { nivel?: number }; // el nivel es un rango + el numero del nivel pero el rango final no tiene niveles

export const NIVELES: Nivel[] = RANGOS.flatMap((rango, i): Nivel[] => { // el Nivel[] agrega la lista de los rangos que tienen nivel (los 5 primeros)
  const siguiente = RANGOS[i + 1];

  // El rango final no tiene niveles: es uno solo
  if (!siguiente) {
    return [{ ...rango, nivel: undefined }];
  }

  const tamanio = (siguiente.xpMinimo - rango.xpMinimo) / NIVELES_POR_RANGO;

  return [1, 2, 3].map((nivel) => ({
    ...rango,
    nivel,
    xpMinimo: rango.xpMinimo + tamanio * (nivel - 1),
  }));
});

export function obtenerRango(xp: number) { 
    // se queda solo con los rangos donde xpMinimo sea menor o igual al xp, 
    // tambien regresa al ultimo de la lista
    const alcanzados = NIVELES.filter((r) => r.xpMinimo <= xp);
    return alcanzados[alcanzados.length - 1];
}

// obtener el progreso del rango que se TimeRanges, asi tambien para saber cuanto hace falta para llegar
// al siguiente rango 
export function obtenerProgreso(xp: number) { 
    const actual = obtenerRango(xp);
    const siguiente = NIVELES.find((r) => r.xpMinimo > xp);

    // de momento si se llego al ultimo RANGOS, no hay siguiente barra para llenar
    if (!siguiente) {
        return { siguiente: undefined, porcentaje: 100, faltan: 0};
    }

    const tramo = siguiente.xpMinimo - actual.xpMinimo
    const avance = xp - actual.xpMinimo;

    return {
        siguiente,
        porcentaje: (avance / tramo) * 100,
        faltan: siguiente.xpMinimo - xp,
    }
}