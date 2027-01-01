(() => {
  'use strict';

  const STORAGE_KEY = 'cuaderno-shua-v1';
  const PRODUCT_BASE = 'https://shuafitness.com/es/product/fuerza/';

  const ROUTINES = {
    A: {
      name: 'Rutina A',
      intro: 'Cuerpo completo · prensa, empuje, tracción y abdomen',
      exerciseIds: ['leg_press', 'chest_press', 'lat_pulldown', 'leg_curl', 'abdominal']
    },
    B: {
      name: 'Rutina B',
      intro: 'Cuerpo completo · espalda, hombros, cuádriceps y brazos',
      exerciseIds: ['seated_row', 'shoulder_press', 'leg_extension', 'biceps_curl', 'triceps_press']
    }
  };

  const EXERCISES = {
    leg_press: {
      routine: 'A',
      name: 'Prensa de piernas',
      english: 'Seated Leg Press',
      muscles: 'Cuádriceps y glúteos',
      cue: 'Regula el carro del asiento según tu altura. Usa el pedal/palanca de asistencia inicial para colocar los pies al ancho de hombros en la plataforma antideslizante. Empuja sin bloquear del todo las rodillas y baja controlado hasta 90° sin despegar el glúteo.',
      early: { sets: 2, reps: '12', targetMax: 12 },
      late: { sets: 3, reps: '10–12', targetMax: 12 },
      machines: {
        '88': { line: '88', code: 'SH-G8805', img: 'img/prensa-piernas.png', url: PRODUCT_BASE + '88-selectorizado/sh-g8805/' },
        '68': { line: '68', code: 'SH-G6809', img: 'img/68/sh-g6809.png', url: PRODUCT_BASE + '68-selectorizado/sh-g6809/' }
      }
    },
    chest_press: {
      routine: 'A',
      name: 'Press de pecho',
      english: 'Chest Press',
      muscles: 'Pectoral, hombros y tríceps',
      cue: 'Ajusta la altura del asiento para que los agarres duales queden alineados con la parte media del pecho. Usa el agarre horizontal o neutro más cómodo para tus hombros, mantén escápulas pegadas al respaldo y empuja sin que choquen las placas al volver.',
      early: { sets: 2, reps: '12', targetMax: 12 },
      late: { sets: 3, reps: '10–12', targetMax: 12 },
      machines: {
        '88': { line: '88', code: 'SH-G8801', img: 'img/press-pecho.png', url: PRODUCT_BASE + '88-selectorizado/sh-g8801/' },
        '68': { line: '68', code: 'SH-G6801', img: 'img/68/sh-g6801.png', url: PRODUCT_BASE + '68-selectorizado/sh-g6801/' }
      }
    },
    lat_pulldown: {
      routine: 'A',
      name: 'Jalón al pecho',
      english: 'Lat Pulldown',
      muscles: 'Dorsal ancho y espalda alta',
      cue: 'Regula el rodillo acolchado para fijar bien los muslos. Sujeta la barra larga en los extremos curvos algo más ancho que los hombros, saca pecho, inclina ligeramente el torso atrás y lleva los codos hacia abajo hasta acercar la barra al pecho alto.',
      early: { sets: 2, reps: '12', targetMax: 12 },
      late: { sets: 3, reps: '10–12', targetMax: 12 },
      machines: {
        '88': { line: '88', code: 'SH-G8803', img: 'img/jalon-pecho.png', url: PRODUCT_BASE + '88-selectorizado/sh-g8803/' },
        '68': { line: '68', code: 'SH-G6806', img: 'img/68/sh-g6806.png', url: PRODUCT_BASE + '68-selectorizado/sh-g6806/' }
      }
    },
    leg_curl: {
      routine: 'A',
      name: 'Curl femoral',
      english: 'Prone / Seated Leg Curl',
      muscles: 'Isquiotibiales (parte trasera)',
      cue: 'Alinea las rodillas exactamente con el eje amarillo/rojo de giro de la máquina y sitúa el rodillo sobre los tobillos/talones. Apoya antebrazos en las almohadillas (si es tumbado), flexiona llevando talones al glúteo y regresa frenando el peso.',
      early: { sets: 2, reps: '12', targetMax: 12 },
      late: { sets: 3, reps: '10–12', targetMax: 12 },
      machines: {
        '88': { line: '88', code: 'SH-G8807', img: 'img/curl-femoral.png', url: PRODUCT_BASE + '88-selectorizado/sh-g8807/' },
        '68': { line: '68', code: 'SH-G6812', img: 'img/68/sh-g6812.png', url: PRODUCT_BASE + '68-selectorizado/sh-g6812/' }
      }
    },
    abdominal: {
      routine: 'A',
      name: 'Abdominales',
      english: 'Abdominal Trainer',
      muscles: 'Recto abdominal y core',
      cue: 'Ajusta el asiento para alinear el eje de giro con la cintura y sujeta los agarres superiores sin tirar del cuello. Exhala al enrollar el tronco hacia delante contrayendo el abdomen (sin tirar con los brazos) y vuelve lento arriba.',
      early: { sets: 2, reps: '10–12', targetMax: 12 },
      late: { sets: 3, reps: '12', targetMax: 12 },
      machines: {
        '88': { line: '88', code: 'SH-G8814', img: 'img/abdominal.png', url: PRODUCT_BASE + '88-selectorizado/sh-g8814/' },
        '68': { line: '68', code: 'SH-G6816', img: 'img/68/sh-g6816.png', url: PRODUCT_BASE + '68-selectorizado/sh-g6816/' }
      }
    },
    seated_row: {
      routine: 'B',
      name: 'Remo sentado',
      english: 'Seated Row / Rear Delt',
      muscles: 'Espalda media y romboides',
      cue: 'Regula asiento y apoyo pectoral para que el pecho quede firme contra la almohadilla delantera con los brazos casi estirados al inicio. Tira de los agarres neutros hacia el abdomen llevando codos atrás y juntando escápulas.',
      early: { sets: 2, reps: '12', targetMax: 12 },
      late: { sets: 3, reps: '10–12', targetMax: 12 },
      machines: {
        '88': { line: '88', code: 'SH-G8804', img: 'img/remo-sentado.png', url: PRODUCT_BASE + '88-selectorizado/sh-g8804/' },
        '68': { line: '68', code: 'SH-G6803', img: 'img/68/sh-g6803.png', url: PRODUCT_BASE + '68-selectorizado/sh-g6803/' }
      }
    },
    shoulder_press: {
      routine: 'B',
      name: 'Press de hombros',
      english: 'Shoulder Press',
      muscles: 'Deltoides y tríceps',
      cue: 'Ajusta el asiento para que los agarres duales queden a la altura de las orejas/hombros. El agarre neutro (palmas enfrentadas) suele ser más amable para el hombro. Empuja hacia arriba sin bloquear codos y baja controlado.',
      early: { sets: 2, reps: '10–12', targetMax: 12 },
      late: { sets: 3, reps: '10–12', targetMax: 12 },
      machines: {
        '88': { line: '88', code: 'SH-G8802', img: 'img/press-hombros.png', url: PRODUCT_BASE + '88-selectorizado/sh-g8802/' },
        '68': { line: '68', code: 'SH-G6804', img: 'img/68/sh-g6804.png', url: PRODUCT_BASE + '68-selectorizado/sh-g6804/' }
      }
    },
    leg_extension: {
      routine: 'B',
      name: 'Extensión de piernas',
      english: 'Leg Extension',
      muscles: 'Cuádriceps (muslo anterior)',
      cue: 'Ajusta el respaldo para que la corva de la rodilla coincida con el borde del asiento y el eje de rotación, y sitúa el rodillo inferior sobre los tobillos. Extiende hasta casi horizontal, aguanta 1 s arriba y baja en 2–3 s.',
      early: { sets: 2, reps: '12', targetMax: 12 },
      late: { sets: 3, reps: '10–12', targetMax: 12 },
      machines: {
        '88': { line: '88', code: 'SH-G8806', img: 'img/extension-piernas.png', url: PRODUCT_BASE + '88-selectorizado/sh-g8806/' },
        '68': { line: '68', code: 'SH-G6810', img: 'img/68/sh-g6810.png', url: PRODUCT_BASE + '68-selectorizado/sh-g6810/' }
      }
    },
    biceps_curl: {
      routine: 'B',
      name: 'Curl de bíceps',
      english: 'Biceps Curl / Dual Station',
      muscles: 'Bíceps y antebrazo',
      cue: 'Regula el asiento para que las axilas descansen cómodas sobre el pupitre acolchado y los codos queden alineados con el eje. Flexiona subiendo el agarre giratorio sin despegar los codos y baja casi por completo.',
      early: { sets: 2, reps: '12', targetMax: 12 },
      late: { sets: 3, reps: '10–12', targetMax: 12 },
      machines: {
        '88': { line: '88', code: 'SH-G8815', img: 'img/estacion-brazos.png', url: PRODUCT_BASE + '88-selectorizado/sh-g8815/' },
        '68': { line: '68', code: 'SH-G6807', img: 'img/68/sh-g6807.png', url: PRODUCT_BASE + '68-selectorizado/sh-g6807/' }
      }
    },
    triceps_press: {
      routine: 'B',
      name: 'Extensión de tríceps',
      english: 'Triceps Press / Polea Alta',
      muscles: 'Tríceps braquial',
      cue: 'Si usas la máquina de fondos sentado (SH-G6808), pega la espalda al respaldo, bloquea codos cerca del cuerpo y empuja los agarres hacia abajo hasta estirar. Si usas la dual SH-G8815 o polea, ajusta la leva arriba y extiende codos sin mover hombros.',
      early: { sets: 2, reps: '12', targetMax: 12 },
      late: { sets: 3, reps: '10–12', targetMax: 12 },
      machines: {
        '88': { line: '88', code: 'SH-G8815', img: 'img/estacion-brazos.png', url: PRODUCT_BASE + '88-selectorizado/sh-g8815/' },
        '68': { line: '68', code: 'SH-G6808', img: 'img/68/sh-g6808.png', url: PRODUCT_BASE + '68-selectorizado/sh-g6808/' }
      }
    }
  };

  const DAY_NAMES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const TABS = ['hoy', 'entrenar', 'progreso', 'ajustes'];

  const view = document.getElementById('view');
  const modalRoot = document.getElementById('modalRoot');
  const toastEl = document.getElementById('toast');
  const restDock = document.getElementById('restTimer');
  const importInput = document.getElementById('importInput');

  let state = loadState();
  let confirmCallback = null;
  const ui = { deferredInstall: null };
  const timer = { running: false, finished: false, duration: 60, endAt: 0, intervalId: null };
  let audioCtx = null;
  let toastTimer = null;

  /* ---------- Utilidades de fecha y número ---------- */

  function pad2(n) { return String(n).padStart(2, '0'); }
  function toISO(d) { return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; }
  function fromISO(s) {
    const parts = String(s || '').split('-').map(Number);
    return new Date(parts[0] || 1970, (parts[1] || 1) - 1, parts[2] || 1);
  }
  function addDays(d, n) {
    const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    x.setDate(x.getDate() + n);
    return x;
  }
  function mondayOf(d) {
    const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    return addDays(x, -((x.getDay() + 6) % 7));
  }
  function todayISO() { return toISO(new Date()); }
  function todayDate() { return new Date(); }

  function capitalize(text) { return text ? text.charAt(0).toUpperCase() + text.slice(1) : ''; }

  function formatDateLong(iso, withYear = false) {
    const opts = { weekday: 'long', day: 'numeric', month: 'long' };
    if (withYear) opts.year = 'numeric';
    return new Intl.DateTimeFormat('es-ES', opts).format(fromISO(iso));
  }
  function formatDateShort(iso) {
    return new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short' }).format(fromISO(iso)).replace('.', '');
  }
  function formatDateShortYear(iso) {
    return new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }).format(fromISO(iso)).replace('.', '');
  }
  function formatDateNumeric(iso) {
    return new Intl.DateTimeFormat('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(fromISO(iso));
  }

  function formatKg(n) {
    const num = Number(n);
    if (!Number.isFinite(num)) return '—';
    return new Intl.NumberFormat('es-ES', { maximumFractionDigits: 1 }).format(num);
  }
  function formatInputNumber(n) {
    const num = Number(n);
    if (!Number.isFinite(num)) return '';
    return String(Math.round(num * 100) / 100).replace('.', ',');
  }
  function parseNum(value) {
    if (typeof value === 'number') return Number.isFinite(value) ? value : null;
    if (value === null || value === undefined) return null;
    const s = String(value).trim().replace(/\s+/g, '').replace(',', '.');
    if (!s) return null;
    const n = Number(s);
    return Number.isFinite(n) ? n : null;
  }
  function clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }

  function esc(value) {
    return String(value === null || value === undefined ? '' : value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }
  function ic(name, extraClass = '') {
    return `<svg class="icon${extraClass ? ' ' + extraClass : ''}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  }

  /* ---------- Estado y almacenamiento ---------- */

  function defaultState() {
    return {
      version: 1,
      settings: {
        onboarded: false,
        startWeight: 96,
        goalWeight: 82,
        planStartMonday: toISO(mondayOf(new Date()))
      },
      sessions: {},
      bike: {},
      weights: []
    };
  }

  function normalizeState(data) {
    const base = defaultState();
    if (!data || typeof data !== 'object') return base;
    const st = data.settings && typeof data.settings === 'object' ? data.settings : {};
    const start = parseNum(st.startWeight);
    const goal = parseNum(st.goalWeight);
    const settings = {
      onboarded: !!st.onboarded,
      startWeight: start !== null ? start : 96,
      goalWeight: goal !== null ? goal : 82,
      planStartMonday: /^\d{4}-\d{2}-\d{2}$/.test(String(st.planStartMonday || '')) ? st.planStartMonday : base.settings.planStartMonday
    };
    const out = { version: 1, settings, sessions: {}, bike: {}, weights: [] };

    if (data.sessions && typeof data.sessions === 'object' && !Array.isArray(data.sessions)) {
      for (const [date, rec] of Object.entries(data.sessions)) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !rec || typeof rec !== 'object') continue;
        const routine = rec.routine === 'B' ? 'B' : 'A';
        const cleanRec = { routine, exercises: {}, finishedAt: rec.finishedAt || null };
        if (rec.exercises && typeof rec.exercises === 'object') {
          for (const [exId, entry] of Object.entries(rec.exercises)) {
            const ex = EXERCISES[exId];
            if (!ex || !entry || typeof entry !== 'object') continue;
            const machine = ex.machines[entry.machine] ? entry.machine : '88';
            const sets = Array.isArray(entry.sets) ? entry.sets.filter((s) => s && typeof s === 'object').map((s) => ({
              kg: s.kg === null || s.kg === undefined ? '' : String(s.kg),
              reps: s.reps === null || s.reps === undefined ? '' : String(s.reps),
              done: !!s.done
            })) : [];
            cleanRec.exercises[exId] = { machine, sets };
          }
        }
        out.sessions[date] = cleanRec;
      }
    }
    if (data.bike && typeof data.bike === 'object') {
      for (const [date, value] of Object.entries(data.bike)) {
        if (value && /^\d{4}-\d{2}-\d{2}$/.test(date)) out.bike[date] = true;
      }
    }
    if (Array.isArray(data.weights)) {
      const seen = new Set();
      for (const w of data.weights) {
        if (!w || !/^\d{4}-\d{2}-\d{2}$/.test(String(w.date || ''))) continue;
        const kg = parseNum(w.kg);
        if (kg === null || seen.has(w.date)) continue;
        seen.add(w.date);
        out.weights.push({ date: w.date, kg });
      }
      out.weights.sort((a, b) => a.date.localeCompare(b.date));
    }
    return out;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return normalizeState(JSON.parse(raw));
    } catch (err) {
      console.warn('No se pudo leer el almacenamiento local:', err);
    }
    return defaultState();
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      showToast('No se pudo guardar en esta tablet. Revisa el espacio o el modo privado.', 'error');
    }
  }

  /* ---------- Semana, día y gimnasio ---------- */

  function planWeekForDate(dateObj) {
    const anchor = fromISO(state.settings.planStartMonday);
    const diff = mondayOf(dateObj).getTime() - mondayOf(anchor).getTime();
    const weeks = Math.round(diff / (7 * 24 * 60 * 60 * 1000));
    return Math.max(1, weeks + 1);
  }
  function currentPlanWeek() { return planWeekForDate(todayDate()); }
  function weekForISO(iso) { return planWeekForDate(fromISO(iso)); }
  function stageForWeek(week) { return week <= 2 ? 'early' : 'late'; }
  function stageForDate(iso) { return stageForWeek(weekForISO(iso)); }
  function setCurrentPlanWeek(week) {
    const anchor = addDays(mondayOf(todayDate()), -(clamp(week, 1, 99) - 1) * 7);
    state.settings.planStartMonday = toISO(anchor);
  }
  function rxFor(exId, stage) { return EXERCISES[exId][stage]; }

  function scheduledType(dateObj) {
    const wd = dateObj.getDay();
    if (wd === 1 || wd === 3 || wd === 5) {
      const base = planWeekForDate(dateObj) % 2 === 1 ? 'A' : 'B';
      return wd === 3 ? (base === 'A' ? 'B' : 'A') : base;
    }
    if (wd === 2 || wd === 4) return 'cardio';
    return 'rest';
  }

  function routineTotalSets(routine, stage) {
    return (ROUTINES[routine]?.exerciseIds || []).reduce((sum, id) => sum + EXERCISES[id][stage].sets, 0);
  }

  function currentTab() {
    const hash = (location.hash || '#hoy').replace('#', '');
    return TABS.includes(hash) ? hash : 'hoy';
  }

  function getDisplayedRoutine(date) {
    const rec = state.sessions[date];
    if (rec && (rec.routine === 'A' || rec.routine === 'B')) return rec.routine;
    const sched = scheduledType(fromISO(date));
    return sched === 'B' ? 'B' : 'A';
  }

  /* ---------- Sesiones y registros ---------- */

  function ensureSession(date, routineHint) {
    let rec = state.sessions[date];
    if (!rec || typeof rec !== 'object') {
      rec = { routine: routineHint === 'B' ? 'B' : 'A', exercises: {}, finishedAt: null };
      state.sessions[date] = rec;
    }
    if (!rec.exercises || typeof rec.exercises !== 'object') rec.exercises = {};
    if (rec.routine !== 'A' && rec.routine !== 'B') rec.routine = routineHint === 'B' ? 'B' : 'A';
    if (rec.finishedAt === undefined) rec.finishedAt = null;
    return rec;
  }

  function getEntry(date, exId) {
    const rec = state.sessions[date];
    return rec?.exercises?.[exId] || null;
  }

  function ensureExercise(date, exId) {
    const ex = EXERCISES[exId];
    const rec = ensureSession(date, ex.routine);
    rec.routine = ex.routine;
    let entry = rec.exercises[exId];
    if (!entry || typeof entry !== 'object') {
      entry = { machine: defaultMachineFor(exId, date), sets: [] };
      rec.exercises[exId] = entry;
    }
    if (!ex.machines[entry.machine]) entry.machine = defaultMachineFor(exId, date);
    if (!Array.isArray(entry.sets)) entry.sets = [];
    return entry;
  }

  function ensureSets(entry, count) {
    while (entry.sets.length < count) entry.sets.push({ kg: '', reps: '', done: false });
    return entry.sets;
  }

  function performedSets(entry) {
    if (!entry || !Array.isArray(entry.sets)) return [];
    return entry.sets.filter((s) => s && (s.done === true || (parseNum(s.kg) !== null && parseNum(s.reps) !== null)));
  }

  function defaultMachineFor(exId, date) {
    const last = getLastPerformance(exId, null, date);
    return last ? last.machineId : '88';
  }

  function getLastPerformance(exId, machineId, beforeDate) {
    const ex = EXERCISES[exId];
    if (!ex) return null;
    const dates = Object.keys(state.sessions).filter((d) => d < beforeDate).sort().reverse();
    for (const date of dates) {
      const entry = state.sessions[date]?.exercises?.[exId];
      if (!entry) continue;
      const mid = ex.machines[entry.machine] ? entry.machine : '88';
      if (machineId && mid !== machineId) continue;
      const sets = performedSets(entry);
      if (!sets.length) continue;
      return { date, machineId: mid, code: ex.machines[mid].code, sets };
    }
    return null;
  }

  function getAllPerformances(exId) {
    const ex = EXERCISES[exId];
    if (!ex) return [];
    return Object.keys(state.sessions).sort().reverse().map((date) => {
      const entry = state.sessions[date]?.exercises?.[exId];
      if (!entry) return null;
      const mid = ex.machines[entry.machine] ? entry.machine : '88';
      const sets = performedSets(entry);
      if (!sets.length) return null;
      return { date, machineId: mid, code: ex.machines[mid].code, sets };
    }).filter(Boolean);
  }

  function shouldSuggestIncrease(last, rx) {
    if (!last) return false;
    const doneSets = last.sets.filter((s) => s && s.done === true);
    if (doneSets.length < rx.sets) return false;
    return doneSets.every((s) => {
      const reps = parseNum(s.reps);
      return reps !== null && reps >= rx.targetMax;
    });
  }

  function sessionStats(routine, exercises, stage) {
    const ids = ROUTINES[routine]?.exerciseIds || [];
    let total = 0;
    let done = 0;
    for (const id of ids) {
      const rx = EXERCISES[id][stage];
      total += rx.sets;
      const sets = exercises?.[id]?.sets || [];
      for (let i = 0; i < rx.sets; i++) {
        if (sets[i]?.done === true) done++;
      }
    }
    return { total, done };
  }

  function plannedStatsForSession(rec, date) {
    if (!rec) return { total: 0, done: 0 };
    return sessionStats(rec.routine, rec.exercises, stageForDate(date));
  }

  function sessionHasData(rec) {
    if (!rec) return false;
    if (rec.finishedAt) return true;
    for (const entry of Object.values(rec.exercises || {})) {
      for (const s of entry?.sets || []) {
        if (s && (s.done === true || String(s.kg || '').trim() !== '' || String(s.reps || '').trim() !== '')) return true;
      }
    }
    return false;
  }

  function sessionIsComplete(rec, date) {
    if (!rec) return false;
    if (rec.finishedAt) return true;
    const stats = plannedStatsForSession(rec, date);
    return stats.total > 0 && stats.done >= stats.total;
  }

  function formatSetShort(s) {
    const kg = parseNum(s?.kg);
    const reps = parseNum(s?.reps);
    if (kg !== null && reps !== null) return `${formatKg(kg)} kg × ${reps}`;
    if (kg !== null) return `${formatKg(kg)} kg`;
    if (reps !== null) return `${reps} reps`;
    return 'hecha';
  }

  /* ---------- Peso corporal ---------- */

  function sortedWeights() {
    return state.weights.filter((w) => w && typeof w.date === 'string' && Number.isFinite(Number(w.kg)))
      .slice().sort((a, b) => a.date.localeCompare(b.date));
  }
  function latestWeightEntry() {
    const arr = sortedWeights();
    return arr.length ? arr[arr.length - 1] : null;
  }
  function weightProgressInfo() {
    const start = Number(state.settings.startWeight);
    const goal = Number(state.settings.goalWeight);
    const entry = latestWeightEntry();
    const cur = entry ? Number(entry.kg) : start;
    const total = start - goal;
    const lost = start - cur;
    const pct = total > 0 ? clamp((lost / total) * 100, 0, 100) : (cur <= goal ? 100 : 0);
    const remaining = Math.max(0, cur - goal);
    return { start, goal, cur, lost, pct, remaining, reached: cur <= goal, entry };
  }

  /* ---------- Avisos, modales y temporizador ---------- */

  function showToast(message, type = 'ok') {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.toggle('is-error', type === 'error');
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  function openConfirm({ title, message, confirmText = 'Confirmar', danger = false, onConfirm }) {
    confirmCallback = onConfirm;
    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-modal-backdrop="true">
        <section class="modal confirm-modal" role="alertdialog" aria-modal="true" aria-labelledby="confirmTitle">
          <h2 id="confirmTitle">${esc(title)}</h2>
          <p>${esc(message)}</p>
          <div class="modal-actions">
            <button type="button" class="btn btn-outline" data-action="confirm-cancel">Cancelar</button>
            <button type="button" class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-action="confirm-ok">${esc(confirmText)}</button>
          </div>
        </section>
      </div>`;
    document.body.classList.add('modal-open');
    modalRoot.querySelector('[data-action="confirm-cancel"]')?.focus();
  }

  function closeModal() {
    modalRoot.innerHTML = '';
    document.body.classList.remove('modal-open');
    confirmCallback = null;
  }

  function openPhotoModal(exId, machineId) {
    const ex = EXERCISES[exId];
    if (!ex) return;
    const machine = ex.machines[machineId] || ex.machines['88'];
    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-modal-backdrop="true">
        <section class="modal photo-modal" role="dialog" aria-modal="true" aria-labelledby="photoTitle">
          <header class="modal-head">
            <div>
              <p class="eyebrow">Línea ${esc(machine.line)} · ${esc(ex.muscles)}</p>
              <h2 id="photoTitle">${esc(ex.name)} · ${esc(machine.code)}</h2>
              <p>${esc(ex.english)}</p>
            </div>
            <button type="button" class="icon-btn" data-action="close-modal" aria-label="Cerrar foto">${ic('x')}</button>
          </header>
          <div class="photo-stage" data-photo-stage="true" title="Toca para ampliar o reducir">
            <img src="${esc(machine.img)}" alt="Máquina SHUA ${esc(machine.code)} para ${esc(ex.name)}">
          </div>
          <footer class="modal-foot">
            <p>Toca la foto para ampliarla. La imagen está guardada en la tablet y funciona sin conexión.</p>
            <a class="btn btn-outline btn-sm" href="${esc(machine.url)}" target="_blank" rel="noopener">${ic('info')} Ver ficha oficial en SHUA</a>
          </footer>
        </section>
      </div>`;
    document.body.classList.add('modal-open');
    modalRoot.querySelector('[data-action="close-modal"]')?.focus();
  }

  function ensureAudio() {
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
      }
      if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    } catch (err) { /* silencio si el navegador no permite audio */ }
  }

  function beep() {
    if (!audioCtx) return;
    try {
      [0, 0.28].forEach((delay) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = 880;
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        const t = audioCtx.currentTime + delay;
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.22, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
        osc.start(t);
        osc.stop(t + 0.24);
      });
    } catch (err) { /* ignorar */ }
  }

  function formatTimer(seconds) {
    const s = Math.max(0, Math.ceil(seconds));
    return `${Math.floor(s / 60)}:${pad2(s % 60)}`;
  }

  function startRest(seconds) {
    ensureAudio();
    timer.duration = seconds;
    timer.endAt = Date.now() + seconds * 1000;
    timer.running = true;
    timer.finished = false;
    clearInterval(timer.intervalId);
    timer.intervalId = setInterval(tickRest, 250);
    renderRestDock();
  }

  function tickRest() {
    if (!timer.running) return;
    const remaining = Math.max(0, Math.ceil((timer.endAt - Date.now()) / 1000));
    const countEl = document.getElementById('timerCount');
    if (countEl) countEl.textContent = formatTimer(remaining);
    if (remaining <= 0) finishRest();
  }

  function finishRest() {
    timer.running = false;
    timer.finished = true;
    clearInterval(timer.intervalId);
    timer.intervalId = null;
    renderRestDock();
    beep();
    try { if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (err) { /* ignorar */ }
  }

  function stopRest() {
    timer.running = false;
    timer.finished = false;
    clearInterval(timer.intervalId);
    timer.intervalId = null;
    renderRestDock();
  }

  function addRest(seconds) {
    if (!timer.running) return;
    timer.endAt += seconds * 1000;
    tickRest();
  }

  function renderRestDock() {
    if (!restDock) return;
    const visible = state.settings.onboarded && currentTab() === 'entrenar';
    restDock.hidden = !visible;
    document.body.classList.toggle('show-rest', visible);
    if (!visible) {
      restDock.innerHTML = '';
      return;
    }
    restDock.classList.toggle('is-finished', timer.finished && !timer.running);
    if (timer.running) {
      const remaining = Math.max(0, Math.ceil((timer.endAt - Date.now()) / 1000));
      restDock.innerHTML = `
        <div class="rest-running">
          <div class="rest-label">${ic('clock')} <span>Descanso en marcha</span></div>
          <span class="timer-count" id="timerCount">${formatTimer(remaining)}</span>
          <div class="timer-actions">
            <button type="button" class="timer-chip" data-action="timer-add" data-seconds="15">+15 s</button>
            <button type="button" class="timer-chip" data-action="timer-restart">Reiniciar</button>
            <button type="button" class="timer-chip primary" data-action="timer-stop">Parar</button>
          </div>
        </div>`;
    } else if (timer.finished) {
      restDock.innerHTML = `
        <div class="rest-running">
          <span class="timer-finished-text">${ic('check')} ¡Descanso terminado! A por la siguiente serie.</span>
          <div class="timer-actions">
            <button type="button" class="timer-chip primary" data-action="timer-dismiss">Cerrar</button>
          </div>
        </div>`;
    } else {
      restDock.innerHTML = `
        <div class="rest-idle">
          <span class="rest-label">${ic('clock')} Descanso entre series</span>
          <div class="timer-actions">
            <button type="button" class="timer-chip" data-action="timer-start" data-seconds="60">60 s</button>
            <button type="button" class="timer-chip" data-action="timer-start" data-seconds="90">90 s</button>
          </div>
        </div>`;
    }
  }

  /* ---------- Render principal ---------- */

  function renderOnboarding() {
    document.body.classList.remove('show-rest', 'modal-open');
    if (restDock) {
      restDock.hidden = true;
      restDock.innerHTML = '';
    }
    view.innerHTML = '';
    document.querySelectorAll('.tab').forEach((a) => a.classList.remove('active'));
    const pill = document.getElementById('weekPill');
    if (pill) pill.textContent = 'Primer uso';
    modalRoot.innerHTML = `
      <div class="onboarding-backdrop">
        <section class="onboarding-card" role="dialog" aria-modal="true" aria-labelledby="onboardingTitle">
          <div class="onboarding-brand">
            <span class="brand-mark" aria-hidden="true">A<i>/</i>B</span>
            <div class="brand-copy">
              <strong>Cuaderno SHUA</strong>
              <small>Plan semanal en máquinas · 09:30</small>
            </div>
          </div>
          <h1 id="onboardingTitle">Empecemos por tu objetivo</h1>
          <p class="onboarding-intro">Dinos tu peso objetivo. Solo lo pedimos esta primera vez; después podrás cambiarlo cuando quieras en Ajustes.</p>
          <form data-form="onboarding" novalidate>
            <div class="field goal-field">
              <label for="goalWeight">Peso objetivo (kg)</label>
              <div class="goal-input-wrap">
                <input id="goalWeight" name="goalWeight" type="text" inputmode="decimal" autocomplete="off" value="${esc(String(state.settings.goalWeight || 82))}" required aria-describedby="goalError">
                <span>kg</span>
              </div>
            </div>
            <div class="field">
              <label for="startWeight">Peso de partida (kg)</label>
              <input id="startWeight" name="startWeight" type="text" inputmode="decimal" autocomplete="off" value="${esc(String(state.settings.startWeight || 96))}" required>
            </div>
            <div class="onboarding-plan">
              <span>${ic('dumbbell')} Rutinas A y B en máquinas SHUA (líneas 88 y 68)</span>
              <span>${ic('bike')} 60 min de bici estática de lunes a viernes</span>
              <span>${ic('target')} Registro serie por serie y seguimiento de peso</span>
            </div>
            <p class="form-error" id="goalError" hidden></p>
            <button class="btn btn-primary" type="submit">Guardar objetivo y empezar</button>
            <p class="onboarding-note">Tus datos se guardan solo en esta tablet.</p>
          </form>
        </section>
      </div>`;
  }

  function updateChrome() {
    const week = currentPlanWeek();
    const pill = document.getElementById('weekPill');
    if (pill) pill.textContent = `Semana ${week} · ${week <= 2 ? '2 series' : '3 series'}`;
    const tab = currentTab();
    document.querySelectorAll('.tab').forEach((a) => {
      const active = a.dataset.tab === tab;
      a.classList.toggle('active', active);
      if (active) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.body.classList.toggle('show-rest', tab === 'entrenar' && state.settings.onboarded);
  }

  function render() {
    if (!state.settings.onboarded) {
      renderOnboarding();
      return;
    }
    if (modalRoot.querySelector('.onboarding-backdrop')) modalRoot.innerHTML = '';
    updateChrome();
    const tab = currentTab();
    if (tab === 'hoy') view.innerHTML = renderHoy();
    else if (tab === 'entrenar') view.innerHTML = renderEntrenar();
    else if (tab === 'progreso') view.innerHTML = renderProgreso();
    else view.innerHTML = renderAjustes();
    renderRestDock();
  }

  /* ---------- Vista Hoy ---------- */

  function renderHoy() {
    const today = todayDate();
    const iso = toISO(today);
    const dateLabel = capitalize(formatDateLong(iso));
    const sched = scheduledType(today);
    const week = currentPlanWeek();
    let hero = '';

    if (sched === 'A' || sched === 'B') {
      const rec = state.sessions[iso];
      const hasData = rec && sessionHasData(rec);
      const routine = hasData ? rec.routine : sched;
      const stats = hasData ? plannedStatsForSession(rec, iso) : { done: 0, total: routineTotalSets(routine, stageForWeek(week)) };
      const pct = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;
      const complete = (rec && sessionIsComplete(rec, iso)) || (stats.done >= stats.total && stats.total > 0);
      const cta = complete ? 'Revisar entrenamiento' : stats.done > 0 ? 'Continuar entrenamiento' : 'Empezar entrenamiento';
      hero = `
        <section class="hero-card" aria-labelledby="heroTitle">
          <div class="hero-grid">
            <div class="hero-main">
              <p class="hero-eyebrow">Hoy · ${esc(dateLabel)}</p>
              <h1 id="heroTitle">Rutina ${routine}</h1>
              <p class="hero-desc">${esc(ROUTINES[routine].intro)}</p>
              <div class="hero-meta">
                <span class="hero-chip">${ic('dumbbell')} 5 ejercicios</span>
                <span class="hero-chip">${ic('target')} Semana ${week} · ${week <= 2 ? '2 series' : '3 series'}</span>
                <span class="hero-chip">${ic('bike')} + 60 min bici</span>
              </div>
            </div>
            <div class="hero-actions">
              <div class="hero-progress-label"><span>${stats.done} de ${stats.total} series</span><span>${pct}%</span></div>
              <div class="hero-progress-track" role="progressbar" aria-label="Progreso de la sesión de hoy" aria-valuemin="0" aria-valuemax="${stats.total}" aria-valuenow="${stats.done}"><div class="hero-progress-fill" style="width:${pct}%"></div></div>
              <a class="btn btn-light" href="#entrenar">${ic(complete ? 'check' : 'dumbbell')} ${cta}</a>
            </div>
          </div>
        </section>`;
    } else if (sched === 'cardio') {
      const bikeDone = !!state.bike[iso];
      hero = `
        <section class="hero-card is-cardio" aria-labelledby="heroTitle">
          <div class="hero-grid">
            <div class="hero-main">
              <p class="hero-eyebrow">Hoy · ${esc(dateLabel)}</p>
              <h1 id="heroTitle">Bici + movilidad</h1>
              <p class="hero-desc">Sesión aeróbica de 60 min a ritmo conversacional y movilidad articular suave al terminar.</p>
              <div class="hero-meta">
                <span class="hero-chip">${ic('bike')} 60 min de bicicleta estática</span>
                <span class="hero-chip">${ic(bikeDone ? 'check' : 'clock')} ${bikeDone ? 'Bici completada' : 'Pendiente hoy'}</span>
                <span class="hero-chip">${ic('dumbbell')} Sin fuerza programada</span>
              </div>
            </div>
            <div class="hero-actions">
              <a class="btn btn-light" href="#entrenar">${ic('dumbbell')} Abrir entrenamiento</a>
            </div>
          </div>
        </section>`;
    } else {
      hero = `
        <section class="hero-card is-rest" aria-labelledby="heroTitle">
          <div class="hero-grid">
            <div class="hero-main">
              <p class="hero-eyebrow">Hoy · ${esc(dateLabel)}</p>
              <h1 id="heroTitle">Descanso</h1>
              <p class="hero-desc">Hoy no hay fuerza ni bici en el plan. Recupera y vuelve con ganas a la próxima sesión.</p>
              <div class="hero-meta">
                <span class="hero-chip">${ic('moon')} Fin de semana</span>
                <span class="hero-chip">${ic('dumbbell')} Plan de lunes a viernes</span>
              </div>
            </div>
          </div>
        </section>`;
    }

    const isWeekday = today.getDay() >= 1 && today.getDay() <= 5;
    let bikeCard = '';
    if (isWeekday) {
      const bikeDone = !!state.bike[iso];
      const title = sched === 'cardio' ? 'Bici estática + movilidad' : 'Bici estática · 60 min';
      const desc = sched === 'cardio'
        ? 'Ritmo constante y conversacional; movilidad articular suave al terminar.'
        : 'Después de la fuerza: 60 min a ritmo constante o moderado.';
      bikeCard = `
        <button type="button" class="check-card ${bikeDone ? 'is-done' : ''}" data-action="toggle-bike" data-date="${iso}" aria-pressed="${bikeDone}">
          <span class="check-circle" aria-hidden="true">${ic('check')}</span>
          <span>
            <h3>${title}</h3>
            <p>${desc}${bikeDone ? ' · Completada hoy' : ''}</p>
          </span>
        </button>`;
    }

    const wp = weightProgressInfo();
    const weightPct = Math.round(wp.pct);
    const weightMeta = wp.reached
      ? '¡Objetivo alcanzado! Mantén el buen trabajo.'
      : `Faltan ${formatKg(wp.remaining)} kg para tu meta.`;

    return `
      ${hero}
      <div class="today-grid">
        <div class="today-left">
          ${renderWeekStrip()}
        </div>
        <aside class="today-side" aria-label="Registro de hoy">
          ${bikeCard}
          <section class="card weight-mini" aria-labelledby="miniWeightTitle">
            <div class="card-head">
              <div>
                <p class="eyebrow">Peso corporal</p>
                <h2 class="card-title" id="miniWeightTitle">Tu evolución</h2>
              </div>
              <span class="tag">${ic('target')} Meta ${formatKg(wp.goal)} kg</span>
            </div>
            <div class="big-number">${formatKg(wp.cur)} <span>kg</span></div>
            <p class="meta">Partida ${formatKg(wp.start)} kg · ${weightMeta}</p>
            <div class="progress" role="progressbar" aria-label="Progreso hacia el peso objetivo" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${weightPct}"><div class="progress-fill" style="width:${weightPct}%"></div></div>
            <a class="btn btn-ghost btn-block" href="#progreso">${ic('scale')} ${wp.entry ? 'Ver progreso y registrar peso' : 'Registrar mi peso'}</a>
          </section>
          <div class="card quick-note">
            ${ic('info')}
            <span>Descansa 60–90 s entre series y deja 2–3 repeticiones en reserva al principio. Cuando completes 3×12 con comodidad, sube una placa (2,5–5 kg).</span>
          </div>
        </aside>
      </div>`;
  }

  function renderWeekStrip() {
    const monday = mondayOf(todayDate());
    const today = todayISO();
    const tiles = [];
    for (let i = 0; i < 5; i++) {
      const d = addDays(monday, i);
      const iso = toISO(d);
      const sched = scheduledType(d);
      const isToday = iso === today;
      const isPast = iso < today;
      const rec = state.sessions[iso];
      const stage = stageForDate(iso);
      let title = 'Descanso';
      let lines = '';
      if (sched === 'A' || sched === 'B') {
        title = `Rutina ${sched}`;
        const hasData = rec && sessionHasData(rec);
        const stats = hasData ? plannedStatsForSession(rec, iso) : { done: 0, total: routineTotalSets(sched, stage) };
        let strengthLine;
        if (stats.done >= stats.total && stats.total > 0) {
          strengthLine = `<span class="day-line done">${ic('check')} Fuerza</span>`;
        } else if (stats.done > 0) {
          strengthLine = `<span class="day-line partial">${ic('dumbbell')} ${stats.done}/${stats.total}</span>`;
        } else {
          strengthLine = `<span class="day-line ${isPast ? 'missed' : 'pending'}"><span class="mini-dot"></span> Fuerza</span>`;
        }
        const bikeDone = !!state.bike[iso];
        const bikeLine = bikeDone
          ? `<span class="day-line done">${ic('check')} Bici</span>`
          : `<span class="day-line ${isPast ? 'missed' : 'pending'}"><span class="mini-dot"></span> Bici</span>`;
        lines = strengthLine + bikeLine;
      } else if (sched === 'cardio') {
        title = 'Bici + movilidad';
        const bikeDone = !!state.bike[iso];
        lines = bikeDone
          ? `<span class="day-line done">${ic('check')} Bici 60′</span>`
          : `<span class="day-line ${isPast ? 'missed' : 'pending'}"><span class="mini-dot"></span> Bici 60′</span>`;
      } else {
        lines = `<span class="day-line pending"><span class="mini-dot"></span> Descanso</span>`;
      }
      tiles.push(`
        <div class="week-day ${isToday ? 'is-today' : ''}" ${isToday ? 'aria-current="date"' : ''}>
          <span class="week-day-name">${DAY_NAMES[d.getDay()].slice(0, 3)}</span>
          <span class="week-day-title">${title}</span>
          <span class="week-day-lines">${lines}</span>
        </div>`);
    }
    return `
      <section class="card" aria-labelledby="weekTitle">
        <div class="card-head">
          <div>
            <p class="eyebrow">Semana ${currentPlanWeek()} del plan</p>
            <h2 class="card-title" id="weekTitle">Tu semana</h2>
            <p class="card-sub">Sesiones a las 09:30 · bicicleta de lunes a viernes</p>
          </div>
          <span class="tag tag-outline">${ic('bike')} 60 min/día</span>
        </div>
        <div class="week-days">${tiles.join('')}</div>
      </section>`;
  }

  /* ---------- Vista Entrenar ---------- */

  function renderEntrenar() {
    const today = todayDate();
    const date = toISO(today);
    const week = currentPlanWeek();
    const stage = stageForWeek(week);
    const sched = scheduledType(today);
    const routine = getDisplayedRoutine(date);
    const rec = state.sessions[date] || null;
    const routineDef = ROUTINES[routine];
    const stats = rec ? plannedStatsForSession(rec, date) : { done: 0, total: routineTotalSets(routine, stage) };
    const pct = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;
    const complete = (rec && sessionIsComplete(rec, date)) || (stats.done >= stats.total && stats.total > 0);

    let notice = '';
    if (sched === 'cardio') {
      notice = `<div class="session-notice">${ic('info')} <span>Hoy toca <strong>bici estática + movilidad</strong>. Si aun así entrenas fuerza, elige la rutina que quieras registrar.</span></div>`;
    } else if (sched === 'rest') {
      notice = `<div class="session-notice">${ic('info')} <span>Hoy es día de descanso en el plan. Puedes registrar una sesión extra si lo necesitas.</span></div>`;
    } else if (routine !== sched) {
      notice = `<div class="session-notice">${ic('info')} <span>El plan de hoy marca <strong>Rutina ${sched}</strong>; estás registrando la <strong>Rutina ${routine}</strong>.</span></div>`;
    }

    const cards = routineDef.exerciseIds.map((id, index) => renderExerciseCard(id, date, stage, index)).join('');
    const finished = !!rec?.finishedAt;
    let footer;
    if (finished) {
      footer = `
        <div class="finished-banner">${ic('check')} Sesión finalizada · ${stats.done} de ${stats.total} series registradas</div>
        <button type="button" class="btn btn-outline" data-action="reopen-session" data-date="${date}">${ic('edit')} Editar sesión</button>`;
    } else {
      const footerText = stats.done === 0
        ? 'Marca al menos una serie al terminarla. Tus datos se guardan solos en la tablet.'
        : complete
          ? '¡Todas las series hechas! Pulsa finalizar para cerrar la sesión.'
          : `Llevas ${stats.done} de ${stats.total} series. Descansa 60–90 s entre series.`;
      footer = `
        <p>${footerText}</p>
        <button type="button" class="btn ${complete ? 'btn-primary' : 'btn-outline'}" data-action="finish-session" data-date="${date}">${ic('check')} Finalizar sesión</button>`;
    }

    return `
      <section class="session-head">
        <div>
          <p class="eyebrow">Sesión de hoy · ${esc(capitalize(formatDateLong(date)))}</p>
          <h1 class="page-title">Rutina ${routine}</h1>
          <p class="page-sub">${esc(routineDef.intro)}</p>
        </div>
        <div class="routine-switch" role="group" aria-label="Elegir rutina">
          <button type="button" class="routine-btn ${routine === 'A' ? 'active' : ''}" data-action="set-routine" data-routine="A" aria-pressed="${routine === 'A'}">Rutina A</button>
          <button type="button" class="routine-btn ${routine === 'B' ? 'active' : ''}" data-action="set-routine" data-routine="B" aria-pressed="${routine === 'B'}">Rutina B</button>
        </div>
      </section>
      ${notice}
      <section class="card session-summary" aria-label="Resumen de la sesión">
        <div class="summary-line">
          <div class="summary-item"><span class="eyebrow">Semana</span><strong>${week}</strong></div>
          <div class="summary-item"><span class="eyebrow">Pauta</span><strong>${stage === 'early' ? '2 series · 12 reps' : '3 series · 10–12 reps'}</strong></div>
          <div class="summary-item"><span class="eyebrow">Hechas</span><strong>${stats.done} / ${stats.total} series</strong></div>
          <span class="summary-spacer"></span>
          ${complete ? `<span class="tag">${ic('check')} Completada</span>` : ''}
        </div>
        <div class="progress" role="progressbar" aria-label="Series completadas" aria-valuemin="0" aria-valuemax="${stats.total}" aria-valuenow="${stats.done}">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      </section>
      <div class="exercise-list">${cards}</div>
      <footer class="session-footer">${footer}</footer>`;
  }

  function renderExerciseCard(exId, date, stage, index) {
    const ex = EXERCISES[exId];
    const rx = ex[stage];
    const rec = state.sessions[date];
    const entry = rec?.exercises?.[exId];
    const machineId = entry?.machine && ex.machines[entry.machine] ? entry.machine : defaultMachineFor(exId, date);
    const machine = ex.machines[machineId];
    const storedSets = Array.isArray(entry?.sets) ? entry.sets : [];
    const sets = Array.from({ length: rx.sets }, (_, i) => {
      const s = storedSets[i] || {};
      return { kg: s.kg == null ? '' : String(s.kg), reps: s.reps == null ? '' : String(s.reps), done: !!s.done };
    });
    const doneCount = sets.filter((s) => s.done).length;
    const allDone = doneCount >= rx.sets;
    const last = getLastPerformance(exId, machineId, date);
    const suggest = last ? shouldSuggestIncrease(last, rx) : false;
    const hasLastKg = !!last && last.sets.some((s) => parseNum(s.kg) !== null);

    let lastHtml;
    if (last) {
      const summary = last.sets.map(formatSetShort).join(' · ');
      lastHtml = `
        <div class="last-ref">
          <span><strong>Última vez</strong> · ${esc(formatDateShort(last.date))} · ${esc(last.code)}: ${esc(summary)}</span>
          ${hasLastKg ? `<button type="button" class="link-btn" data-action="use-last" data-date="${date}" data-ex="${exId}" data-machine="${machineId}">Usar pesos</button>` : ''}
          ${suggest ? `<span class="suggestion">${ic('check')} Completaste ${rx.sets}×${rx.targetMax}: sube una placa (+2,5–5 kg)</span>` : ''}
        </div>`;
    } else {
      lastHtml = `<div class="last-ref"><span class="last-empty">Sin registros previos en esta máquina.</span></div>`;
    }

    const machineButtons = Object.values(ex.machines).map((m) => `
      <button type="button" class="machine-opt ${m.line === machineId ? 'active' : ''}" data-action="pick-machine" data-date="${date}" data-ex="${exId}" data-machine="${m.line}" aria-pressed="${m.line === machineId}">
        <span class="line-badge">Línea ${m.line}</span>
        <span class="machine-code">${m.code}</span>
      </button>`).join('');

    const setRows = sets.map((s, i) => {
      const src = last?.sets?.[i] || (last?.sets?.length ? last.sets[last.sets.length - 1] : null);
      const lastKg = src ? parseNum(src.kg) : null;
      const kgPlaceholder = lastKg !== null ? formatKg(lastKg) : '—';
      return `
        <div class="set-row ${s.done ? 'is-done' : ''}" role="row">
          <span class="set-label">Serie ${i + 1}</span>
          <label class="unit-input">
            <input data-set-input data-date="${date}" data-ex="${exId}" data-set="${i}" data-field="kg" type="text" inputmode="decimal" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="6" value="${esc(s.kg)}" placeholder="${esc(kgPlaceholder)}" aria-label="Peso de la serie ${i + 1} de ${esc(ex.name)} en kilos">
            <span>kg</span>
          </label>
          <label class="unit-input">
            <input data-set-input data-date="${date}" data-ex="${exId}" data-set="${i}" data-field="reps" type="text" inputmode="numeric" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="3" value="${esc(s.reps)}" placeholder="${esc(rx.reps)}" aria-label="Repeticiones de la serie ${i + 1} de ${esc(ex.name)}">
            <span>reps</span>
          </label>
          <button type="button" class="set-check ${s.done ? 'is-checked' : ''}" data-action="toggle-set" data-date="${date}" data-ex="${exId}" data-set="${i}" aria-pressed="${s.done}" aria-label="${s.done ? 'Desmarcar' : 'Marcar'} la serie ${i + 1} de ${esc(ex.name)} como completada">${ic('check')}</button>
        </div>`;
    }).join('');

    return `
      <article class="exercise-card ${allDone ? 'is-complete' : ''}" aria-labelledby="exTitle-${exId}">
        <div class="exercise-head">
          <button type="button" class="ex-thumb" data-action="open-photo" data-ex="${exId}" data-machine="${machineId}" aria-label="Ver foto de la máquina ${esc(machine.code)} para ${esc(ex.name)}">
            <img src="${esc(machine.img)}" alt="Máquina SHUA ${esc(machine.code)}, ${esc(ex.english)}" loading="lazy">
            <span class="thumb-zoom" aria-hidden="true">${ic('camera')}</span>
          </button>
          <div>
            <div class="ex-title-row">
              <span class="ex-number">${String(index + 1).padStart(2, '0')}</span>
              <h2 class="ex-name" id="exTitle-${exId}">${esc(ex.name)}</h2>
              <span class="ex-english">${esc(ex.english)}</span>
              ${allDone ? `<span class="tag">${ic('check')} Hecho</span>` : ''}
            </div>
            <p class="ex-muscles">${esc(ex.muscles)}</p>
          </div>
          <div class="rx-badge">${rx.sets} × ${rx.reps}<small>series × reps</small></div>
        </div>

        <div class="machine-block">
          <div class="machine-options" role="group" aria-label="Máquina usada en esta sesión">
            ${machineButtons}
          </div>
          <button type="button" class="machine-photo" data-action="open-photo" data-ex="${exId}" data-machine="${machineId}">
            ${ic('camera')} <span>Ver foto de <strong>${esc(machine.code)}</strong></span>
          </button>
        </div>

        ${lastHtml}

        <div class="sets" role="group" aria-label="Series de ${esc(ex.name)}">
          <div class="sets-head" aria-hidden="true"><span>Serie</span><span>Peso (kg)</span><span>Reps</span><span>Hecha</span></div>
          ${setRows}
        </div>

        <details class="howto">
          <summary>${ic('chevron')} Ajuste y ejecución paso a paso</summary>
          <p>${esc(ex.cue)}</p>
        </details>
      </article>`;
  }

  /* ---------- Vista Progreso ---------- */

  function renderWeightChart(entries) {
    const start = Number(state.settings.startWeight);
    const goal = Number(state.settings.goalWeight);
    if (!entries.length) {
      return `<div class="chart-empty">Registra tu peso para ver aquí tu evolución hacia los ${esc(formatKg(goal))} kg.</div>`;
    }
    const list = entries.map((e) => ({ date: e.date, kg: Number(e.kg) }));
    const anchor = state.settings.planStartMonday;
    if (!list.some((p) => p.date === anchor)) list.push({ date: anchor, kg: start, baseline: true });
    list.sort((a, b) => a.date.localeCompare(b.date));

    const W = 640;
    const H = 230;
    const padL = 46;
    const padR = 18;
    const padT = 18;
    const padB = 34;
    const values = list.map((p) => p.kg).concat([start, goal]);
    let min = Math.min(...values);
    let max = Math.max(...values);
    if (max - min < 1) {
      max += 1;
      min -= 1;
    } else {
      const margin = Math.max(0.8, (max - min) * 0.12);
      max += margin;
      min -= margin;
    }
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const y = (kg) => padT + ((max - kg) / (max - min)) * plotH;
    const t0 = fromISO(list[0].date).getTime();
    const t1 = fromISO(list[list.length - 1].date).getTime();
    const x = (date) => t1 === t0 ? padL + plotW / 2 : padL + ((fromISO(date).getTime() - t0) / (t1 - t0)) * plotW;

    const gridValues = [max, (max + min) / 2, min];
    const grid = gridValues.map((v) => {
      const yy = y(v).toFixed(1);
      return `<line x1="${padL}" y1="${yy}" x2="${W - padR}" y2="${yy}" stroke="#E2E8F0" stroke-width="1"/>` +
        `<text x="${padL - 8}" y="${(Number(yy) + 4).toFixed(1)}" text-anchor="end" font-size="12" fill="#64748B">${esc(formatKg(Math.round(v * 10) / 10))}</text>`;
    }).join('');

    const goalY = y(goal).toFixed(1);
    const coords = list.map((p) => `${x(p.date).toFixed(1)},${y(p.kg).toFixed(1)}`).join(' ');
    const area = `${x(list[0].date).toFixed(1)},${(H - padB).toFixed(1)} ${coords} ${x(list[list.length - 1].date).toFixed(1)},${(H - padB).toFixed(1)}`;
    const dots = list.map((p, i) => {
      const last = i === list.length - 1;
      return `<circle cx="${x(p.date).toFixed(1)}" cy="${y(p.kg).toFixed(1)}" r="${last ? 5.5 : 4}" fill="${last ? '#0F766E' : '#FFFFFF'}" stroke="#0F766E" stroke-width="2.5"><title>${esc(formatDateShortYear(p.date))}: ${esc(formatKg(p.kg))} kg</title></circle>`;
    }).join('');

    let dateLabels = '';
    if (list.length > 1) {
      const fx = x(list[0].date);
      const lx = x(list[list.length - 1].date);
      const fa = fx < padL + 50 ? 'start' : 'middle';
      const la = lx > W - padR - 50 ? 'end' : 'middle';
      dateLabels = `<text x="${fx.toFixed(1)}" y="${H - 10}" text-anchor="${fa}" font-size="12" fill="#64748B">${esc(formatDateShort(list[0].date))}</text>` +
        `<text x="${lx.toFixed(1)}" y="${H - 10}" text-anchor="${la}" font-size="12" fill="#64748B">${esc(formatDateShort(list[list.length - 1].date))}</text>`;
    } else {
      dateLabels = `<text x="${padL + plotW / 2}" y="${H - 10}" text-anchor="middle" font-size="12" fill="#64748B">${esc(formatDateShort(list[0].date))}</text>`;
    }

    return `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolución del peso corporal desde ${esc(formatKg(start))} kg hasta la meta de ${esc(formatKg(goal))} kg">
        ${grid}
        <line x1="${padL}" y1="${goalY}" x2="${W - padR}" y2="${goalY}" stroke="#0F766E" stroke-width="1.5" stroke-dasharray="6 6" opacity="0.65"/>
        <text x="${W - padR}" y="${(Number(goalY) - 7).toFixed(1)}" text-anchor="end" font-size="12" font-weight="700" fill="#0F766E">Meta ${esc(formatKg(goal))} kg</text>
        <polygon points="${area}" fill="#0F766E" opacity="0.08"/>
        <polyline points="${coords}" fill="none" stroke="#0F766E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        ${dots}
        ${dateLabels}
      </svg>`;
  }

  function weekAdherence() {
    const monday = mondayOf(todayDate());
    let strength = 0;
    let bike = 0;
    for (let i = 0; i < 5; i++) {
      const d = addDays(monday, i);
      const iso = toISO(d);
      const sched = scheduledType(d);
      if ((sched === 'A' || sched === 'B') && sessionIsComplete(state.sessions[iso], iso)) strength++;
      if (state.bike[iso]) bike++;
    }
    return { strength, bike, strengthTotal: 3, bikeTotal: 5 };
  }

  function renderProgreso() {
    const wp = weightProgressInfo();
    const pct = Math.round(wp.pct);
    const entriesAsc = sortedWeights();
    const latestEntries = entriesAsc.slice().reverse().slice(0, 6);
    const adherence = weekAdherence();
    const week = currentPlanWeek();

    let completedSessions = 0;
    let totalSetsDone = 0;
    for (const [date, rec] of Object.entries(state.sessions)) {
      if (sessionIsComplete(rec, date)) completedSessions++;
      for (const entry of Object.values(rec.exercises || {})) {
        for (const s of entry?.sets || []) if (s?.done === true) totalSetsDone++;
      }
    }

    const weightLog = latestEntries.length
      ? `<ul class="weight-log" aria-label="Últimos registros de peso">${latestEntries.map((w) => `
          <li>
            <span class="w-date">${esc(formatDateShortYear(w.date))}</span>
            <strong>${esc(formatKg(w.kg))} kg</strong>
            <button type="button" class="icon-btn icon-btn-sm" data-action="delete-weight" data-date="${w.date}" aria-label="Eliminar el peso del ${esc(formatDateShortYear(w.date))}">${ic('trash')}</button>
          </li>`).join('')}</ul>`
      : `<div class="empty-state"><strong>Aún no has registrado tu peso</strong>Partida: ${esc(formatKg(wp.start))} kg · Meta: ${esc(formatKg(wp.goal))} kg. Añade tu primer registro cuando quieras.</div>`;

    const weightSection = `
      <section class="card weight-card" aria-labelledby="weightTitle">
        <div class="card-head">
          <div>
            <p class="eyebrow">Peso corporal</p>
            <h2 class="card-title" id="weightTitle">${wp.entry ? `Último registro · ${esc(formatDateLong(wp.entry.date, true))}` : 'Tu punto de partida'}</h2>
          </div>
          <span class="tag">${ic('target')} Meta ${esc(formatKg(wp.goal))} kg</span>
        </div>
        <div class="weight-top">
          <div>
            <div class="weight-big">${esc(formatKg(wp.cur))} <span>kg</span></div>
            <p class="weight-meta">Partida: ${esc(formatKg(wp.start))} kg · Objetivo: ${esc(formatKg(wp.goal))} kg</p>
            <div class="progress" role="progressbar" aria-label="Progreso hacia el peso objetivo" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>
            <div class="weight-progress-text">
              <span><strong>${pct}%</strong> del camino</span>
              <span>${wp.reached ? '¡Objetivo alcanzado!' : `Faltan ${esc(formatKg(wp.remaining))} kg`}</span>
            </div>
          </div>
          <div class="chart-wrap">${renderWeightChart(entriesAsc)}</div>
        </div>
        <form class="weight-form" data-form="weight" novalidate>
          <div class="field">
            <label for="weightDate">Fecha</label>
            <input id="weightDate" name="date" type="date" value="${todayISO()}" max="${todayISO()}" required>
          </div>
          <div class="field">
            <label for="weightKg">Peso de hoy (kg)</label>
            <input id="weightKg" name="kg" type="text" inputmode="decimal" autocomplete="off" placeholder="${esc(formatKg(wp.cur))}" required>
          </div>
          <button class="btn btn-primary" type="submit">${ic('plus')} Guardar peso</button>
        </form>
        ${weightLog}
      </section>`;

    const statsSection = `
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-top">
            <span class="stat-icon">${ic('dumbbell')}</span>
            <span class="tag tag-outline">Semana ${week}</span>
          </div>
          <div class="stat-value">${adherence.strength}/${adherence.strengthTotal}</div>
          <div class="stat-label">Sesiones de fuerza esta semana</div>
          <div class="stat-sub">Lunes, miércoles y viernes</div>
        </div>
        <div class="stat-card">
          <div class="stat-top">
            <span class="stat-icon">${ic('bike')}</span>
            <span class="tag tag-outline">60 min/día</span>
          </div>
          <div class="stat-value">${adherence.bike}/${adherence.bikeTotal}</div>
          <div class="stat-label">Días de bici completados</div>
          <div class="stat-sub">De lunes a viernes</div>
        </div>
        <div class="stat-card">
          <div class="stat-top">
            <span class="stat-icon">${ic('chart')}</span>
            <span class="tag tag-outline">Historial</span>
          </div>
          <div class="stat-value">${completedSessions}</div>
          <div class="stat-label">Entrenamientos completados</div>
          <div class="stat-sub">${totalSetsDone} series registradas</div>
        </div>
      </div>`;

    const allExIds = [...ROUTINES.A.exerciseIds, ...ROUTINES.B.exerciseIds];
    const exerciseHistory = allExIds.map((exId) => {
      const ex = EXERCISES[exId];
      const perf = getAllPerformances(exId);
      const latest = perf[0];
      const meta = latest
        ? `Última: ${esc(formatDateShort(latest.date))} · ${esc(latest.code)} · ${esc(latest.sets.map(formatSetShort).join(' · '))}`
        : 'Sin registros todavía';
      const body = perf.length
        ? `<table class="hist-table">
            <thead><tr><th>Fecha</th><th>Máquina</th><th>Series registradas</th></tr></thead>
            <tbody>${perf.slice(0, 12).map((p) => `
              <tr>
                <td>${esc(formatDateShortYear(p.date))}</td>
                <td>${esc(p.code)}</td>
                <td class="sets-summary">${esc(p.sets.map(formatSetShort).join(' · '))}</td>
              </tr>`).join('')}
            </tbody>
          </table>`
        : `<div class="empty-state" style="margin:12px 16px 16px"><strong>Sin registros</strong>Cuando marques series en ${esc(ex.name)}, aparecerán aquí.</div>`;
      return `
        <details class="history-item">
          <summary>
            <span class="hist-main">
              <span class="hist-name">${esc(ex.name)}</span>
              <span class="hist-meta">${meta}</span>
            </span>
            <span class="hist-right"><span class="tag tag-outline">Rutina ${ex.routine}</span>${ic('chevron', 'chev')}</span>
          </summary>
          ${body}
        </details>`;
    }).join('');

    const sessionRecords = Object.keys(state.sessions)
      .filter((d) => sessionHasData(state.sessions[d]))
      .sort().reverse();

    const sessionsHistory = sessionRecords.length ? sessionRecords.map((date) => {
      const rec = state.sessions[date];
      const stats = plannedStatsForSession(rec, date);
      const complete = sessionIsComplete(rec, date);
      const rows = (ROUTINES[rec.routine]?.exerciseIds || []).map((exId) => {
        const entry = rec.exercises?.[exId];
        const sets = performedSets(entry);
        if (!sets.length) return '';
        const ex = EXERCISES[exId];
        const mid = ex.machines[entry.machine] ? entry.machine : '88';
        return `
          <div class="session-ex-row">
            <div>
              <div class="session-ex-name">${esc(ex.name)}</div>
              <div class="session-ex-machine">${esc(ex.machines[mid].code)} · línea ${mid}</div>
            </div>
            <div class="session-ex-sets">${esc(sets.map(formatSetShort).join(' · '))}</div>
          </div>`;
      }).join('');
      return `
        <details class="history-item">
          <summary>
            <span class="hist-main">
              <span class="hist-name">${esc(capitalize(formatDateLong(date, true)))}</span>
              <span class="hist-meta">Rutina ${rec.routine} · ${stats.done}/${stats.total} series</span>
            </span>
            <span class="hist-right">
              <span class="tag ${complete ? '' : 'tag-outline'}">${ic(complete ? 'check' : 'clock')} ${complete ? 'Completada' : 'Parcial'}</span>
              ${ic('chevron', 'chev')}
            </span>
          </summary>
          <div class="session-detail">
            ${rows || '<div class="empty-state" style="margin-top:10px"><strong>Sin series registradas</strong>Sesión finalizada sin detalle de series.</div>'}
            <div class="session-delete-row">
              <button type="button" class="btn btn-danger btn-sm" data-action="delete-session" data-date="${date}">${ic('trash')} Eliminar registro</button>
            </div>
          </div>
        </details>`;
    }).join('') : `<div class="empty-state"><strong>Aún no hay sesiones registradas</strong>Ve a Entrenar, marca tus series y aparecerán aquí.</div>`;

    return `
      <header class="page-head">
        <p class="eyebrow">Tu evolución</p>
        <h1 class="page-title">Progreso</h1>
        <p class="page-sub">Peso corporal, adherencia al plan e historial de cada máquina.</p>
      </header>
      ${weightSection}
      ${statsSection}
      <section class="section-block" aria-labelledby="exHistTitle">
        <div class="section-head">
          <div>
            <h2 id="exHistTitle">Historial por ejercicio</h2>
            <p>Toca un ejercicio para ver sus últimas sesiones y pesos.</p>
          </div>
        </div>
        <div class="history-list">${exerciseHistory}</div>
      </section>
      <section class="section-block" aria-labelledby="sessionHistTitle">
        <div class="section-head">
          <div>
            <h2 id="sessionHistTitle">Sesiones registradas</h2>
            <p>${sessionRecords.length ? `${sessionRecords.length} ${sessionRecords.length === 1 ? 'sesión guardada' : 'sesiones guardadas'} en la tablet.` : 'Aquí verás el detalle de cada sesión.'}</p>
          </div>
        </div>
        <div class="history-list">${sessionsHistory}</div>
      </section>`;
  }

  /* ---------- Vista Ajustes ---------- */

  function renderAjustes() {
    const week = currentPlanWeek();
    return `
      <header class="page-head">
        <p class="eyebrow">Configuración</p>
        <h1 class="page-title">Ajustes</h1>
        <p class="page-sub">Objetivo, semana del plan, instalación y copia de seguridad.</p>
      </header>
      <div class="settings-grid">
        <section class="card settings-card" aria-labelledby="profileTitle">
          <h2 id="profileTitle">Peso y objetivo</h2>
          <p>El peso objetivo se pidió al empezar. Puedes actualizarlo cuando quieras: el progreso y el historial se conservan.</p>
          <form data-form="profile" novalidate>
            <div class="form-row">
              <div class="field">
                <label for="startWeightInput">Peso de partida (kg)</label>
                <input id="startWeightInput" name="startWeight" type="text" inputmode="decimal" autocomplete="off" value="${esc(String(state.settings.startWeight))}" required>
              </div>
              <div class="field">
                <label for="goalWeightInput">Peso objetivo (kg)</label>
                <input id="goalWeightInput" name="goalWeight" type="text" inputmode="decimal" autocomplete="off" value="${esc(String(state.settings.goalWeight))}" required>
              </div>
            </div>
            <button class="btn btn-primary" type="submit">Guardar objetivo</button>
          </form>
        </section>

        <section class="card settings-card" aria-labelledby="weekSettingsTitle">
          <h2 id="weekSettingsTitle">Semana del plan</h2>
          <p>Las semanas 1–2 usan 2 series por ejercicio; desde la semana 3 pasan a 3 series (10–12 reps).</p>
          <form data-form="week" novalidate>
            <div class="week-stepper">
              <label class="field-label" for="weekInput" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Semana actual</label>
              <button type="button" class="stepper-btn" data-action="week-step" data-delta="-1" aria-label="Semana anterior">${ic('minus')}</button>
              <input id="weekInput" name="week" type="number" inputmode="numeric" min="1" max="99" value="${week}" aria-describedby="weekHint">
              <button type="button" class="stepper-btn" data-action="week-step" data-delta="1" aria-label="Semana siguiente">${ic('plus')}</button>
              <button class="btn btn-primary" type="submit">Guardar semana</button>
            </div>
            <p class="week-status-text" id="weekStatus">Ahora: <strong>Semana ${week}</strong> · ${week <= 2 ? '2 series por ejercicio' : '3 series por ejercicio (10–12 reps)'}</p>
            <p class="hint" id="weekHint">La semana avanza automáticamente cada lunes. Si empiezas más tarde o quieres repetir una semana, ajústala aquí.</p>
          </form>
        </section>

        <section class="card settings-card" aria-labelledby="installTitle">
          <h2 id="installTitle">Instalar en la tablet</h2>
          <p>Puedes usar el cuaderno como una app en pantalla completa y sin conexión.</p>
          <ol class="install-steps">
            <li>Abre esta página en <strong>Chrome</strong> desde su dirección web.</li>
            <li>Toca el menú <strong>⋮</strong> y elige <strong>Añadir a pantalla de inicio</strong> o <strong>Instalar app</strong>.</li>
            <li>Confirma: aparecerá el icono de Cuaderno SHUA junto a tus apps.</li>
          </ol>
          <button class="btn btn-primary" type="button" data-action="install" ${ui.deferredInstall ? '' : 'hidden'}>${ic('install')} Instalar app ahora</button>
        </section>

        <section class="card settings-card" aria-labelledby="dataTitle">
          <h2 id="dataTitle">Datos y copia de seguridad</h2>
          <p>Tus datos se guardan solo en este dispositivo. Exporta una copia de vez en cuando para no perderlos si borras los datos de Chrome o cambias de tablet.</p>
          <div class="settings-actions">
            <button class="btn btn-outline" type="button" data-action="export">${ic('download')} Exportar copia (.json)</button>
            <button class="btn btn-outline" type="button" data-action="import">${ic('upload')} Importar copia</button>
            <button class="btn btn-danger" type="button" data-action="reset-all">${ic('trash')} Borrar todos los datos</button>
          </div>
          <p class="hint">Se guardan ajustes, sesiones, pesos corporales y registro de bici.</p>
        </section>
      </div>`;
  }

  /* ---------- Datos: exportar, importar, instalar ---------- */

  function exportData() {
    const payload = {
      app: 'cuaderno-shua',
      version: 1,
      exportedAt: new Date().toISOString(),
      settings: state.settings,
      sessions: state.sessions,
      bike: state.bike,
      weights: state.weights
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cuaderno-shua-${todayISO()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2500);
    showToast('Copia de seguridad exportada');
  }

  function handleImportFile(file) {
    if (!file) return;
    file.text().then((text) => {
      let data;
      try {
        data = JSON.parse(text);
      } catch (err) {
        throw new Error('json');
      }
      if (!data || typeof data !== 'object' || !data.settings || parseNum(data.settings.startWeight) === null || parseNum(data.settings.goalWeight) === null) {
        throw new Error('shape');
      }
      const imported = normalizeState(data);
      imported.settings.onboarded = true;
      openConfirm({
        title: '¿Importar copia de seguridad?',
        message: 'Se reemplazarán los datos actuales de la tablet (ajustes, sesiones, pesos y bici) por los de la copia. Esta acción no se puede deshacer.',
        confirmText: 'Importar copia',
        onConfirm: () => {
          state = imported;
          save();
          history.replaceState(null, '', '#hoy');
          render();
          showToast('Copia importada correctamente');
        }
      });
    }).catch(() => {
      showToast('No se pudo importar: el archivo no es una copia válida.', 'error');
    });
  }

  function promptInstall() {
    if (!ui.deferredInstall) {
      showToast('Usa el menú ⋮ de Chrome y elige «Añadir a pantalla de inicio».');
      return;
    }
    const evt = ui.deferredInstall;
    ui.deferredInstall = null;
    try {
      evt.prompt();
      evt.userChoice.then((choice) => {
        if (choice && choice.outcome === 'accepted') showToast('Instalando Cuaderno SHUA…');
        else showToast('Instalación cancelada');
        if (currentTab() === 'ajustes') render();
      }).catch(() => { if (currentTab() === 'ajustes') render(); });
    } catch (err) {
      showToast('No se pudo abrir la instalación. Usa el menú de Chrome.');
    }
  }

  /* ---------- Acciones de la interfaz ---------- */

  function updateWeekStatus() {
    const input = document.getElementById('weekInput');
    const el = document.getElementById('weekStatus');
    if (!input || !el) return;
    const v = Number(input.value);
    if (!Number.isInteger(v) || v < 1 || v > 99) {
      el.textContent = 'Introduce una semana entre 1 y 99.';
      return;
    }
    el.innerHTML = `Ahora: <strong>Semana ${v}</strong> · ${v <= 2 ? '2 series por ejercicio' : '3 series por ejercicio (10–12 reps)'}`;
  }

  function handleAction(btn) {
    const action = btn.dataset.action;
    if (!action) return;

    if (action === 'toggle-bike') {
      const date = btn.dataset.date;
      if (state.bike[date]) delete state.bike[date];
      else state.bike[date] = true;
      save();
      render();
      showToast(state.bike[date] ? 'Bici de 60 min marcada como completada' : 'Bici desmarcada');
      return;
    }

    if (action === 'pick-machine') {
      const { date, ex: exId, machine } = btn.dataset;
      const ex = EXERCISES[exId];
      if (!ex || !ex.machines[machine]) return;
      const entry = ensureExercise(date, exId);
      entry.machine = machine;
      save();
      render();
      return;
    }

    if (action === 'toggle-set') {
      const { date, ex: exId } = btn.dataset;
      const idx = Number(btn.dataset.set);
      const ex = EXERCISES[exId];
      if (!ex) return;
      const entry = ensureExercise(date, exId);
      const planned = ex[stageForDate(date)].sets;
      ensureSets(entry, planned);
      while (entry.sets.length <= idx) entry.sets.push({ kg: '', reps: '', done: false });
      const s = entry.sets[idx];
      if (!s) return;
      s.done = !s.done;
      save();
      render();
      return;
    }

    if (action === 'use-last') {
      const { date, ex: exId, machine } = btn.dataset;
      const last = getLastPerformance(exId, machine, date);
      if (!last) return;
      const ex = EXERCISES[exId];
      const entry = ensureExercise(date, exId);
      entry.machine = machine;
      const planned = ex[stageForDate(date)].sets;
      ensureSets(entry, planned);
      let count = 0;
      for (let i = 0; i < planned; i++) {
        const src = last.sets[i] || last.sets[last.sets.length - 1];
        const kg = src ? parseNum(src.kg) : null;
        if (kg !== null) {
          entry.sets[i].kg = formatInputNumber(kg);
          count++;
        }
      }
      save();
      render();
      showToast(count ? 'Pesos de la última sesión aplicados' : 'La última sesión no tiene pesos guardados');
      return;
    }

    if (action === 'open-photo') {
      openPhotoModal(btn.dataset.ex, btn.dataset.machine || '88');
      return;
    }

    if (action === 'close-modal' || action === 'confirm-cancel') {
      closeModal();
      return;
    }

    if (action === 'confirm-ok') {
      const cb = confirmCallback;
      confirmCallback = null;
      closeModal();
      if (cb) cb();
      return;
    }

    if (action === 'set-routine') {
      const date = todayISO();
      const routine = btn.dataset.routine === 'B' ? 'B' : 'A';
      const rec = ensureSession(date, routine);
      rec.routine = routine;
      save();
      render();
      return;
    }

    if (action === 'finish-session') {
      const date = btn.dataset.date;
      const rec = state.sessions[date];
      if (!rec || !sessionHasData(rec)) {
        showToast('Marca o registra al menos una serie antes de finalizar.', 'error');
        return;
      }
      const stats = plannedStatsForSession(rec, date);
      const markFinished = () => {
        rec.finishedAt = new Date().toISOString();
        save();
        render();
        showToast('Sesión finalizada');
      };
      if (stats.done >= stats.total) {
        markFinished();
      } else {
        openConfirm({
          title: '¿Finalizar sesión?',
          message: `Has completado ${stats.done} de ${stats.total} series. Puedes finalizarla igualmente o volver para terminar las que faltan.`,
          confirmText: 'Finalizar sesión',
          onConfirm: markFinished
        });
      }
      return;
    }

    if (action === 'reopen-session') {
      const date = btn.dataset.date;
      const rec = state.sessions[date];
      if (rec) {
        rec.finishedAt = null;
        save();
        render();
        showToast('Sesión abierta de nuevo para editar');
      }
      return;
    }

    if (action === 'delete-weight') {
      const date = btn.dataset.date;
      const idx = state.weights.findIndex((w) => w.date === date);
      if (idx > -1) {
        state.weights.splice(idx, 1);
        save();
        render();
        showToast('Registro de peso eliminado');
      }
      return;
    }

    if (action === 'delete-session') {
      const date = btn.dataset.date;
      openConfirm({
        title: '¿Eliminar esta sesión?',
        message: `Se borrarán las series y pesos registrados el ${formatDateLong(date, true)}. No se puede deshacer.`,
        confirmText: 'Eliminar sesión',
        danger: true,
        onConfirm: () => {
          delete state.sessions[date];
          save();
          render();
          showToast('Sesión eliminada');
        }
      });
      return;
    }

    if (action === 'reset-all') {
      openConfirm({
        title: '¿Borrar todos los datos?',
        message: 'Se eliminarán el objetivo, las sesiones, los pesos corporales y el registro de bici de esta tablet. Exporta antes una copia si quieres conservarlos.',
        confirmText: 'Borrar todo',
        danger: true,
        onConfirm: () => {
          state = defaultState();
          save();
          history.replaceState(null, '', '#hoy');
          render();
          showToast('Datos borrados');
        }
      });
      return;
    }

    if (action === 'export') {
      exportData();
      return;
    }

    if (action === 'import') {
      importInput.click();
      return;
    }

    if (action === 'install') {
      promptInstall();
      return;
    }

    if (action === 'week-step') {
      const input = document.getElementById('weekInput');
      if (!input) return;
      const delta = Number(btn.dataset.delta) || 0;
      const current = Number.isInteger(Number(input.value)) ? Number(input.value) : 1;
      input.value = clamp(current + delta, 1, 99);
      updateWeekStatus();
      return;
    }

    if (action === 'timer-start') {
      startRest(Number(btn.dataset.seconds) || 60);
      return;
    }
    if (action === 'timer-add') {
      addRest(15);
      return;
    }
    if (action === 'timer-restart') {
      startRest(timer.duration || 60);
      return;
    }
    if (action === 'timer-stop' || action === 'timer-dismiss') {
      stopRest();
      return;
    }
  }

  function handleClick(e) {
    const actionEl = e.target.closest('[data-action]');
    if (actionEl) {
      handleAction(actionEl);
      return;
    }
    const photoStage = e.target.closest('[data-photo-stage]');
    if (photoStage) {
      photoStage.classList.toggle('is-zoomed');
      return;
    }
    if (e.target.matches && e.target.matches('[data-modal-backdrop]')) {
      closeModal();
    }
  }

  function handleInput(e) {
    const inp = e.target.closest('[data-set-input]');
    if (inp) {
      const { date, ex: exId, set, field } = inp.dataset;
      const ex = EXERCISES[exId];
      if (!ex || (field !== 'kg' && field !== 'reps')) return;
      const entry = ensureExercise(date, exId);
      const planned = ex[stageForDate(date)].sets;
      ensureSets(entry, planned);
      const idx = Number(set);
      while (entry.sets.length <= idx) entry.sets.push({ kg: '', reps: '', done: false });
      if (entry.sets[idx]) {
        entry.sets[idx][field] = inp.value;
        save();
      }
      return;
    }
    if (e.target.id === 'weekInput') updateWeekStatus();
  }

  function setOnboardingError(message) {
    const el = document.getElementById('goalError');
    if (!el) return;
    el.textContent = message;
    el.hidden = !message;
  }

  function handleSubmit(e) {
    const form = e.target.closest('form[data-form]');
    if (!form) return;
    e.preventDefault();
    const kind = form.dataset.form;
    const fd = new FormData(form);

    if (kind === 'onboarding') {
      const goal = parseNum(fd.get('goalWeight'));
      const start = parseNum(fd.get('startWeight'));
      if (goal === null || goal < 30 || goal > 300) {
        setOnboardingError('Introduce un peso objetivo válido en kg (entre 30 y 300).');
        return;
      }
      if (start === null || start < 30 || start > 300) {
        setOnboardingError('Introduce un peso de partida válido en kg (entre 30 y 300).');
        return;
      }
      if (start <= goal) {
        setOnboardingError('El peso objetivo debe ser menor que el peso de partida para este plan.');
        return;
      }
      setOnboardingError('');
      state.settings.goalWeight = goal;
      state.settings.startWeight = start;
      state.settings.planStartMonday = toISO(mondayOf(todayDate()));
      state.settings.onboarded = true;
      save();
      if (location.hash && location.hash !== '#hoy') history.replaceState(null, '', '#hoy');
      render();
      showToast('Objetivo guardado. ¡A entrenar!');
      return;
    }

    if (kind === 'profile') {
      const start = parseNum(fd.get('startWeight'));
      const goal = parseNum(fd.get('goalWeight'));
      if (start === null || start < 30 || start > 300 || goal === null || goal < 30 || goal > 300) {
        showToast('Introduce pesos válidos en kg (entre 30 y 300).', 'error');
        return;
      }
      if (goal >= start) {
        showToast('El peso objetivo debe ser menor que el peso de partida.', 'error');
        return;
      }
      state.settings.startWeight = start;
      state.settings.goalWeight = goal;
      save();
      render();
      showToast('Objetivo actualizado');
      return;
    }

    if (kind === 'week') {
      const raw = String(fd.get('week') || '').trim();
      const week = Number(raw);
      if (!Number.isInteger(week) || week < 1 || week > 99) {
        showToast('Introduce una semana entre 1 y 99.', 'error');
        return;
      }
      setCurrentPlanWeek(week);
      save();
      render();
      showToast(`Semana ${week} guardada`);
      return;
    }

    if (kind === 'weight') {
      const dateStr = String(fd.get('date') || '').trim();
      const kg = parseNum(fd.get('kg'));
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
        showToast('Introduce una fecha válida.', 'error');
        return;
      }
      if (dateStr > todayISO()) {
        showToast('La fecha no puede ser futura.', 'error');
        return;
      }
      if (kg === null || kg < 30 || kg > 300) {
        showToast('Introduce un peso válido en kg (entre 30 y 300).', 'error');
        return;
      }
      const existing = state.weights.find((w) => w.date === dateStr);
      if (existing) existing.kg = kg;
      else state.weights.push({ date: dateStr, kg });
      state.weights.sort((a, b) => a.date.localeCompare(b.date));
      save();
      render();
      showToast('Peso registrado');
      return;
    }
  }

  /* ---------- Inicio ---------- */

  function init() {
    if (!location.hash || !TABS.includes(location.hash.replace('#', ''))) {
      history.replaceState(null, '', '#hoy');
    }
    document.addEventListener('click', handleClick);
    document.addEventListener('input', handleInput);
    document.addEventListener('submit', handleSubmit);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalRoot.querySelector('.modal-backdrop')) closeModal();
    });
    window.addEventListener('hashchange', () => {
      if (!modalRoot.querySelector('.onboarding-backdrop')) closeModal();
      render();
      window.scrollTo(0, 0);
    });
    importInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      handleImportFile(file);
    });
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      ui.deferredInstall = e;
      if (state.settings.onboarded && currentTab() === 'ajustes') render();
    });
    window.addEventListener('appinstalled', () => {
      ui.deferredInstall = null;
      showToast('Cuaderno SHUA instalado en la tablet');
      if (state.settings.onboarded && currentTab() === 'ajustes') render();
    });
    render();
  }

  init();
})();
