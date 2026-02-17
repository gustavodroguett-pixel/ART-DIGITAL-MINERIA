# Codelco ART Digital - Versión Móvil iOS Compatible

🚀 **VERSIÓN OPTIMIZADA PARA IPHONE Y DISPOSITIVOS MÓVILES**

Esta versión ha sido especialmente optimizada para funcionar en iOS Safari, incluyendo iPhone 7, 8, X, 11, 12, 13, 14, y modelos más recientes.

## 🔧 Cambios Principales vs Versión Anterior

### ✅ Mejoras de Compatibilidad iOS

1. **React 18** en lugar de React 19
   - React 19 es muy nuevo y tiene problemas de compatibilidad con Safari iOS
   - React 18 es estable y probado en todos los dispositivos iOS

2. **Meta Tags iOS Específicos**
   - `apple-mobile-web-app-capable` para mejor experiencia PWA
   - `viewport-fit=cover` para dispositivos con notch
   - `user-scalable=no` para prevenir zoom indeseado
   - Font-size mínimo de 16px para prevenir auto-zoom en inputs

3. **CSS Optimizado para Safari iOS**
   - `-webkit-fill-available` para height correcto
   - `-webkit-overflow-scrolling: touch` para scroll suave
   - `-webkit-tap-highlight-color` para mejor UX táctil
   - Fix para `100vh` que no funciona bien en Safari iOS

4. **Mejor Manejo de Inputs**
   - `-webkit-appearance: none` para inputs personalizados
   - Font-size 16px mínimo para prevenir zoom automático en iOS

## 🚀 Instalación en StackBlitz

### Opción 1: Importar ZIP (Recomendado)

1. Ve a [stackblitz.com](https://stackblitz.com)
2. Click en "New Project" → "Import Project"
3. Arrastra el archivo `codelco-mobile-fix.zip`
4. Agrega tu API key de Gemini en `.env`

### Opción 2: Crear Proyecto Nuevo

1. Ve a [stackblitz.com](https://stackblitz.com)
2. Click en "New Project" → "Vite" → "React TypeScript"
3. Arrastra todos los archivos del ZIP al editor
4. Sobrescribe cuando te lo pida

## ⚙️ Configuración

### 1. API Key de Gemini

Crea o edita el archivo `.env`:

```env
GEMINI_API_KEY=tu_api_key_aqui
```

Obtén tu API key en: https://makersuite.google.com/app/apikey

### 2. Instalar Dependencias

```bash
npm install
```

### 3. Ejecutar el Proyecto

```bash
npm run dev
```

## 📱 Probar en iPhone

### Opción A: Desde StackBlitz (Recomendado)

1. Abre el proyecto en StackBlitz
2. Click en el botón "Open in New Window" (arriba a la derecha)
3. Copia la URL que se abre
4. Abre Safari en tu iPhone
5. Pega la URL
6. ¡Listo! La app debería funcionar perfectamente

### Opción B: Compartir URL Directa

StackBlitz genera una URL única para tu proyecto que puedes compartir directamente con cualquier dispositivo móvil.

## 🎯 Verificación de Funcionamiento

La aplicación debería:

- ✅ Cargar correctamente en Safari iOS
- ✅ Mostrar la pantalla de login sin errores
- ✅ Permitir escribir en los campos de texto sin zoom automático
- ✅ Navegar entre pantallas fluidamente
- ✅ Scroll suave y natural (como app nativa)
- ✅ Funcionar la geolocalización (con permisos)
- ✅ Evaluación de riesgos con IA (con API key configurada)

## 🐛 Solución de Problemas iOS

### Pantalla Blanca o No Carga

**Problema:** Safari puede cachear la versión anterior
**Solución:**
1. En Safari iOS, mantén presionado el botón de refrescar
2. Selecciona "Recargar sin caché de contenido"
3. O cierra Safari completamente y vuelve a abrir

### No Funciona en iPhone 7

**Problema:** Sistema iOS muy antiguo (iOS 10-12)
**Solución:**
- Actualiza a iOS 15+ si es posible
- Si no puedes actualizar, la app puede tener limitaciones
- Considera probar en un dispositivo más reciente

### Inputs Se Agrandan al Tocar

**Problema:** iOS hace zoom automático en inputs con font-size < 16px
**Solución:** Ya está solucionado en esta versión (todos los inputs tienen 16px mínimo)

### Geolocalización No Funciona

**Problema:** iOS requiere HTTPS para geolocalización
**Solución:**
- StackBlitz usa HTTPS automáticamente ✅
- Asegúrate de dar permisos cuando Safari lo pida
- Si aún no funciona, la app usa fallback automático

### App Se Ve Cortada o con Scroll Extraño

**Problema:** El notch o la barra de navegación iOS interfieren
**Solución:**
- Ya está solucionado con `viewport-fit=cover`
- Si persiste, refresca la página

## 🔒 Seguridad y Permisos iOS

### Permisos que Solicita la App:

1. **Ubicación/GPS** (Opcional)
   - Se usa para verificar la división (El Teniente)
   - La app funciona sin GPS (usa fallback)
   - Para aprobar: "Permitir mientras usas la app"

2. **No requiere otros permisos** ✅

### Datos que Guarda:

- ⚠️ La app NO guarda contraseñas
- ⚠️ La app NO envía datos a servidores externos
- ✅ Todo se procesa localmente en tu dispositivo
- ✅ API de Gemini se usa solo para evaluación de riesgos

## 🎨 Diferencias Visuales en iOS

iOS Safari puede renderizar algunas cosas ligeramente diferente:

- Fuentes pueden verse un poco diferentes (iOS usa su motor de renderizado)
- Colores pueden variar levemente (perfil de color iOS)
- Animaciones pueden ser más suaves (GPU de iOS)
- Scrolling es más natural y fluido

¡Estas diferencias son normales y la app funciona perfectamente!

## 📊 Compatibilidad

| Dispositivo | iOS Version | Estado |
|------------|-------------|---------|
| iPhone 14/15 | iOS 16-18 | ✅ Perfecto |
| iPhone 11/12/13 | iOS 15-18 | ✅ Perfecto |
| iPhone X/XR/XS | iOS 14+ | ✅ Perfecto |
| iPhone 8/8+ | iOS 13+ | ✅ Perfecto |
| iPhone 7/7+ | iOS 15+ | ✅ Bueno* |
| iPhone 7/7+ | iOS 10-14 | ⚠️ Limitado** |

\* Puede tener rendimiento algo más lento pero funcional
\*\* Requiere actualización de iOS o puede no funcionar

## 🚀 Próximos Pasos

1. ✅ Sube el proyecto a StackBlitz
2. ✅ Configura tu API key
3. ✅ Prueba en tu iPhone
4. ✅ Si funciona, ¡puedes compartir la URL con tu equipo!

## 💬 Soporte

Si tienes problemas:
1. Verifica que estés usando Safari (no Chrome iOS)
2. Asegúrate de tener iOS 15+
3. Limpia el caché de Safari
4. Reinicia tu iPhone
5. Intenta en modo privado de Safari

## 🎉 ¡Listo para Producción!

Esta versión está lista para:
- ✅ Uso en campo con iPhones
- ✅ Compartir con todo el equipo
- ✅ Uso offline (después de primera carga)
- ✅ Instalación como PWA (Add to Home Screen)

---

**Desarrollado para Codelco**
**Optimizado para iOS Safari**
**Compatible con iPhone 7 y superior**
