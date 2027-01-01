# Cuaderno de Entrenamiento SHUA

App web instalable (PWA) para seguir el **Plan de Entrenamiento Semanal en Máquinas** desde una tablet Android.

## Qué incluye

- **Primer uso:** pide una sola vez el peso objetivo (82 kg por defecto) y el peso de partida (96 kg). Después se pueden editar en **Ajustes**.
- **Hoy:** sesión que toca según el día y la semana del plan, progreso del día, bici de 60 min, resumen semanal y peso corporal.
- **Entrenar:**
  - Rutinas **A** (lunes y viernes) y **B** (miércoles), con alternancia A–B–A / B–A–B por semana.
  - Cada ejercicio indica la máquina y permite **elegir la línea 88 o 68 usada en esa sesión**.
  - Al tocar la miniatura o «Ver foto de SH-G…» se abre la **foto local** de la máquina (funciona sin conexión).
  - Registro **serie por serie**: kg, repeticiones y casilla de completada.
  - Referencia de la última vez en esa máquina y aviso de subir placa al completar las repeticiones máximas.
  - Semanas 1–2: 2 series · Semana 3 en adelante: 3 series.
  - Temporizador de descanso de 60 / 90 s con aviso sonoro y vibración.
- **Progreso:** peso corporal con gráfica y meta editable, % del camino, adherencia semanal de fuerza y bici, historial por ejercicio y por sesión.
- **Ajustes:** peso objetivo, semana del plan, instalación, exportar/importar copia de seguridad y borrar datos.
- **Datos:** se guardan solo en la tablet (`localStorage`). Usa «Exportar copia» periódicamente.

## Archivos

- `index.html`, `styles.css`, `app.js` — la app.
- `manifest.webmanifest`, `sw.js`, `icons/` — instalación y funcionamiento sin conexión.
- `img/` — fotos locales de las máquinas de línea 88.
- `img/68/` — fotos locales de las máquinas de línea 68 (descargadas de la web de SHUA).
- `guia-visual-maquinas-shua.html` y el PDF original se conservan sin cambios.

## Cómo probarla en el ordenador

```bash
cd /Users/ricardojuradoondategui/Desktop/Entrenamiento
python3 -m http.server 8080
# abrir http://localhost:8080
```

En `localhost` el service worker funciona y se puede probar sin conexión.

## Cómo instalarla en la tablet Android

La instalación como app y el modo sin conexión necesitan **HTTPS** (o `localhost`). Lo más sencillo:

1. Sube el contenido de esta carpeta (no hace falta el PDF, el ZIP ni la guía) a un alojamiento estático gratuito: por ejemplo **Netlify Drop** (arrastrar la carpeta), **GitHub Pages** o **Cloudflare Pages**.
2. Abre la dirección resultante en **Chrome** en la tablet.
3. Menú **⋮ → Añadir a pantalla de inicio / Instalar app**.
4. Ábrela una vez con conexión para que cachee todo; después funciona sin internet, incluidas las fotos.

## Notas

- Si modificas archivos de la app, cambia `CACHE_NAME` en `sw.js` (por ejemplo a `cuaderno-shua-v2`) para que la tablet descargue la versión nueva.
- Las fotos de máquinas son de `shuafitness.com` y se guardan localmente. Los enlaces «Ver ficha oficial en SHUA» son solo un extra: la identificación de la máquina no depende de que la web funcione.
- Códigos de línea 68 tomados del catálogo SHUA: SH-G6809, SH-G6801, SH-G6806, SH-G6812, SH-G6816, SH-G6803, SH-G6804, SH-G6810, SH-G6807 y SH-G6808.
