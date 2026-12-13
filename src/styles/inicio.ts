import { StyleSheet } from "react-native";
import { colores } from "./colores";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  rango: { fontSize: 32, fontWeight: "bold" },
  boton: {
    backgroundColor: colores.primario,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  textoBoton: { color: "white", fontWeight: "bold" },
  // estilos del rango
  filaRango: { flexDirection: "row", alignItems: "center", gap: 8 },
  icono: { fontSize: 36 },
  // estilos barra de progreso
  barraFondo: {
    width: 250,
    height: 14,
    backgroundColor: colores.fondoBarra,
    borderRadius: 7,
    overflow: "hidden",
  },
  barraRelleno: { height: "100%", borderRadius: 7 },
  textoFaltan: { color: colores.textoSecundario, fontSize: 14 },
  botonDesactivado: { backgroundColor: colores.textoSecundario },
});
