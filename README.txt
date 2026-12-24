AHORROCLARO — PAQUETE PWA

CONTENIDO
- index.html: aplicación principal
- manifest.webmanifest: identidad e instalación PWA
- sw.js: caché y soporte offline
- icons/: iconos para Android y otros dispositivos

PUBLICACIÓN
1. Sube TODO el contenido de esta carpeta a un hosting estático con HTTPS.
2. La página principal debe quedar en la raíz como https://TU-DOMINIO/ (index.html).
3. Abre esa dirección con Chrome en Android.
4. Usa el menú ⋮ > Instalar aplicación (o el botón Instalar de AhorroClaro).

IMPORTANTE
- No se puede instalar desde el archivo HTML local ni desde una ruta content://.
- El primer acceso debe ser con internet para descargar los recursos y activar el caché.
- Los datos se guardan localmente en el navegador/dispositivo. No se sincronizan entre dispositivos.
- Antes de borrar datos del navegador o cambiar de dispositivo, exporta un respaldo JSON desde Datos.
- Tailwind se carga desde el CDN de Google; el Service Worker intenta guardarlo para usos posteriores sin conexión.
