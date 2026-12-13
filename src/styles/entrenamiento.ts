import { StyleSheet } from "react-native";
import { colores } from "./colores";

export const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 80, gap: 16 },
  timer: { fontSize: 64, fontWeight: "bold", textAlign: "center" },
  titulo: { fontSize: 22, fontWeight: "bold" },
  lista: { flex: 1 },
  ejercicio: {
    backgroundColor: colores.blanco,
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  nombreEjercicio: { fontSize: 16, fontWeight: "bold" },
  detalle: { color: colores.textoSecundario },
  boton: {
    backgroundColor: colores.primario,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  textoBoton: { color: colores.blanco, fontWeight: "bold", fontSize: 16 },
});
