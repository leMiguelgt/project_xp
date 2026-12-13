import { StyleSheet } from "react-native";
import { colores } from "./colores";

// Sombras suaves (boxShadow funciona igual en iOS y Android)
const sombraTarjeta =
  "0 1px 2px rgba(17, 24, 28, 0.04), 0 4px 12px rgba(17, 24, 28, 0.06)";
const sombraBarra = "0 -4px 16px rgba(17, 24, 28, 0.08)";

export const styles = StyleSheet.create({
  // ───────── PANTALLA ─────────
  pantalla: { flex: 1, backgroundColor: colores.fondo },
  container: { paddingHorizontal: 20, paddingBottom: 32, gap: 12 },

  // ───────── ENCABEZADO ─────────
  encabezado: { flexDirection: "row", alignItems: "flex-start", gap: 12 },
  encabezadoTextos: { flex: 1, gap: 4 },
  titulo: {
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.6,
    color: colores.texto,
  },
  subtitulo: { fontSize: 15, color: colores.textoSecundario },
  botonCerrar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colores.fondoBarra,
    alignItems: "center",
    justifyContent: "center",
  },
  textoCerrar: {
    fontSize: 15,
    fontWeight: "700",
    color: colores.textoSecundario,
  },

  // ───────── TÍTULO DE SECCIÓN (con número de paso) ─────────
  seccion: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 20,
  },
  numeroPaso: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colores.texto,
    alignItems: "center",
    justifyContent: "center",
  },
  textoNumeroPaso: { color: colores.blanco, fontSize: 13, fontWeight: "800" },
  tituloSeccion: {
    flex: 1,
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: -0.2,
    color: colores.texto,
  },
  accionSeccion: { fontSize: 15, fontWeight: "600", color: colores.primario },
  etiqueta: {
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    color: colores.textoTerciario,
    marginTop: 4,
  },

  // ───────── LUGAR ─────────
  fila: { flexDirection: "row", gap: 12 },
  tarjetaLugar: {
    flex: 1,
    padding: 16,
    gap: 6,
    borderRadius: 18,
    backgroundColor: colores.blanco,
    borderWidth: 2,
    borderColor: "transparent",
    boxShadow: sombraTarjeta,
  },
  tarjetaLugarActiva: {
    borderColor: colores.primario,
    backgroundColor: colores.primarioSuave,
  },
  iconoLugar: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: colores.fondo,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  iconoLugarActivo: { backgroundColor: colores.blanco },
  emojiLugar: { fontSize: 24 },
  nombreLugar: { fontSize: 17, fontWeight: "700", color: colores.texto },
  descripcionLugar: {
    fontSize: 13,
    lineHeight: 18,
    color: colores.textoSecundario,
  },
  insignia: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colores.primario,
    alignItems: "center",
    justifyContent: "center",
  },
  textoInsignia: { color: colores.blanco, fontSize: 12, fontWeight: "800" },

  // ───────── ATAJOS (fila con scroll horizontal) ─────────
  filaAtajos: { gap: 8, paddingRight: 20 },
  atajo: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: colores.texto,
  },
  textoAtajo: { color: colores.blanco, fontWeight: "700", fontSize: 14 },

  // ───────── CHIPS DE MÚSCULOS ─────────
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: colores.blanco,
    borderWidth: 1.5,
    borderColor: colores.borde,
  },
  chipActivo: {
    backgroundColor: colores.primario,
    borderColor: colores.primario,
  },
  textoChip: { fontSize: 14, fontWeight: "600", color: colores.texto },
  textoChipActivo: { color: colores.blanco },

  // ───────── RECOMENDACIÓN ─────────
  tarjetaRecomendacion: {
    padding: 14,
    gap: 10,
    borderRadius: 14,
    backgroundColor: colores.blanco,
    boxShadow: sombraTarjeta,
  },
  filaRecomendacion: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  textoRecomendacion: { fontSize: 14, fontWeight: "600", color: colores.texto },
  estadoRecomendacion: { fontSize: 13, fontWeight: "700" },
  barraFondo: {
    height: 6,
    borderRadius: 3,
    backgroundColor: colores.fondoBarra,
    overflow: "hidden",
  },
  barraRelleno: { height: "100%", borderRadius: 3 },

  // ───────── LISTA DE EJERCICIOS ─────────
  lista: { gap: 10 },
  ejercicio: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 14,
    borderRadius: 16,
    backgroundColor: colores.blanco,
    borderWidth: 2,
    borderColor: "transparent",
    boxShadow: sombraTarjeta,
  },
  ejercicioMarcado: {
    borderColor: colores.primario,
    backgroundColor: colores.primarioSuave,
  },
  check: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colores.desactivado,
    alignItems: "center",
    justifyContent: "center",
  },
  checkMarcado: {
    backgroundColor: colores.primario,
    borderColor: colores.primario,
  },
  textoCheck: { color: colores.blanco, fontSize: 13, fontWeight: "800" },
  infoEjercicio: { flex: 1, gap: 2 },
  nombreEjercicio: { fontSize: 16, fontWeight: "700", color: colores.texto },
  detalle: { fontSize: 13, color: colores.textoSecundario },

  // ───────── ESTADO VACÍO ─────────
  vacio: {
    alignItems: "center",
    gap: 8,
    paddingVertical: 28,
    paddingHorizontal: 20,
    borderRadius: 16,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: colores.desactivado,
  },
  emojiVacio: { fontSize: 28 },
  textoVacio: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
    color: colores.textoSecundario,
  },

  // ───────── BARRA INFERIOR FIJA ─────────
  barraInferior: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    paddingTop: 14,
    paddingHorizontal: 20,
    backgroundColor: colores.blanco,
    boxShadow: sombraBarra,
  },
  resumen: { flex: 1, gap: 2 },
  resumenTitulo: { fontSize: 16, fontWeight: "700", color: colores.texto },
  resumenDetalle: { fontSize: 13, color: colores.textoSecundario },
  boton: {
    backgroundColor: colores.primario,
    paddingVertical: 15,
    paddingHorizontal: 28,
    borderRadius: 14,
  },
  botonDesactivado: { backgroundColor: colores.desactivado },
  textoBoton: {
    color: colores.blanco,
    fontWeight: "700",
    fontSize: 16,
    letterSpacing: 0.2,
  },

  // Respuesta visual al tocar cualquier botón
  presionado: { opacity: 0.7, transform: [{ scale: 0.98 }] },
});
