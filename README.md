# Cuaderno de Entrenamiento SHUA

App web instalable (PWA) para seguir el **Plan de Entrenamiento Semanal en Máquinas** desde una tablet Android.

## Qué incluye

- **Primer uso:** pide una sola vez nombre, sexo, edad, altura, peso de partida (96 kg por defecto) y peso objetivo (82 kg por defecto). Después se pueden editar en **Ajustes**.
- **Hoy:** saludo con tu nombre, sesión que toca según el día y la semana del plan, tira semanal de lunes a domingo que reconoce también las sesiones extra, registro de cardio con modalidad, minutos y **kcal anotadas a mano** (bici, elíptica o cinta; también sábado y domingo), resumen de peso hacia la meta y **calorías del día** (fuerza estimada + cardio manual). Un día de cardio cuenta para el objetivo semanal si llegas a los minutos de su modalidad; si haces más, el exceso se refleja en el total.
- **Entrenar:**
  - Rutinas **A** (lunes y viernes) y **B** (miércoles), con alternancia A–B–A / B–A–B por semana.
  - Cada ejercicio indica la máquina y permite **elegir la línea 88 o 68 usada en esa sesión**.
  - Al tocar la miniatura o «Ver foto de SH-G…» se abre la **foto local** de la máquina (funciona sin conexión).
  - Registro **serie por serie**: kg, repeticiones y casilla de completada.
  - Referencia de la última vez en esa máquina y aviso de subir placa al completar las repeticiones máximas.
  - Semanas 1–2: 2 series · Semana 3 en adelante: 3 series.
  - Temporizador de descanso de 60 / 90 s con aviso sonoro y vibración.
- **Progreso:** peso corporal con gráfica y meta editable, % del camino, **calorías semanales** (total, desglose fuerza/cardio y kcal estimadas por sesión en el historial), adherencia semanal de fuerza y cardio (cuenta cualquier sesión de fuerza completada y los días de cardio que alcanzan su objetivo, con desglose de modalidades, minutos y extras de fin de semana), historial por ejercicio y por sesión.
- **Ajustes:** perfil (nombre, sexo, edad y altura), peso objetivo, objetivos de cardio por modalidad (bici 60, elíptica 45 y cinta 45 min por defecto, editables), semana del plan, instalación, exportar/importar copia de seguridad y borrar datos.
- **Cardio:** cada día se registra una modalidad (bici, elíptica o cinta) con sus minutos reales y las kcal quemadas (obligatorias, anotadas a mano); los objetivos se cambian en Ajustes y los datos antiguos de bici se migran solos a Bici 60 min.
- **Calorías de fuerza:** se estiman automáticamente con el perfil y las series completadas: BMR (Mifflin-St Jeor) × MET 4,0 × 3 min por serie. Es una aproximación; sin perfil completo se usa una referencia neutra basada solo en el peso. Las kcal de cardio no se estiman: las introduces tú.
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

- Si modificas archivos de la app, cambia `CACHE_NAME` en `sw.js` (por ejemplo a `cuaderno-shua-v7`) para que la tablet descargue la versión nueva.
- Las fotos de máquinas son de `shuafitness.com` y se guardan localmente. Los enlaces «Ver ficha oficial en SHUA» son solo un extra: la identificación de la máquina no depende de que la web funcione.
- Códigos de línea 68 tomados del catálogo SHUA: SH-G6809, SH-G6801, SH-G6806, SH-G6812, SH-G6816, SH-G6803, SH-G6804, SH-G6810, SH-G6807 y SH-G6808.
