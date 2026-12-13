import { useState } from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";
import { obtenerRango, obtenerProgreso, XP_POR_ENTRENAMIENTO } from "@/lib/xp";

export default function Index() {
  const [xp, setXp] = useState(0); // guarda la XP cada vez que se cambia y se dibuja
  const rango = obtenerRango(xp); // se utiliza la funcion para saber en que rango se encuentra
  const progreso = obtenerProgreso(xp);

  return (
    <View style={styles.container}>
      <View style={styles.filaRango}> 
        <Text style={styles.icono}>{rango.icono}</Text>
        <Text style={[styles.rango, { color: rango.color }]}>
          {rango.nombre} {rango.nivel}
        </Text>
      </View>
      <Text>{xp} XP</Text>
      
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
          ? `Faltan ${progreso.faltan} XP para ${progreso.siguiente.nombre} ${progreso.siguiente.nivel}`
          : "¡Rango máximo!"}
      </Text>

      <Pressable
        style={styles.boton}
        onPress={() => setXp(xp + XP_POR_ENTRENAMIENTO)}
      >
        <Text style={styles.textoBoton}>Registrar entrenamiento</Text>  
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  rango: { fontSize: 32, fontWeight: "bold"},
  boton: {
    backgroundColor: "#208AEF",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  textoBoton: { color: "white", fontWeight: "bold"},
  // estilos del rango
  filaRango: { flexDirection: "row", alignItems: "center", gap: 8},
  icono: { fontSize: 36 },
  // estilos barra de progreso
  barraFondo: {
    width: 250,
    height: 14,
    backgroundColor: "#E0E1E6",
    borderRadius: 7,
    overflow: "hidden",
  },
  barraRelleno: { height: "100%", borderRadius: 7 },
  textoFaltan: { color: "#60646C", fontSize: 14 },  
});
