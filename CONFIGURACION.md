# 📱 Guía de Configuración Rápida - GarageMeet Mobile

## 🚀 Pasos para Ejecutar la App

### 1. Instalar Expo Go en tu dispositivo
- **Android:** [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
- **iOS:** [App Store](https://apps.apple.com/app/expo-go/id982107779)

### 2. Configurar la API
Edita el archivo: `GarageMeetMobile/src/config/api.ts`

```typescript
export const API_CONFIG = {
  // Para dispositivos físicos en la misma red:
  BASE_URL: 'http://TU_IP_LOCAL:8000/api',  // Ej: http://192.168.1.100:8000/api
  
  // Para producción:
  // BASE_URL: 'https://tu-dominio.com/api',
  
  TIMEOUT: 10000,
};
```

### 3. Obtener tu IP Local
En PowerShell ejecuta:
```powershell
ipconfig
```
Busca tu dirección IPv4 (ej: 192.168.1.100)

### 4. Ejecutar la App

**Opción A: Script automático**
1. Ejecuta el archivo: `start-mobile-app.bat`

**Opción B: Manual**
1. Abre PowerShell en la carpeta del proyecto
2. Ejecuta:
   ```powershell
   cd "GarageMeet-Mobile-App\GarageMeetMobile"
   npm start
   ```

### 5. Conectar tu dispositivo
1. Asegúrate de estar en la misma red WiFi
2. Abre Expo Go en tu dispositivo
3. Escanea el código QR que aparece en la terminal
4. ¡La app se cargará automáticamente!

## 🔧 Solución de Problemas

### ❌ Error: Cannot connect to Metro
- Verifica que tu dispositivo y PC estén en la misma red WiFi
- Usa la IP local en lugar de localhost en la configuración

### ❌ Error: Network request failed
- Verifica que el backend Laravel esté ejecutándose
- Comprueba la URL en `src/config/api.ts`
- Asegúrate de que el puerto 8000 esté abierto

### ❌ App no carga
- Reinicia el servidor: Ctrl+C y luego `npm start`
- Limpia la caché: `npm start --clear`
- Verifica que todas las dependencias estén instaladas

## 📱 Funcionalidades de la App

✅ **Búsqueda de talleres** por ciudad/estado
✅ **Información completa** de cada taller
✅ **Agendamiento de citas** con formulario validado
✅ **Enlaces directos** a Google Maps y teléfono
✅ **Diseño responsive** optimizado para móviles
✅ **Validación en tiempo real** de formularios
✅ **Estados de carga** y mensajes de error
✅ **Interfaz moderna** con Material Design

## 🎯 Próximos Pasos

1. **Personalizar el diseño** según tus preferencias
2. **Agregar autenticación** de usuarios (opcional)
3. **Implementar notificaciones push** para confirmaciones
4. **Añadir geolocalización** para talleres cercanos
5. **Publicar en las tiendas** cuando esté listo

---

**¡Tu app móvil GarageMeet está lista para usar! 🚗📱**
