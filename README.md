# JAVOO studio · Diseño e impresión 3D

## Visor 3D

Abre index.html y selecciona o arrastra un STL binario o ASCII de hasta 40 MB. El visor procesa el archivo en el dispositivo sin enviarlo ni guardarlo. Requiere WebGL 2.

## Mantenimiento

El sitio incluye el visor compilado y las fuentes Outfit y Allura en vendor, junto con sus licencias. Para modificar script.js, instala Node.js con npm y ejecuta:

    npm install
    npm run build

Incluye vendor/visor.js al publicar los cambios.
