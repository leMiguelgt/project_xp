import { useState } from "react";
import { Pressable, Text, View } from "react-native";
// OBTENER RANGO
import { obtenerRango, obtenerProgreso, XP_POR_ENTRENAMIENTO } from "@/lib/xp";
// CARGAR Y GUARDAR DATOS
import {
  cargarXp,
  cargarFechas,
  guardarXp,
  guardarFechas,
} from "@/lib/almacenamiento";
// ESTILOS
import { styles } from "@/styles/inicio";
import { calcularRacha, fechaTexto, multiplicadorRacha } from "@/lib/racha";

export default function Index() {
  const [xp, setXp] = useState(() => cargarXp()); // guarda la XP cada vez que se cambia y se dibuja, se ejecuta una vez al abrir la pantalla
  const rango = obtenerRango(xp); // se utiliza la funcion para saber en que rango se encuentra
  const progreso = obtenerProgreso(xp);
  const [fechas, setFechas] = useState(() => cargarFechas());
  const hoy = fechaTexto();
  const entrenoHoy = fechas.includes(hoy);
  const racha = calcularRacha(fechas);
  const multiplicador = multiplicadorRacha(racha);

  function registrarEntrenamiento() {
    if (entrenoHoy) return; // solo un entreno por dia

    const nuevasFechas = [...fechas, hoy];
    const nuevaRacha = calcularRacha(nuevasFechas);
    const xpGanada = Math.round(
      XP_POR_ENTRENAMIENTO * multiplicadorRacha(nuevaRacha),
    );
    // suma y guarda el nuevo progreso
    const nuevaXp = xp + xpGanada;

    // guarda y pone las fechas de racha y experiencia
    setFechas(nuevasFechas);
    guardarFechas(nuevasFechas);
    setXp(nuevaXp);
    guardarXp(nuevaXp);
  }

  return (
    <View style={styles.container}>
      <View style={styles.filaRango}>
        <Text style={styles.icono}>{rango.icono}</Text>
        <Text style={[styles.rango, { color: rango.color }]}>
          {rango.nombre} {rango.nivel ?? ""}
        </Text>
      </View>
      <Text>{xp} XP</Text>
      <Text>
        🔥 Racha: {racha} {racha === 1 ? "día" : "días"} · x
        {multiplicador.toFixed(1)}
      </Text>

      {/* barra de progreso */}
      <View style={styles.barraFondo}>
        <View
          style={[
            styles.barraRelleno,
            { width: `${progreso.porcentaje}%`, backgroundColor: rango.color },
          ]}
        />
      </View>

      <Text style={styles.textoFaltan}>
        {progreso.siguiente
          ? `Faltan ${progreso.faltan} XP para ${progreso.siguiente.nombre} ${progreso.siguiente.nivel ?? ""}`
          : "¡Rango máximo!"}
      </Text>

      <Pressable
        style={[styles.boton, entrenoHoy && styles.botonDesactivado]}
        onPress={registrarEntrenamiento}
        disabled={entrenoHoy}
      >
        <Text style={styles.textoBoton}>
          {entrenoHoy ? "¡Ya entrenaste hoy! 💪" : "Registrar entrenamiento"}
        </Text>
      </Pressable>
    </View>
  );
}
