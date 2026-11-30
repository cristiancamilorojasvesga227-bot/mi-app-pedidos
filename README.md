# Mi App de Pedidos 🍔

Aplicación móvil desarrollada con **React Native + Expo** para el taller
*"View, Text, ThemedView y ThemedText"* del programa **Análisis y Desarrollo de Software (ADSO) – SENA CGMLTI**.

La app muestra una tarjeta de producto (Hamburguesa Clásica, $ 18.000 COP), botones para
sumar/restar unidades y un resumen del pedido que calcula el total en tiempo real.
Se adapta automáticamente al **modo claro / oscuro** del dispositivo.

## Requisitos

- Node.js 20 o superior
- App **Expo Go** en el celular (Android/iOS) o un emulador

## Cómo ejecutar

```bash
cd mi-app-pedidos
npm install
npx expo start
```

Escanea el código QR con Expo Go, o presiona `a` (Android), `w` (web) en la terminal.

## Estructura

```
mi-app-pedidos/
├── src/
│   ├── app/
│   │   ├── _layout.tsx          # Navegación por pestañas (Expo Router)
│   │   ├── index.tsx            # Pantalla de pedido
│   │   └── explore.tsx          # Pantalla "Acerca de"
│   ├── components/
│   │   ├── boton-cantidad.tsx   # Botón + / -
│   │   ├── tarjeta-producto.tsx # Tarjeta del producto
│   │   ├── themed-text.tsx      # Texto que se adapta al tema
│   │   └── themed-view.tsx      # Contenedor que se adapta al tema
│   ├── constants/theme.ts       # Colores modo claro / oscuro
│   ├── hooks/                   # useColorScheme, useTheme
│   └── utils/formato.ts         # Formato de moneda COP
├── assets/                      # Imágenes e íconos
└── package.json                 # Dependencias
```

> Nota: la plantilla actual de Expo (SDK 58) ubica las pantallas en `src/app/` y nombra los
> componentes temáticos `themed-view.tsx` / `themed-text.tsx`, por eso las importaciones son
> `@/components/themed-view` en lugar de `@/components/ThemedView` como aparece en la guía.

## Lista de verificación del taller

- [x] Proyecto creado con Expo y corriendo sin errores
- [x] Estructura limpia dentro de `src/app/`
- [x] Uso de `View` y `Text` (y luego sus equivalentes temáticos)
- [x] Botones de incremento/decremento con `useState`
- [x] Transición a `ThemedView` y `ThemedText` (modo claro/oscuro)
- [x] Total del pedido calculado dinámicamente
