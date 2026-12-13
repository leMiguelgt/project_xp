import { useState } from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";
import { obtenerRango, XP_POR_ENTRENAMIENTO } from "@/lib/xp";

export default function Index() {
  const [xp, setXp] = useState(0); // guarda la XP cada vez que se cambia y se dibuja
  const rango = obtenerRango(xp); // se utiliza la funcion para saber en que rango se encuentra

  return (
    <View style={styles.container}>
      <View style={styles.filaRango}> 
        <Text style={styles.icono}>{rango.icono}</Text>
        <Text style={[styles.rango, { color: rango.color }]}>{rango.nombre}</Text>
      </View>
      <Text>{xp} XP</Text>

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
  filaRango: { flexDirection: "row", alignItems: "center", gap: 8},
  icono: { fontSize: 36 },
});
