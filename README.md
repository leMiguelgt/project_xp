# Project XP

App móvil de entrenamiento gamificada: cada entrenamiento da XP, la XP sube de rango y nivel, y los usuarios compiten y encuentran compañeros de entrenamiento.

Hecha con [Expo](https://expo.dev) (React Native + TypeScript) y [Expo Router](https://docs.expo.dev/router/introduction).

## Preparar el entorno

Node.js está instalado con **nvm**. Si `node -v` no responde en una terminal nueva, cárgalo primero:

```bash
source ~/.nvm/nvm.sh
```

Instalar las dependencias (la primera vez o después de clonar el repo):

```bash
npm install
```

## Correr la app

```bash
npx expo start
```

1. En el celular, abre **Expo Go** con la misma cuenta de Expo que en la compu (`npx expo login`; para confirmar, `npx expo whoami`).
2. Escanea el código QR.
3. La compu y el celular deben estar en la misma red WiFi. Si no conecta, usa `npx expo start --tunnel`.

Los cambios se ven en el celular al guardar el archivo. Para detener el servidor, `Ctrl + C`.

## Revisar el código

Corre estos dos comandos antes de cada commit. Si no imprimen nada, el código está limpio.

| Comando | Qué revisa |
|---|---|
| `npx tsc --noEmit` | **TypeScript**: que los tipos cuadren (que no uses algo que no existe o con el tipo equivocado). |
| `npx expo lint` | **ESLint**: errores comunes y malas prácticas (imports sin usar, reglas de React, código inalcanzable). |

ESLint y sus reglas (`eslint`, `eslint-config-expo`) son `devDependencies`: solo se usan al programar y no van dentro de la app.

Extensiones de VS Code recomendadas:

- **ESLint** (`dbaeumer.vscode-eslint`): marca los avisos mientras escribes.
- **Prettier** (`esbenp.prettier-vscode`): acomoda la indentación al guardar.
- **Expo Tools** (`expo.vscode-expo-tools`).

## Instalar paquetes

Usa siempre `npx expo install`, no `npm install <paquete>`. Así se instala la versión compatible con el SDK de Expo:

```bash
npx expo install <paquete>
```

Si algo no cuadra con las versiones:

```bash
npx expo-doctor          # diagnostica problemas de dependencias y configuración
npx expo install --fix   # corrige versiones incompatibles
```

## Guardar cambios en git

```bash
git add .
git commit -m "qué hiciste"
git push
```

## Estructura

```
src/
  app/       Pantallas. Cada archivo es una pantalla; _layout.tsx define la navegación.
  lib/       Lógica de la app (xp.ts: rangos, niveles y progreso).
  styles/    Estilos separados por pantalla y colores compartidos (colores.ts).
```

Solo las pantallas van en `src/app/`. Cualquier otro archivo que se ponga ahí, Expo lo trata como una ruta.
