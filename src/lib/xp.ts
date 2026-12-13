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

