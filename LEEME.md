# Portafolio web de Diana Mapura

## Publicarlo gratis en GitHub Pages
1. Crea una cuenta en https://github.com. El nombre de usuario será parte de la dirección, por ejemplo `dicatoma`.
2. Arriba a la derecha, abre el menú **+** y elige **New repository**. Nombre: `tu-usuario.github.io`, todo en minúscula. Déjalo en **Public**, activa **Add README** y presiona **Create repository**.
3. En el repositorio, abre **Add file > Upload files**. Abre esta carpeta en tu computador, selecciona todo lo que hay adentro (no la carpeta misma) y arrástralo. `index.html` debe quedar en la primera página del repositorio, no dentro de otra carpeta.
4. Presiona **Commit changes** (guarda directamente en la rama `main`).
5. Entra a **Settings > Pages**. En **Source** elige **Deploy from a branch**, rama **main**, carpeta **/(root)**, y presiona **Save**.
6. La página queda en `https://tu-usuario.github.io`. Puede tardar hasta 10 minutos.

Para actualizarla, repite el paso 3 con los archivos que cambiaron: reemplazan a los anteriores.
Límites por el navegador: 100 archivos por carga y 25 MB por archivo.

## Cambiar cosas
- **Logos de la trayectoria:** carpeta `logos/`.
- **Proyectos, videos y trayectoria:** `proyectos.js`. Cada renglón es un elemento, con su texto en español y en inglés.
- **Videos:** guarda el `.mp4` en una carpeta `videos/`, o usa el código de un video de YouTube. Sin videos en la lista, la sección no aparece.
- **Textos:** `index.html`. El español está a la vista y el inglés en `data-en="..."`.
- **Colores y letras:** las primeras líneas de `estilos.css`.
- **Animaciones:** `animaciones.js`.
