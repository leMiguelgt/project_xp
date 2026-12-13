export const XP_POR_ENTRENAMIENTO = 50;

export const RANGOS = [
  { nombre: 'Bronce',   xpMinimo: 0,    icono: '🥉', color: '#CD7F32' },
  { nombre: 'Plata',    xpMinimo: 300,  icono: '🥈', color: '#A8A9AD' },
  { nombre: 'Oro',      xpMinimo: 800,  icono: '🥇', color: '#E6B800' },
  { nombre: 'Platino',  xpMinimo: 1500, icono: '💠', color: '#4FB3BF' },
  { nombre: 'Diamante', xpMinimo: 3000, icono: '💎', color: '#3C87F7' },
];

export function obtenerRango(xp: number) { 
    // se queda solo con los rangos donde xpMinimo sea menor o igual al xp, 
    // tambien regresa al ultimo de la lista
    const alcanzados = RANGOS.filter((r) => r.xpMinimo <= xp);
    return alcanzados[alcanzados.length - 1];
}

// obtener el progreso del rango que se TimeRanges, asi tambien para saber cuanto hace falta para llegar
// al siguiente rango 
export function obtenerProgreso(xp: number) { 
    const actual = obtenerRango(xp);
    const siguiente = RANGOS.find((r) => r.xpMinimo > xp);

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