import { router, useFocusEffect } from "expo-router";
import { useState, useCallback } from "react";
import { Pressable, Text, View, Alert } from "react-native";
// OBTENER RANGO
import { obtenerRango, obtenerProgreso } from "@/lib/xp";
import { cargarXp, cargarFechas, borrarProgreso } from "@/lib/almacenamiento";
import { fechaTexto, calcularRacha, multiplicadorRacha } from "@/lib/racha";
// ESTILOS
import { styles } from "@/styles/inicio";

export default function Index() {
  const [xp, setXp] = useState(() => cargarXp()); // guarda la XP cada vez que se cambia y se dibuja, se ejecuta una vez al abrir la pantalla
  const rango = obtenerRango(xp); // se utiliza la funcion para saber en que rango se encuentra
  const progreso = obtenerProgreso(xp);
  const [fechas, setFechas] = useState(() => cargarFechas());
  const hoy = fechaTexto();
  const entrenoHoy = fechas.includes(hoy);
  const racha = calcularRacha(fechas);
  const multiplicador = multiplicadorRacha(racha);

  // cada vez que se regresa a esta pantalla se vuelve a leer la xp y fechas guardadas
  useFocusEffect(
    useCallback(() => {
      setXp(cargarXp());
      setFechas(cargarFechas());
    }, []),
  );

  function preguntarEntrenamiento() {
    Alert.alert("¿Listo para entrenar? 💪", "¿Dónde vas a entrenar hoy?", [
      { text: "Más tarde", style: "cancel" },
      {
        text: "En casa",
        onPress: () =>
          router.push({
            pathname: "/entrenamiento",
            params: { lugar: "casa" },
          }),
      },
      {
        text: "En el gym",
        onPress: () =>
          router.push({ pathname: "/entrenamiento", params: { lugar: "gym" } }),
      },
    ]);
  }

  // SOLO PARA DEV
  function reiniciarDatos() {
    borrarProgreso();
    setXp(0);
    setFechas([]);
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
        onPress={preguntarEntrenamiento}
        disabled={entrenoHoy}
      >
        <Text style={styles.textoBoton}>
          {entrenoHoy ? "¡Ya entrenaste hoy! 💪" : "Registrar entrenamiento"}
        </Text>
      </Pressable>

      {__DEV__ && ( // variable de expo, para que aparezca solo en pruebas
        <Pressable onPress={reiniciarDatos}>
          <Text style={styles.textoFaltan}>
            🧪 Reiniciar datos (solo pruebas)
          </Text>
        </Pressable>
      )}
    </View>
  );
}
