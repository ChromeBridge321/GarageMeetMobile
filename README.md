# GarageMeet Mobile App 📱

Una aplicación móvil React Native con Expo para buscar talleres mecánicos y agendar citas.

## 🚀 Características

- **Búsqueda de talleres** por ciudad y estado
- **Información detallada** de cada taller (contacto, ubicación, etc.)
- **Agendamiento de citas** con formulario completo
- **Enlaces directos** a Google Maps y contacto telefónico
- **Diseño responsivo** optimizado para móviles
- **Interfaz moderna** con Material Design (React Native Paper)

## 🛠️ Tecnologías

- **React Native** con Expo
- **TypeScript** para tipado estático
- **React Native Paper** para UI components
- **Axios** para llamadas a la API
- **React Native Safe Area Context** para manejo de áreas seguras

## 📋 Prerrequisitos

- Node.js (versión 16 o superior)
- npm o yarn
- Expo CLI: `npm install -g @expo/cli`
- Expo Go app en tu dispositivo móvil

## 🔧 Instalación

1. **Navega al directorio del proyecto:**
   ```bash
   cd GarageMeet-Mobile-App/GarageMeetMobile
   ```

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

3. **Configura la URL de la API:**
   - Edita el archivo `src/config/api.ts`
   - Cambia `BASE_URL` por la URL de tu servidor backend

## 🚀 Ejecución

1. **Inicia el servidor de desarrollo:**
   ```bash
   npm start
   ```

2. **Escanea el código QR** con la app Expo Go en tu dispositivo

3. **O ejecuta en simulador:**
   ```bash
   npm run android  # Para Android
   npm run ios      # Para iOS (solo en macOS)
   ```

## 📱 Uso de la Aplicación

### Búsqueda de Talleres
1. Abre la aplicación
2. Escribe el nombre de una ciudad o estado en el buscador
3. Selecciona la ubicación deseada de los resultados
4. La app mostrará todos los talleres disponibles en esa zona

### Agendar Cita
1. Encuentra el taller deseado en los resultados
2. Presiona el botón "Agendar Cita"
3. Completa el formulario con:
   - Nombre completo
   - Correo electrónico
   - Teléfono
   - Descripción del servicio
4. Presiona "Agendar Cita" para enviar la solicitud

### Contactar Taller
- **Llamar:** Toca el icono de teléfono o el número
- **Email:** Toca el icono de correo
- **Mapa:** Presiona el botón "Mapa" para abrir Google Maps

## 🔧 Configuración de API

### Desarrollo Local
```typescript
BASE_URL: 'http://localhost:8000/api'
```

### Dispositivo Físico (mismo WiFi)
```typescript
BASE_URL: 'http://TU_IP_LOCAL:8000/api'  // ej: http://192.168.1.100:8000/api
```

### Producción
```typescript
BASE_URL: 'https://tu-dominio.com/api'
```

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── CitySearch.tsx      # Componente de búsqueda de ciudades
│   ├── MechanicalCard.tsx  # Tarjeta de taller mecánico
│   └── AppointmentModal.tsx # Modal para agendar citas
├── screens/            # Pantallas principales
│   └── SearchScreen.tsx    # Pantalla principal de búsqueda
├── services/           # Servicios de API
│   └── api.ts             # Cliente de API con Axios
├── types/              # Definiciones de TypeScript
│   └── index.ts           # Interfaces y tipos
└── config/             # Configuración
    └── api.ts             # Configuración de API
```

## 🎨 Personalización

### Colores del Tema
Edita `App.tsx` para cambiar los colores:

```typescript
const theme = {
  colors: {
    primary: '#e74c3c',     // Color principal (rojo)
    secondary: '#2c3e50',   // Color secundario (azul oscuro)
    surface: '#ffffff',     // Fondo de tarjetas
    background: '#f5f5f5',  // Fondo general
  },
};
```

### Estilos
Cada componente tiene sus propios estilos definidos con `StyleSheet.create()`.

## 🔍 API Endpoints Utilizados

La aplicación consume los siguientes endpoints:

- `GET /api/cities/search?query={query}` - Buscar ciudades
- `GET /api/mechanical-workshops/by-city?states_id={id}&cities_id={id}` - Talleres por ciudad
- `POST /api/appointments` - Crear cita

## 📱 Compatibilidad

- **iOS:** 11.0+
- **Android:** API 21+ (Android 5.0+)
- **Expo SDK:** 53.x

## 🚨 Solución de Problemas

### Error de conexión a la API
1. Verifica que el backend esté ejecutándose
2. Revisa la URL en `src/config/api.ts`
3. Para dispositivos físicos, usa tu IP local en lugar de localhost

### Problemas con Expo Go
1. Asegúrate de estar en la misma red WiFi
2. Reinicia el servidor con `npm start --clear`
3. Verifica que Expo Go esté actualizado

### Errores de tipado
- Ejecuta `npm run start --clear` para limpiar la caché
- Verifica que todas las dependencias estén instaladas

## 🔄 Actualización de Dependencias

```bash
npx expo install --fix  # Actualiza dependencias de Expo
npm update              # Actualiza otras dependencias
```

## 📄 Licencia

Este proyecto es parte del sistema GarageMeet.

---

**¡Listo para conectar clientes con talleres mecánicos! 🚗🔧**
