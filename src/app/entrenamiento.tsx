import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { formatearTiempo, registrarEntrenamiento } from "@/lib/entrenamiento";
import { RUTINAS, type Lugar } from "@/lib/rutinas";
import { styles } from "@/styles/entrenamiento";

export default function Entrenamiento() {
  const { lugar } = useLocalSearchParams<{ lugar: Lugar }>(); // lee los datos y se mandan a la pantalla neterior
  const rutina = RUTINAS[lugar ?? "casa"];

  const [inicio] = useState(() => Date.now()); // momento que empezo
  const [segundos, setSegundos] = useState(0);

  // timer que calcula cuanto tiempo ha pasado
  useEffect(() => {
    const intervalo = setInterval(() => {
      setSegundos(Math.floor((Date.now() - inicio) / 1000));
    }, 1000);
    return () => clearInterval(intervalo); // se apaga al salir de la pantalla
  }, [inicio]);

  function terminar() {
    const xpGanada = registrarEntrenamiento();
    Alert.alert(
      "¡Entrenamiento terminado! 💪",
      `Duración: ${formatearTiempo(segundos)}\n Ganaste ${xpGanada} XP`,
      [{ text: "Genial", onPress: () => router.back() }], // regresa a la pantalla anterior
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.timer}>{formatearTiempo(segundos)}</Text>
      <Text style={styles.titulo}>{rutina.titulo}</Text>

      <ScrollView style={styles.lista}>
        {rutina.ejercicios.map(
          // dibujar los entrenamientos en la view
          (ejercicio) => (
            <View key={ejercicio.nombre} style={styles.ejercicio}>
              <Text style={styles.nombreEjercicio}>{ejercicio.nombre}</Text>
              <Text style={styles.detalle}>
                {ejercicio.series} series x {ejercicio.repeticiones}
              </Text>
            </View>
          ),
        )}
      </ScrollView>

      <Pressable style={styles.boton} onPress={terminar}>
        <Text style={styles.textoBoton}>Terminar entrenamiento</Text>
      </Pressable>
    </View>
  );
}
