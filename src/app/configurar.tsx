import { router } from "expo-router";
import { useState } from "react";
import { Platform, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  ATAJOS,
  filtrarEjercicios,
  MUSCULOS,
  recomendacion,
  type Lugar,
  type Musculo,
} from "@/lib/catalogo";
import { colores } from "@/styles/colores";
import { styles } from "@/styles/configurar";

const LISTA_MUSCULOS = Object.keys(MUSCULOS) as Musculo[];

const LUGARES: {
  id: Lugar;
  icono: string;
  nombre: string;
  descripcion: string;
}[] = [
  {
    id: "casa",
    icono: "🏠",
    nombre: "Casa",
    descripcion: "Sin equipo o con lo básico",
  },
  {
    id: "gym",
    icono: "🏋️",
    nombre: "Gym",
    descripcion: "Máquinas, barras y pesas",
  },
];

const MINUTOS_POR_SERIE = 2; // aproximado, incluye el descanso

// Si el valor está en la lista lo quita; si no está, lo agrega
function alternar<T>(lista: T[], valor: T): T[] {
  return lista.includes(valor)
    ? lista.filter((v) => v !== valor)
    : [...lista, valor];
}

export default function Configurar() {
  const insets = useSafeAreaInsets(); // espacio de la muesca y la barra de inicio del celular
  const [lugar, setLugar] = useState<Lugar>("casa");
  const [musculos, setMusculos] = useState<Musculo[]>([]);
  const [elegidos, setElegidos] = useState<string[]>([]);

  const disponibles = filtrarEjercicios(lugar, musculos);
  // Solo cuentan los elegidos que siguen disponibles (si quitas un músculo, se van sus ejercicios)
  const seleccionados = elegidos.filter((id) =>
    disponibles.some((e) => e.id === id),
  );
  const cantidad = seleccionados.length;
  const { min, max } = recomendacion(musculos);

  const totalSeries = disponibles
    .filter((e) => seleccionados.includes(e.id))
    .reduce((suma, e) => suma + e.series, 0);
  const minutos = totalSeries * MINUTOS_POR_SERIE;

  // Estado de la recomendación: define color y mensaje
  const estado =
    cantidad === 0
      ? "vacio"
      : cantidad < min
        ? "pocos"
        : cantidad > max
          ? "muchos"
          : "ideal";
  const RECOMENDACION = {
    vacio: { color: colores.textoTerciario, mensaje: "Elige tus ejercicios" },
    pocos: {
      color: colores.advertencia,
      mensaje: `Puedes agregar ${min - cantidad} más`,
    },
    ideal: { color: colores.exito, mensaje: "¡Cantidad ideal!" },
    muchos: { color: colores.peligro, mensaje: "Puede fatigar el músculo" },
  }[estado];
  const porcentaje = max > 0 ? Math.min(cantidad / max, 1) * 100 : 0;

  function comenzar() {
    router.replace({
      pathname: "/entrenamiento",
      params: { ejercicios: seleccionados.join(",") },
    });
  }

  return (
    <View style={styles.pantalla}>
      <ScrollView
        contentContainerStyle={[
          styles.container,
          // En iOS el modal ya deja espacio arriba; en Android ocupa toda la pantalla
          { paddingTop: Platform.OS === "ios" ? 24 : insets.top + 16 },
        ]}
      >
        {/* ENCABEZADO */}
        <View style={styles.encabezado}>
          <View style={styles.encabezadoTextos}>
            <Text style={styles.titulo}>Nuevo entrenamiento</Text>
            <Text style={styles.subtitulo}>
              Elige dónde y qué vas a entrenar hoy
            </Text>
          </View>
          <Pressable
            style={styles.botonCerrar}
            onPress={() => router.back()}
            hitSlop={8}
          >
            <Text style={styles.textoCerrar}>✕</Text>
          </Pressable>
        </View>

        {/* 1. LUGAR */}
        <TituloSeccion numero={1} titulo="Lugar" />
        <View style={styles.fila}>
          {LUGARES.map((l) => {
            const activo = lugar === l.id;
            return (
              <Pressable
                key={l.id}
                style={({ pressed }) => [
                  styles.tarjetaLugar,
                  activo && styles.tarjetaLugarActiva,
                  pressed && styles.presionado,
                ]}
                onPress={() => setLugar(l.id)}
              >
                <View
                  style={[styles.iconoLugar, activo && styles.iconoLugarActivo]}
                >
                  <Text style={styles.emojiLugar}>{l.icono}</Text>
                </View>
                <Text style={styles.nombreLugar}>{l.nombre}</Text>
                <Text style={styles.descripcionLugar}>{l.descripcion}</Text>
                {activo && (
                  <View style={styles.insignia}>
                    <Text style={styles.textoInsignia}>✓</Text>
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>

        {/* 2. MÚSCULOS */}
        <TituloSeccion
          numero={2}
          titulo="Músculos"
          accion={
            musculos.length > 0
              ? { texto: "Limpiar", onPress: () => setMusculos([]) }
              : undefined
          }
        />
        <Text style={styles.etiqueta}>Atajos</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filaAtajos}
        >
          {ATAJOS.map((a) => (
            <Pressable
              key={a.nombre}
              style={({ pressed }) => [
                styles.atajo,
                pressed && styles.presionado,
              ]}
              onPress={() => setMusculos(a.musculos)}
            >
              <Text style={styles.textoAtajo}>⚡ {a.nombre}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <Text style={styles.etiqueta}>O elige uno por uno</Text>
        <View style={styles.chips}>
          {LISTA_MUSCULOS.map((m) => {
            const activo = musculos.includes(m);
            return (
              <Pressable
                key={m}
                style={({ pressed }) => [
                  styles.chip,
                  activo && styles.chipActivo,
                  pressed && styles.presionado,
                ]}
                onPress={() => setMusculos(alternar(musculos, m))}
              >
                <Text
                  style={[styles.textoChip, activo && styles.textoChipActivo]}
                >
                  {activo ? "✓ " : ""}
                  {MUSCULOS[m].nombre}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* 3. EJERCICIOS */}
        {musculos.length > 0 && (
          <>
            <TituloSeccion numero={3} titulo="Ejercicios" />

            <View style={styles.tarjetaRecomendacion}>
              <View style={styles.filaRecomendacion}>
                <Text style={styles.textoRecomendacion}>
                  {cantidad} de {min}–{max} recomendados
                </Text>
                <Text
                  style={[
                    styles.estadoRecomendacion,
                    { color: RECOMENDACION.color },
                  ]}
                >
                  {RECOMENDACION.mensaje}
                </Text>
              </View>
              <View style={styles.barraFondo}>
                <View
                  style={[
                    styles.barraRelleno,
                    {
                      width: `${porcentaje}%`,
                      backgroundColor: RECOMENDACION.color,
                    },
                  ]}
                />
              </View>
            </View>

            {disponibles.length === 0 ? (
              <View style={styles.vacio}>
                <Text style={styles.emojiVacio}>🔍</Text>
                <Text style={styles.textoVacio}>
                  Aún no hay ejercicios de estos músculos para{" "}
                  {lugar === "casa" ? "casa" : "el gym"}.
                </Text>
              </View>
            ) : (
              <View style={styles.lista}>
                {disponibles.map((e) => {
                  const orden = seleccionados.indexOf(e.id) + 1; // 0 si no está elegido
                  const marcado = orden > 0;
                  return (
                    <Pressable
                      key={e.id}
                      style={({ pressed }) => [
                        styles.ejercicio,
                        marcado && styles.ejercicioMarcado,
                        pressed && styles.presionado,
                      ]}
                      onPress={() => setElegidos(alternar(elegidos, e.id))}
                    >
                      {/* El círculo muestra el orden en que se hará el ejercicio */}
                      <View
                        style={[styles.check, marcado && styles.checkMarcado]}
                      >
                        {marcado && (
                          <Text style={styles.textoCheck}>{orden}</Text>
                        )}
                      </View>
                      <View style={styles.infoEjercicio}>
                        <Text style={styles.nombreEjercicio}>{e.nombre}</Text>
                        <Text style={styles.detalle}>
                          {MUSCULOS[e.musculoPrincipal].nombre} · {e.series}{" "}
                          series × {e.repeticiones}
                        </Text>
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            )}
          </>
        )}
      </ScrollView>

      {/* BARRA INFERIOR FIJA: siempre visible aunque hagas scroll */}
      <View
        style={[styles.barraInferior, { paddingBottom: insets.bottom + 14 }]}
      >
        <View style={styles.resumen}>
          <Text style={styles.resumenTitulo}>
            {cantidad} {cantidad === 1 ? "ejercicio" : "ejercicios"}
          </Text>
          <Text style={styles.resumenDetalle}>
            {cantidad > 0
              ? `≈ ${minutos} min · ${totalSeries} series`
              : "Elige al menos uno"}
          </Text>
        </View>
        <Pressable
          style={({ pressed }) => [
            styles.boton,
            cantidad === 0 && styles.botonDesactivado,
            pressed && styles.presionado,
          ]}
          disabled={cantidad === 0}
          onPress={comenzar}
        >
          <Text style={styles.textoBoton}>Comenzar</Text>
        </Pressable>
      </View>
    </View>
  );
}

// Título de cada paso: círculo con número + texto + acción opcional a la derecha
function TituloSeccion({
  numero,
  titulo,
  accion,
}: {
  numero: number;
  titulo: string;
  accion?: { texto: string; onPress: () => void };
}) {
  return (
    <View style={styles.seccion}>
      <View style={styles.numeroPaso}>
        <Text style={styles.textoNumeroPaso}>{numero}</Text>
      </View>
      <Text style={styles.tituloSeccion}>{titulo}</Text>
      {accion && (
        <Pressable onPress={accion.onPress} hitSlop={8}>
          <Text style={styles.accionSeccion}>{accion.texto}</Text>
        </Pressable>
      )}
    </View>
  );
}
