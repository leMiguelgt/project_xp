export const XP_POR_ENTRENAMIENTO = 50;

export const RANGOS = [
  { nombre: 'Bronce',   xpMinimo: 0,    icono: '🥉', color: '#CD7F32' },
  { nombre: 'Plata',    xpMinimo: 300,  icono: '🥈', color: '#A8A9AD' },
  { nombre: 'Oro',      xpMinimo: 900,  icono: '🥇', color: '#E6B800' },
  { nombre: 'Platino',  xpMinimo: 1800, icono: '💠', color: '#4FB3BF' },
  { nombre: 'Diamante', xpMinimo: 3000, icono: '💎', color: '#3C87F7' },
];

const NIVELES_POR_RANGO = 3;
const XP_POR_NIVEL_DIAMANTE = 500; // de momento se le da un tamanio fijo a diamante, ya que es el ultimo

export const NIVELES = RANGOS.flatMap((rango, i) => { // esto se junta en una lista de 15 elementos (5 rangos cada uno tiene 3 niveles)
    const siguiente = RANGOS[i + 1];
    const tamanio = siguiente
        ? (siguiente.xpMinimo - rango.xpMinimo) / NIVELES_POR_RANGO
        : XP_POR_NIVEL_DIAMANTE;

    return [1, 2, 3].map((nivel) => ({ // crea los niveles de ese rango
        ...rango, // se copea el nombre, icono y color y pone su nivel y su propio xpMinimo
        nivel,
        xpMinimo: rango.xpMinimo + tamanio * (nivel - 1),
    }));
})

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