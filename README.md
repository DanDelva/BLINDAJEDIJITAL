# Blindaje digital

Juego de ciberseguridad en 4 retos para el taller de la UVP: notificaciones falsas, enlaces trampa, contraseñas y privacidad.

Abre `index.html` o activa GitHub Pages (Settings → Pages → main, /root).

Proyecto de Daniel del Valle Andrade, Mario Imanol Jiménez Bibiano y Eduardo Isaí Sastre Flores · UVP.

## Podio compartido (sin base de datos)

El podio se guarda en una hoja de Google Sheets mediante Apps Script.

1. Crea una hoja de Google nueva. Entra a Extensiones → Apps Script y pega el contenido de `Code.gs`.
2. Implementar → Nueva implementación → tipo "Aplicación web". Ejecutar como: **Yo**. Quién tiene acceso: **Cualquier persona**.
3. Copia la URL que termina en `/exec`.
4. En `index.html`, pega esa URL en `const ENDPOINT=''` y haz commit.
5. Activa GitHub Pages. Todos los celulares verán el mismo podio y tú verás los puntajes en la hoja.

Sin `ENDPOINT`, el podio se guarda solo en el navegador de cada dispositivo.
