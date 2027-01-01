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

  const CARDIO_TYPES = {
    bici: { label: 'Bici', name: 'bici estática', title: 'Bici estática', icon: 'bike', defaultMin: 60 },
    eliptica: { label: 'Elíptica', name: 'elíptica', title: 'Elíptica', icon: 'elliptical', defaultMin: 45 },
    cinta: { label: 'Cinta', name: 'cinta de correr', title: 'Cinta de correr', icon: 'treadmill', defaultMin: 45 }
  };
  const CARDIO_ORDER = ['bici', 'eliptica', 'cinta'];
  const CARDIO_DEFAULT_TARGETS = { bici: 60, eliptica: 45, cinta: 45 };
  const CARDIO_MIN_MINUTES = 1;
  const CARDIO_MAX_MINUTES = 300;
  const CARDIO_QUICK_MINUTES = [30, 45, 60, 75, 90];

  const KCAL_MIN = 1;
  const KCAL_MAX = 3000;
  const STRENGTH_MET = 4.0;
  const STRENGTH_MIN_PER_SET = 3;
  const SEX_OPTIONS = [
    { value: 'm', label: 'Hombre' },
    { value: 'f', label: 'Mujer' }
  ];
  const PROFILE_LIMITS = { nameMax: 40, ageMin: 10, ageMax: 120, heightMin: 100, heightMax: 250 };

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
  function formatKcal(n) {
    const num = Number(n);
    if (!Number.isFinite(num)) return '0';
    return new Intl.NumberFormat('es-ES', { maximumFractionDigits: 0 }).format(Math.round(num));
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
  function sexOptionsHtml(selected) {
    return SEX_OPTIONS.map((o) => `<option value="${o.value}"${selected === o.value ? ' selected' : ''}>${o.label}</option>`).join('');
  }

  /* ---------- Estado y almacenamiento ---------- */

  function normalizeCardioTargets(raw) {
    const out = { ...CARDIO_DEFAULT_TARGETS };
    if (!raw || typeof raw !== 'object') return out;
    for (const type of CARDIO_ORDER) {
      const value = parseNum(raw[type]);
      if (value === null || !Number.isFinite(value)) continue;
      const rounded = Math.round(value);
      if (rounded >= CARDIO_MIN_MINUTES && rounded <= CARDIO_MAX_MINUTES) out[type] = rounded;
    }
    return out;
  }

  function defaultState() {
    return {
      version: 3,
      settings: {
        onboarded: false,
        name: '',
        sex: '',
        age: null,
        heightCm: null,
        startWeight: 96,
        goalWeight: 82,
        planStartMonday: toISO(mondayOf(new Date())),
        cardioTargets: { ...CARDIO_DEFAULT_TARGETS }
      },
      sessions: {},
      cardio: {},
      weights: []
    };
  }

  function normalizeState(data) {
    const base = defaultState();
    if (!data || typeof data !== 'object') return base;
    const st = data.settings && typeof data.settings === 'object' ? data.settings : {};
    const start = parseNum(st.startWeight);
    const goal = parseNum(st.goalWeight);
    const rawAge = parseNum(st.age);
    const rawHeight = parseNum(st.heightCm);
    const age = rawAge !== null && Number.isFinite(rawAge) && rawAge >= PROFILE_LIMITS.ageMin && rawAge <= PROFILE_LIMITS.ageMax
      ? Math.round(rawAge) : null;
    const heightCm = rawHeight !== null && Number.isFinite(rawHeight) && rawHeight >= PROFILE_LIMITS.heightMin && rawHeight <= PROFILE_LIMITS.heightMax
      ? Math.round(rawHeight) : null;
    const settings = {
      onboarded: !!st.onboarded,
      name: typeof st.name === 'string' ? st.name.trim().slice(0, PROFILE_LIMITS.nameMax) : '',
      sex: st.sex === 'm' || st.sex === 'f' ? st.sex : '',
      age,
      heightCm,
      startWeight: start !== null ? start : 96,
      goalWeight: goal !== null ? goal : 82,
      planStartMonday: /^\d{4}-\d{2}-\d{2}$/.test(String(st.planStartMonday || '')) ? st.planStartMonday : base.settings.planStartMonday,
      cardioTargets: normalizeCardioTargets(st.cardioTargets)
    };
    const out = { version: 3, settings, sessions: {}, cardio: {}, weights: [] };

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
    const addCardio = (date, value) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || out.cardio[date]) return;
      if (value === true) {
        out.cardio[date] = { type: 'bici', minutes: CARDIO_TYPES.bici.defaultMin, kcal: null };
        return;
      }
      if (!value || typeof value !== 'object') return;
      if (!CARDIO_TYPES[value.type]) return;
      const rawMinutes = parseNum(value.minutes);
      if (rawMinutes === null || rawMinutes < CARDIO_MIN_MINUTES) return;
      const rawKcal = parseNum(value.kcal);
      const kcal = rawKcal !== null && Number.isFinite(rawKcal) && rawKcal >= KCAL_MIN
        ? clamp(Math.round(rawKcal), KCAL_MIN, KCAL_MAX) : null;
      out.cardio[date] = {
        type: value.type,
        minutes: clamp(Math.round(rawMinutes), CARDIO_MIN_MINUTES, CARDIO_MAX_MINUTES),
        kcal
      };
    };
    if (data.cardio && typeof data.cardio === 'object' && !Array.isArray(data.cardio)) {
      for (const [date, value] of Object.entries(data.cardio)) addCardio(date, value);
    }
    if (data.bike && typeof data.bike === 'object' && !Array.isArray(data.bike)) {
      for (const [date, value] of Object.entries(data.bike)) {
        if (value) addCardio(date, value);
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

  /* ---------- Cardio ---------- */

  function cardioEntry(iso) {
    const entry = state.cardio[iso];
    if (!entry || !CARDIO_TYPES[entry.type]) return null;
    return entry;
  }

  function cardioTarget(type) {
    const target = state.settings.cardioTargets?.[type];
    if (Number.isInteger(target) && target >= CARDIO_MIN_MINUTES && target <= CARDIO_MAX_MINUTES) return target;
    return CARDIO_TYPES[type]?.defaultMin || 45;
  }

  function cardioInfo(iso) {
    const entry = cardioEntry(iso);
    if (!entry) return null;
    const def = CARDIO_TYPES[entry.type];
    const target = cardioTarget(entry.type);
    const delta = entry.minutes - target;
    return { ...entry, def, target, delta, met: delta >= 0 };
  }

  function lastCardioMinutes(type) {
    let latest = null;
    for (const [date, entry] of Object.entries(state.cardio)) {
      if (!entry || entry.type !== type || !CARDIO_TYPES[entry.type]) continue;
      if (!latest || date > latest.date) latest = { date, minutes: entry.minutes };
    }
    return latest ? latest.minutes : CARDIO_TYPES[type].defaultMin;
  }

  /* ---------- Calorías ---------- */

  function profileIsComplete() {
    const s = state.settings;
    return (s.sex === 'm' || s.sex === 'f') &&
      Number.isInteger(s.age) && s.age >= PROFILE_LIMITS.ageMin && s.age <= PROFILE_LIMITS.ageMax &&
      Number.isInteger(s.heightCm) && s.heightCm >= PROFILE_LIMITS.heightMin && s.heightCm <= PROFILE_LIMITS.heightMax;
  }

  function kcalWeight() {
    const entry = latestWeightEntry();
    const w = entry ? Number(entry.kg) : Number(state.settings.startWeight);
    return Number.isFinite(w) && w > 0 ? w : null;
  }

  // Gasto por minuto de fuerza (kcal/min): MET × (BMR / 1440).
  // BMR con Mifflin-St Jeor si el perfil está completo; si no, referencia neutra (170 cm, 30 años, media).
  function strengthKcalPerMinute() {
    const weight = kcalWeight();
    if (weight === null) return 0;
    const s = state.settings;
    let bmr;
    if (profileIsComplete()) {
      bmr = 10 * weight + 6.25 * s.heightCm - 5 * s.age + (s.sex === 'm' ? 5 : -161);
    } else {
      bmr = 10 * weight + 6.25 * 170 - 5 * 30 - 78;
    }
    return STRENGTH_MET * Math.max(bmr, 800) / 1440;
  }

  function completedSetCount(rec) {
    let count = 0;
    for (const entry of Object.values(rec?.exercises || {})) {
      for (const s of entry?.sets || []) {
        if (s && s.done === true) count++;
      }
    }
    return count;
  }

  function strengthSessionKcal(rec) {
    const sets = completedSetCount(rec);
    if (!sets) return 0;
    return Math.round(strengthKcalPerMinute() * sets * STRENGTH_MIN_PER_SET);
  }

  function cardioKcal(iso) {
    const entry = cardioEntry(iso);
    return entry && Number.isFinite(entry.kcal) && entry.kcal > 0 ? Math.round(entry.kcal) : 0;
  }

  function dayKcal(iso) {
    const strength = strengthSessionKcal(state.sessions[iso]);
    const cardio = cardioKcal(iso);
    return { strength, cardio, total: strength + cardio };
  }

  function weekKcal() {
    const monday = mondayOf(todayDate());
    let strength = 0;
    let cardio = 0;
    for (let i = 0; i < 7; i++) {
      const day = dayKcal(toISO(addDays(monday, i)));
      strength += day.strength;
      cardio += day.cardio;
    }
    return { strength, cardio, total: strength + cardio };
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
          <p class="onboarding-intro">Cuéntanos un poco sobre ti para estimar las calorías de tus entrenamientos. Solo lo pedimos esta primera vez; después podrás cambiarlo en Ajustes.</p>
          <form data-form="onboarding" novalidate>
            <div class="field onboarding-name">
              <label for="profileName">Nombre</label>
              <input id="profileName" name="name" type="text" autocomplete="given-name" maxlength="${PROFILE_LIMITS.nameMax}" value="${esc(state.settings.name || '')}" required>
            </div>
            <div class="form-row">
              <div class="field">
                <label for="profileSex">Sexo</label>
                <select id="profileSex" name="sex" required>
                  <option value="">Elige…</option>
                  ${sexOptionsHtml(state.settings.sex)}
                </select>
              </div>
              <div class="field">
                <label for="profileAge">Edad (años)</label>
                <input id="profileAge" name="age" type="number" inputmode="numeric" min="${PROFILE_LIMITS.ageMin}" max="${PROFILE_LIMITS.ageMax}" step="1" value="${state.settings.age ?? ''}" required>
              </div>
            </div>
            <div class="form-row">
              <div class="field">
                <label for="profileHeight">Altura (cm)</label>
                <input id="profileHeight" name="height" type="number" inputmode="numeric" min="${PROFILE_LIMITS.heightMin}" max="${PROFILE_LIMITS.heightMax}" step="1" value="${state.settings.heightCm ?? ''}" required>
              </div>
              <div class="field">
                <label for="startWeight">Peso de partida (kg)</label>
                <input id="startWeight" name="startWeight" type="text" inputmode="decimal" autocomplete="off" value="${esc(String(state.settings.startWeight || 96))}" required>
              </div>
            </div>
            <div class="field goal-field">
              <label for="goalWeight">Peso objetivo (kg)</label>
              <div class="goal-input-wrap">
                <input id="goalWeight" name="goalWeight" type="text" inputmode="decimal" autocomplete="off" value="${esc(String(state.settings.goalWeight || 82))}" required aria-describedby="goalError">
                <span>kg</span>
              </div>
            </div>
            <div class="onboarding-plan">
              <span>${ic('dumbbell')} Rutinas A y B en máquinas SHUA (líneas 88 y 68)</span>
              <span>${ic('bike')} Cardio de lunes a viernes: bici, elíptica o cinta</span>
              <span>${ic('flame')} Calorías de fuerza estimadas y cardio anotado a mano</span>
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
    if (tab === 'hoy') {
      view.innerHTML = renderHoy();
      scrollWeekStripToToday();
    } else if (tab === 'entrenar') view.innerHTML = renderEntrenar();
    else if (tab === 'progreso') view.innerHTML = renderProgreso();
    else view.innerHTML = renderAjustes();
    renderRestDock();
  }

  /* ---------- Vista Hoy ---------- */

  function kcalHeroChip(iso) {
    const k = dayKcal(iso);
    return `<span class="hero-chip hero-kcal-chip">${ic('flame')} ≈ ${formatKcal(k.total)} kcal hoy</span>`;
  }

  function renderHoy() {
    const today = todayDate();
    const iso = toISO(today);
    const dateLabel = capitalize(formatDateLong(iso));
    const greeting = state.settings.name ? `Hola, ${state.settings.name}` : 'Hoy';
    const sched = scheduledType(today);
    const week = currentPlanWeek();
    const cardio = cardioInfo(iso);
    const cardioHeroChip = (extra = false) => {
      if (!cardio) return '';
      const status = cardio.met ? (extra ? 'extra completada' : 'completada') : 'parcial';
      return `<span class="hero-chip">${ic(cardio.met ? 'check' : cardio.def.icon)} ${cardio.def.label} ${cardio.minutes}′ ${status}</span>`;
    };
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
              <p class="hero-eyebrow">${esc(greeting)} · ${esc(dateLabel)}</p>
              <h1 id="heroTitle">Rutina ${routine}</h1>
              <p class="hero-desc">${esc(ROUTINES[routine].intro)}</p>
              <div class="hero-meta">
                <span class="hero-chip">${ic('dumbbell')} 5 ejercicios</span>
                <span class="hero-chip">${ic('target')} Semana ${week} · ${week <= 2 ? '2 series' : '3 series'}</span>
                ${cardio
                  ? cardioHeroChip(false)
                  : `<span class="hero-chip">${ic('bike')} + cardio: bici ${cardioTarget('bici')}′</span>`}
                ${kcalHeroChip(iso)}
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
      const rec = state.sessions[iso];
      const extraStrength = !!(rec && sessionHasData(rec));
      const targetBici = cardioTarget('bici');
      const title = cardio ? `${cardio.def.label} + movilidad` : 'Bici + movilidad';
      const desc = cardio
        ? (cardio.met
            ? `Sesión aeróbica completada: ${cardio.minutes} min de ${cardio.def.name} (objetivo ${cardio.target} min${cardio.delta > 0 ? `, +${cardio.delta} min` : ''}) y movilidad articular suave al terminar.`
            : `Has registrado ${cardio.minutes} min de ${cardio.def.name}; te faltan ${Math.abs(cardio.delta)} min para el objetivo de ${cardio.target} min.`)
        : `Sesión aeróbica de ${targetBici} min de bicicleta estática (u otra modalidad con su objetivo) a ritmo conversacional y movilidad articular suave al terminar.`;
      const cardioChips = cardio
        ? `<span class="hero-chip">${ic(cardio.def.icon)} ${cardio.def.label} ${cardio.minutes} min</span>
           <span class="hero-chip">${ic(cardio.met ? 'check' : 'clock')} ${cardio.met ? 'Objetivo completado' : `Faltan ${Math.abs(cardio.delta)} min`}</span>`
        : `<span class="hero-chip">${ic('bike')} Bici ${targetBici} min</span>
           <span class="hero-chip">${ic('clock')} Pendiente hoy</span>`;
      hero = `
        <section class="hero-card is-cardio" aria-labelledby="heroTitle">
          <div class="hero-grid">
            <div class="hero-main">
              <p class="hero-eyebrow">${esc(greeting)} · ${esc(dateLabel)}</p>
              <h1 id="heroTitle">${title}</h1>
              <p class="hero-desc">${esc(desc)}</p>
              <div class="hero-meta">
                ${cardioChips}
                ${extraStrength
                  ? `<span class="hero-chip">${ic('dumbbell')} Fuerza extra registrada</span>`
                  : `<span class="hero-chip">${ic('dumbbell')} Sin fuerza programada</span>`}
                ${kcalHeroChip(iso)}
              </div>
            </div>
            <div class="hero-actions">
              <a class="btn btn-light" href="#entrenar">${ic('dumbbell')} Abrir entrenamiento</a>
            </div>
          </div>
        </section>`;
    } else {
      const rec = state.sessions[iso];
      const hasData = !!(rec && sessionHasData(rec));
      if (hasData) {
        const routine = rec.routine;
        const stats = plannedStatsForSession(rec, iso);
        const pct = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;
        const complete = sessionIsComplete(rec, iso);
        const cta = complete ? 'Revisar entrenamiento' : stats.done > 0 ? 'Continuar entrenamiento' : 'Empezar entrenamiento';
        hero = `
          <section class="hero-card" aria-labelledby="heroTitle">
            <div class="hero-grid">
              <div class="hero-main">
                <p class="hero-eyebrow">${esc(greeting)} · ${esc(dateLabel)}</p>
                <h1 id="heroTitle">Sesión extra</h1>
                <p class="hero-desc">Rutina ${routine} · ${esc(ROUTINES[routine].intro)}. Registrada fuera del plan de hoy.</p>
                <div class="hero-meta">
                  <span class="hero-chip">${ic('dumbbell')} 5 ejercicios</span>
                  <span class="hero-chip">${ic('target')} Semana ${week} · ${week <= 2 ? '2 series' : '3 series'}</span>
                  ${cardio
                    ? cardioHeroChip(true)
                    : `<span class="hero-chip">${ic('info')} Fuera del plan de hoy</span>`}
                  ${kcalHeroChip(iso)}
                </div>
              </div>
              <div class="hero-actions">
                <div class="hero-progress-label"><span>${stats.done} de ${stats.total} series</span><span>${pct}%</span></div>
                <div class="hero-progress-track" role="progressbar" aria-label="Progreso de la sesión extra de hoy" aria-valuemin="0" aria-valuemax="${stats.total}" aria-valuenow="${stats.done}"><div class="hero-progress-fill" style="width:${pct}%"></div></div>
                <a class="btn btn-light" href="#entrenar">${ic(complete ? 'check' : 'dumbbell')} ${cta}</a>
              </div>
            </div>
          </section>`;
      } else {
        let restDesc;
        let restChip;
        if (cardio) {
          if (cardio.met) {
            restDesc = `Hoy tocaba descanso, pero ya has sumado ${cardio.minutes} min de ${cardio.def.name}. Recupera y vuelve con ganas a la próxima sesión.`;
            restChip = `<span class="hero-chip">${ic('check')} ${cardio.def.label} ${cardio.minutes}′ extra completada</span>`;
          } else {
            restDesc = `Hoy tocaba descanso y has registrado ${cardio.minutes} min de ${cardio.def.name}; te faltan ${Math.abs(cardio.delta)} min para el objetivo de ${cardio.target} min.`;
            restChip = `<span class="hero-chip">${ic(cardio.def.icon)} ${cardio.def.label} ${cardio.minutes}′ extra parcial</span>`;
          }
        } else {
          restDesc = 'Hoy no hay fuerza ni cardio en el plan. Recupera y vuelve con ganas a la próxima sesión.';
          restChip = `<span class="hero-chip">${ic('dumbbell')} Plan de lunes a viernes</span>`;
        }
        hero = `
          <section class="hero-card is-rest" aria-labelledby="heroTitle">
            <div class="hero-grid">
              <div class="hero-main">
                <p class="hero-eyebrow">${esc(greeting)} · ${esc(dateLabel)}</p>
                <h1 id="heroTitle">Descanso</h1>
                <p class="hero-desc">${esc(restDesc)}</p>
                <div class="hero-meta">
                  <span class="hero-chip">${ic('moon')} Fin de semana</span>
                  ${restChip}
                  ${kcalHeroChip(iso)}
                </div>
              </div>
            </div>
          </section>`;
      }
    }

    const cardioDesc = sched === 'cardio'
      ? `Toca la modalidad que hagas y anota los minutos. El plan marca bici (${cardioTarget('bici')} min); también puedes elegir elíptica o cinta.`
      : sched === 'rest'
        ? 'Sesión extra opcional: elige modalidad y anota los minutos que hagas.'
        : 'Después de la fuerza, si haces cardio elige modalidad y anota los minutos.';
    const cardioStatusTag = cardio
      ? (cardio.met
          ? `<span class="tag">${ic('check')} Objetivo</span>`
          : `<span class="tag tag-outline">${ic('clock')} Parcial</span>`)
      : (sched === 'cardio'
          ? `<span class="tag tag-outline">${ic('clock')} Pendiente</span>`
          : `<span class="tag tag-outline">${ic('info')} Opcional</span>`);
    const cardioTypeButtons = CARDIO_ORDER.map((type) => {
      const def = CARDIO_TYPES[type];
      const active = !!(cardio && cardio.type === type);
      return `
        <button type="button" class="cardio-type ${active ? 'is-active' : ''}" data-action="open-cardio" data-date="${iso}" data-type="${type}" aria-pressed="${active ? 'true' : 'false'}">
          ${ic(def.icon)}
          <span class="cardio-type-label">${def.label}</span>
          <span class="cardio-type-target">Objetivo ${cardioTarget(type)}′</span>
        </button>`;
    }).join('');
    const cardioRecord = cardio ? `
      <div class="cardio-record ${cardio.met ? 'is-met' : ''}">
        <div class="cardio-record-top">
          <span class="cardio-record-icon" aria-hidden="true">${ic(cardio.def.icon)}</span>
          <div class="cardio-record-copy">
            <strong>${cardio.def.title} · ${cardio.minutes} min · ${formatKcal(cardio.kcal || 0)} kcal</strong>
            <span>${cardio.met
              ? `Objetivo ${cardio.target}′ cumplido${cardio.delta > 0 ? ` · +${cardio.delta}′ extra` : ''}`
              : `Faltan ${Math.abs(cardio.delta)}′ para el objetivo de ${cardio.target}′`}</span>
          </div>
        </div>
        <div class="cardio-record-actions">
          <button type="button" class="btn btn-outline btn-sm" data-action="open-cardio" data-date="${iso}" data-type="${cardio.type}">${ic('edit')} Editar</button>
          <button type="button" class="btn btn-ghost btn-sm" data-action="clear-cardio" data-date="${iso}">${ic('trash')} Quitar</button>
        </div>
      </div>` : '';
    const cardioCard = `
      <section class="card cardio-card" aria-labelledby="cardioTitle">
        <div class="cardio-head">
          <div class="cardio-head-main">
            <p class="eyebrow">Registro de hoy</p>
            <h2 class="card-title" id="cardioTitle">Cardio de hoy</h2>
            <p class="cardio-desc">${esc(cardioDesc)}</p>
          </div>
          ${cardioStatusTag}
        </div>
        <div class="cardio-types" role="group" aria-label="Elegir modalidad de cardio">${cardioTypeButtons}</div>
        ${cardioRecord}
      </section>`;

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
          ${cardioCard}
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

  function extraStrengthLine(rec, iso) {
    if (!rec || !sessionHasData(rec)) return '';
    if (sessionIsComplete(rec, iso)) {
      return `<span class="day-line done">${ic('check')} Rutina ${rec.routine}</span>`;
    }
    const stats = plannedStatsForSession(rec, iso);
    return `<span class="day-line partial">${ic('dumbbell')} R${rec.routine} ${stats.done}/${stats.total}</span>`;
  }

  function cardioStripLine(cardio, isPast) {
    if (cardio) {
      return cardio.met
        ? `<span class="day-line done">${ic('check')} ${cardio.def.label} ${cardio.minutes}′</span>`
        : `<span class="day-line partial">${ic(cardio.def.icon)} ${cardio.def.label} ${cardio.minutes}′</span>`;
    }
    return `<span class="day-line ${isPast ? 'missed' : 'pending'}"><span class="mini-dot"></span> Bici ${cardioTarget('bici')}′</span>`;
  }

  function renderWeekStrip() {
    const monday = mondayOf(todayDate());
    const today = todayISO();
    const tiles = [];
    for (let i = 0; i < 7; i++) {
      const d = addDays(monday, i);
      const iso = toISO(d);
      const sched = scheduledType(d);
      const isToday = iso === today;
      const isPast = iso < today;
      const rec = state.sessions[iso];
      const hasData = !!(rec && sessionHasData(rec));
      const cardio = cardioInfo(iso);
      const stage = stageForDate(iso);
      let title = 'Descanso';
      let lines = '';
      if (sched === 'A' || sched === 'B') {
        title = `Rutina ${sched}`;
        const stats = hasData ? plannedStatsForSession(rec, iso) : { done: 0, total: routineTotalSets(sched, stage) };
        let strengthLine;
        if (sessionIsComplete(rec, iso)) {
          strengthLine = `<span class="day-line done">${ic('check')} Fuerza</span>`;
        } else if (stats.done > 0) {
          strengthLine = `<span class="day-line partial">${ic('dumbbell')} ${stats.done}/${stats.total}</span>`;
        } else {
          strengthLine = `<span class="day-line ${isPast ? 'missed' : 'pending'}"><span class="mini-dot"></span> Fuerza</span>`;
        }
        lines = strengthLine + cardioStripLine(cardio, isPast);
      } else if (sched === 'cardio') {
        title = cardio ? `${cardio.def.label} + movilidad` : 'Bici + movilidad';
        lines = cardioStripLine(cardio, isPast) + extraStrengthLine(rec, iso);
      } else if (hasData) {
        title = 'Sesión extra';
        lines = extraStrengthLine(rec, iso);
        if (cardio) lines += cardioStripLine(cardio, isPast);
      } else if (cardio) {
        lines = cardioStripLine(cardio, isPast);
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
            <p class="card-sub">Fuerza y cardio de lunes a viernes · el finde, descanso o extra</p>
          </div>
          <span class="tag tag-outline">${ic('bike')} Cardio</span>
        </div>
        <div class="week-days">${tiles.join('')}</div>
      </section>`;
  }

  function scrollWeekStripToToday() {
    const strip = document.querySelector('.week-days');
    const cur = strip && strip.querySelector('.week-day.is-today');
    if (!strip || !cur || strip.scrollWidth <= strip.clientWidth) return;
    const left = cur.offsetLeft - (strip.clientWidth - cur.offsetWidth) / 2;
    strip.scrollLeft = Math.max(0, left);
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
      notice = `<div class="session-notice">${ic('info')} <span>Hoy toca <strong>cardio + movilidad</strong> (bici, elíptica o cinta). Si aun así entrenas fuerza, elige la rutina que quieras registrar.</span></div>`;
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
    let strengthExtra = 0;
    let cardio = 0;
    let cardioExtra = 0;
    let cardioPartial = 0;
    let cardioMinutes = 0;
    let cardioOver = 0;
    const byType = {};
    for (const type of CARDIO_ORDER) byType[type] = { days: 0, minutes: 0 };
    for (let i = 0; i < 7; i++) {
      const d = addDays(monday, i);
      const iso = toISO(d);
      const sched = scheduledType(d);
      const isStrengthDay = sched === 'A' || sched === 'B';
      if (sessionIsComplete(state.sessions[iso], iso)) {
        strength++;
        if (!isStrengthDay) strengthExtra++;
      }
      const c = cardioInfo(iso);
      if (c) {
        cardioMinutes += c.minutes;
        byType[c.type].minutes += c.minutes;
        if (c.met) {
          cardio++;
          byType[c.type].days++;
          if (d.getDay() === 0 || d.getDay() === 6) cardioExtra++;
          if (c.delta > 0) cardioOver += c.delta;
        } else {
          cardioPartial++;
        }
      }
    }
    return {
      strength, strengthTotal: 3, strengthExtra,
      cardio, cardioTotal: 5, cardioExtra, cardioPartial, cardioMinutes, cardioOver, byType
    };
  }

  function cardioAdherenceSub(adherence) {
    const parts = CARDIO_ORDER
      .filter((type) => adherence.byType[type].days > 0)
      .map((type) => `${CARDIO_TYPES[type].label} ${adherence.byType[type].days}`);
    const bits = [];
    if (parts.length) bits.push(parts.join(' · '));
    if (adherence.cardioMinutes > 0) bits.push(`${adherence.cardioMinutes} min`);
    if (adherence.cardioOver > 0) bits.push(`+${adherence.cardioOver}′ sobre objetivo`);
    if (adherence.cardioPartial > 0) bits.push(`${adherence.cardioPartial} ${adherence.cardioPartial === 1 ? 'parcial' : 'parciales'}`);
    if (adherence.cardioExtra > 0) bits.push(`+${adherence.cardioExtra} finde`);
    return bits.length ? bits.join(' · ') : 'De lunes a viernes';
  }

  function renderProgreso() {
    const wp = weightProgressInfo();
    const pct = Math.round(wp.pct);
    const entriesAsc = sortedWeights();
    const latestEntries = entriesAsc.slice().reverse().slice(0, 6);
    const adherence = weekAdherence();
    const kcalWeek = weekKcal();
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
          <div class="stat-sub">${adherence.strengthExtra > 0
            ? `Plan lun, mié y vie · +${adherence.strengthExtra} ${adherence.strengthExtra === 1 ? 'extra' : 'extras'}`
            : 'Lunes, miércoles y viernes'}</div>
        </div>
        <div class="stat-card">
          <div class="stat-top">
            <span class="stat-icon">${ic('bike')}</span>
            <span class="tag tag-outline">Lun–Vie</span>
          </div>
          <div class="stat-value">${adherence.cardio}/${adherence.cardioTotal}</div>
          <div class="stat-label">Días de cardio completados</div>
          <div class="stat-sub">${esc(cardioAdherenceSub(adherence))}</div>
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
        <div class="stat-card is-kcal">
          <div class="stat-top">
            <span class="stat-icon">${ic('flame')}</span>
            <span class="tag tag-outline">Kcal</span>
          </div>
          <div class="stat-value">≈ ${formatKcal(kcalWeek.total)}</div>
          <div class="stat-label">Calorías quemadas esta semana</div>
          <div class="stat-sub">≈ ${formatKcal(kcalWeek.strength)} fuerza · ${formatKcal(kcalWeek.cardio)} cardio</div>
        </div>
      </div>
      <p class="hint">Las kcal de fuerza son una estimación automática (≈) según tu perfil y las series completadas; las de cardio son las que anotas a mano.</p>`;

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
      const sessionKcal = strengthSessionKcal(rec);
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
              <span class="hist-meta">Rutina ${rec.routine} · ${stats.done}/${stats.total} series · ≈ ${formatKcal(sessionKcal)} kcal</span>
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
        <p class="page-sub">Peso corporal, calorías, adherencia al plan e historial de cada máquina.</p>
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
        <p class="page-sub">Perfil, peso, objetivos de cardio, semana del plan, instalación y copia de seguridad.</p>
      </header>
      <div class="settings-grid">
        <section class="card settings-card" aria-labelledby="personalTitle">
          <h2 id="personalTitle">Perfil</h2>
          <p>Con tu nombre, sexo, edad y altura estimamos las calorías de las sesiones de fuerza. Las de cardio las anotas tú a mano al registrar cada sesión.</p>
          <form data-form="personal" novalidate>
            <div class="field" style="margin-bottom:14px">
              <label for="personalName">Nombre</label>
              <input id="personalName" name="name" type="text" autocomplete="given-name" maxlength="${PROFILE_LIMITS.nameMax}" value="${esc(state.settings.name || '')}" required>
            </div>
            <div class="form-row form-row-three">
              <div class="field">
                <label for="personalSex">Sexo</label>
                <select id="personalSex" name="sex" required>
                  <option value="">Elige…</option>
                  ${sexOptionsHtml(state.settings.sex)}
                </select>
              </div>
              <div class="field">
                <label for="personalAge">Edad (años)</label>
                <input id="personalAge" name="age" type="number" inputmode="numeric" min="${PROFILE_LIMITS.ageMin}" max="${PROFILE_LIMITS.ageMax}" step="1" value="${state.settings.age ?? ''}" required>
              </div>
              <div class="field">
                <label for="personalHeight">Altura (cm)</label>
                <input id="personalHeight" name="height" type="number" inputmode="numeric" min="${PROFILE_LIMITS.heightMin}" max="${PROFILE_LIMITS.heightMax}" step="1" value="${state.settings.heightCm ?? ''}" required>
              </div>
            </div>
            <button class="btn btn-primary" type="submit">Guardar perfil</button>
          </form>
          ${profileIsComplete()
            ? '<p class="hint">Estimación de fuerza: BMR (Mifflin-St Jeor) × MET 4,0 × 3 min por serie completada. Es una aproximación.</p>'
            : '<p class="hint">Completa tu perfil para que la estimación de fuerza se ajuste a ti. Mientras tanto usamos una referencia neutra basada solo en tu peso.</p>'}
        </section>

        <section class="card settings-card" aria-labelledby="profileTitle">
          <h2 id="profileTitle">Peso y objetivo</h2>
          <p>El peso se usa también para estimar las calorías de fuerza. Puedes actualizarlo cuando quieras: el progreso y el historial se conservan.</p>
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

        <section class="card settings-card" aria-labelledby="cardioSettingsTitle">
          <h2 id="cardioSettingsTitle">Objetivos de cardio</h2>
          <p>Minutos mínimos para que un día cuente como completado en cada modalidad. Si haces menos, el registro se guarda como parcial y no suma al objetivo semanal.</p>
          <form data-form="cardio-targets" novalidate>
            <div class="form-row form-row-three">
              <div class="field">
                <label for="targetBici">Bici (min)</label>
                <input id="targetBici" name="bici" type="number" inputmode="numeric" min="${CARDIO_MIN_MINUTES}" max="${CARDIO_MAX_MINUTES}" step="1" value="${cardioTarget('bici')}" required>
              </div>
              <div class="field">
                <label for="targetEliptica">Elíptica (min)</label>
                <input id="targetEliptica" name="eliptica" type="number" inputmode="numeric" min="${CARDIO_MIN_MINUTES}" max="${CARDIO_MAX_MINUTES}" step="1" value="${cardioTarget('eliptica')}" required>
              </div>
              <div class="field">
                <label for="targetCinta">Cinta (min)</label>
                <input id="targetCinta" name="cinta" type="number" inputmode="numeric" min="${CARDIO_MIN_MINUTES}" max="${CARDIO_MAX_MINUTES}" step="1" value="${cardioTarget('cinta')}" required>
              </div>
            </div>
            <button class="btn btn-primary" type="submit">Guardar objetivos</button>
          </form>
          <p class="hint">Puedes anotar más minutos que el objetivo: el exceso se refleja en el total semanal. Al cambiarlos, la adherencia de la semana se recalcula.</p>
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
          <p class="hint">Se guardan ajustes, perfil, sesiones, pesos corporales y registro de cardio (con sus kcal).</p>
        </section>
      </div>`;
  }

  /* ---------- Datos: exportar, importar, instalar ---------- */

  function exportData() {
    const payload = {
      app: 'cuaderno-shua',
      version: 3,
      exportedAt: new Date().toISOString(),
      settings: state.settings,
      sessions: state.sessions,
      cardio: state.cardio,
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
        message: 'Se reemplazarán los datos actuales de la tablet (ajustes, sesiones, pesos y cardio) por los de la copia. Esta acción no se puede deshacer.',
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

  /* ---------- Modal de cardio ---------- */

  function setCardioError(message) {
    const el = document.getElementById('cardioFormError');
    if (!el) return;
    el.textContent = message;
    el.hidden = !message;
  }

  function updateCardioModalStatus() {
    const input = document.getElementById('cardioMinutes');
    const typeEl = document.getElementById('cardioType');
    const status = document.getElementById('cardioFormStatus');
    const hint = document.getElementById('cardioModalHint');
    if (!input || !typeEl || !status) return;
    const type = CARDIO_TYPES[typeEl.value] ? typeEl.value : 'bici';
    const def = CARDIO_TYPES[type];
    const target = cardioTarget(type);
    if (hint) hint.textContent = `Objetivo de ${def.name}: ${target} min. Puedes anotar más o menos; el día cuenta si llegas.`;
    const minutes = parseNum(input.value);
    const valid = minutes !== null && Number.isInteger(minutes) && minutes >= CARDIO_MIN_MINUTES && minutes <= CARDIO_MAX_MINUTES;
    status.classList.toggle('is-met', valid && minutes >= target);
    status.classList.toggle('is-partial', valid && minutes < target);
    status.classList.toggle('is-error', !valid);
    if (!valid) {
      status.textContent = `Introduce entre ${CARDIO_MIN_MINUTES} y ${CARDIO_MAX_MINUTES} minutos.`;
    } else if (minutes >= target) {
      const over = minutes - target;
      status.textContent = over > 0
        ? `Con ${minutes} min cumples el objetivo de ${target} min (+${over} min extra).`
        : `Con ${minutes} min cumples justo el objetivo de ${target} min.`;
    } else {
      status.textContent = `Con ${minutes} min te faltan ${target - minutes} min para el objetivo de ${target} min.`;
    }
    modalRoot.querySelectorAll('.cardio-quick .quick-chip').forEach((chip) => {
      chip.classList.toggle('is-active', valid && Number(chip.dataset.minutes) === minutes);
    });
    if (valid) setCardioError('');
  }

  function selectCardioModalType(type) {
    if (!CARDIO_TYPES[type]) return;
    const hidden = document.getElementById('cardioType');
    const input = document.getElementById('cardioMinutes');
    if (!hidden || !input) return;
    hidden.value = type;
    modalRoot.querySelectorAll('.cardio-modal-type').forEach((btn) => {
      const active = btn.dataset.type === type;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    const form = modalRoot.querySelector('form[data-form="cardio"]');
    const date = form?.dataset.date;
    const existing = date ? state.cardio[date] : null;
    const minutes = existing && existing.type === type ? existing.minutes : lastCardioMinutes(type);
    input.value = String(minutes);
    updateCardioModalStatus();
  }

  function stepCardioMinutes(delta) {
    const input = document.getElementById('cardioMinutes');
    const typeEl = document.getElementById('cardioType');
    if (!input) return;
    const type = typeEl && CARDIO_TYPES[typeEl.value] ? typeEl.value : 'bici';
    const current = parseNum(input.value);
    const base = current !== null && Number.isFinite(current) ? Math.round(current) : cardioTarget(type);
    input.value = String(clamp(base + delta, CARDIO_MIN_MINUTES, CARDIO_MAX_MINUTES));
    updateCardioModalStatus();
  }

  function setCardioQuickMinutes(minutes) {
    const input = document.getElementById('cardioMinutes');
    if (!input) return;
    input.value = String(minutes);
    updateCardioModalStatus();
  }

  function openCardioModal(date, type) {
    if (!CARDIO_TYPES[type]) type = 'bici';
    const existing = state.cardio[date] || null;
    const minutes = existing && existing.type === type ? existing.minutes : lastCardioMinutes(type);
    const typeButtons = CARDIO_ORDER.map((t) => {
      const def = CARDIO_TYPES[t];
      const active = t === type;
      return `
        <button type="button" class="cardio-type cardio-modal-type ${active ? 'is-active' : ''}" data-action="cardio-pick-type" data-type="${t}" aria-pressed="${active ? 'true' : 'false'}">
          ${ic(def.icon)}
          <span class="cardio-type-label">${def.label}</span>
          <span class="cardio-type-target">Objetivo ${cardioTarget(t)}′</span>
        </button>`;
    }).join('');
    const quickButtons = CARDIO_QUICK_MINUTES.map((m) => `<button type="button" class="quick-chip" data-action="cardio-quick" data-minutes="${m}">${m}′</button>`).join('');
    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-modal-backdrop="true">
        <section class="modal cardio-modal" role="dialog" aria-modal="true" aria-labelledby="cardioModalTitle">
          <header class="modal-head">
            <div>
              <p class="eyebrow">Cardio · ${esc(capitalize(formatDateLong(date)))}</p>
              <h2 id="cardioModalTitle">${existing ? 'Editar cardio' : 'Registrar cardio'}</h2>
              <p id="cardioModalHint"></p>
            </div>
            <button type="button" class="icon-btn" data-action="close-modal" aria-label="Cerrar registro de cardio">${ic('x')}</button>
          </header>
          <form class="cardio-form" data-form="cardio" data-date="${esc(date)}" novalidate>
            <input type="hidden" name="type" id="cardioType" value="${type}">
            <div class="cardio-types" role="group" aria-label="Modalidad de cardio">${typeButtons}</div>
            <div class="cardio-minutes-row">
              <button type="button" class="stepper-btn" data-action="cardio-step" data-delta="-5" aria-label="Restar 5 minutos">${ic('minus')}</button>
              <label class="cardio-minutes-field">
                <input id="cardioMinutes" name="minutes" type="number" inputmode="numeric" min="${CARDIO_MIN_MINUTES}" max="${CARDIO_MAX_MINUTES}" step="1" value="${minutes}" autocomplete="off" aria-label="Minutos de cardio">
                <span>min</span>
              </label>
              <button type="button" class="stepper-btn" data-action="cardio-step" data-delta="5" aria-label="Sumar 5 minutos">${ic('plus')}</button>
            </div>
            <div class="cardio-quick" role="group" aria-label="Minutos rápidos">${quickButtons}</div>
            <div class="field cardio-kcal-field">
              <label for="cardioKcal">Calorías quemadas (kcal)</label>
              <input id="cardioKcal" name="kcal" type="number" inputmode="numeric" min="${KCAL_MIN}" max="${KCAL_MAX}" step="1" value="${existing && Number.isFinite(existing.kcal) ? existing.kcal : ''}" placeholder="Las que indique la máquina" autocomplete="off" required>
            </div>
            <p class="cardio-form-status" id="cardioFormStatus" aria-live="polite"></p>
            <p class="form-error" id="cardioFormError" hidden></p>
            <div class="modal-actions cardio-form-actions">
              ${existing ? `<button type="button" class="btn btn-danger" data-action="clear-cardio" data-date="${esc(date)}">${ic('trash')} Quitar registro</button>` : ''}
              <div class="cardio-form-buttons">
                <button type="button" class="btn btn-outline" data-action="close-modal">Cancelar</button>
                <button type="submit" class="btn btn-primary">${ic('check')} ${existing ? 'Guardar cambios' : 'Registrar cardio'}</button>
              </div>
            </div>
          </form>
        </section>
      </div>`;
    document.body.classList.add('modal-open');
    updateCardioModalStatus();
    (modalRoot.querySelector('.cardio-modal-type.is-active') || modalRoot.querySelector('.cardio-modal-type'))?.focus();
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

    if (action === 'open-cardio') {
      openCardioModal(btn.dataset.date, btn.dataset.type);
      return;
    }

    if (action === 'cardio-pick-type') {
      selectCardioModalType(btn.dataset.type);
      return;
    }

    if (action === 'cardio-step') {
      stepCardioMinutes(Number(btn.dataset.delta) || 0);
      return;
    }

    if (action === 'cardio-quick') {
      setCardioQuickMinutes(Number(btn.dataset.minutes));
      return;
    }

    if (action === 'clear-cardio') {
      const date = btn.dataset.date;
      if (state.cardio[date]) {
        delete state.cardio[date];
        closeModal();
        save();
        render();
        showToast('Registro de cardio eliminado');
      }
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
        message: 'Se eliminarán el objetivo, las sesiones, los pesos corporales y el registro de cardio de esta tablet. Exporta antes una copia si quieres conservarlos.',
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
    if (e.target.id === 'cardioMinutes') updateCardioModalStatus();
  }

  function setOnboardingError(message) {
    const el = document.getElementById('goalError');
    if (!el) return;
    el.textContent = message;
    el.hidden = !message;
  }

  function readProfileFields(fd) {
    const name = String(fd.get('name') || '').trim();
    const sex = String(fd.get('sex') || '');
    const ageRaw = parseNum(fd.get('age'));
    const heightRaw = parseNum(fd.get('height'));
    if (!name) return { error: 'Introduce tu nombre.' };
    if (name.length > PROFILE_LIMITS.nameMax) return { error: `El nombre no puede superar ${PROFILE_LIMITS.nameMax} caracteres.` };
    if (sex !== 'm' && sex !== 'f') return { error: 'Elige tu sexo.' };
    if (ageRaw === null || !Number.isFinite(ageRaw) || ageRaw < PROFILE_LIMITS.ageMin || ageRaw > PROFILE_LIMITS.ageMax) {
      return { error: `Introduce una edad válida (entre ${PROFILE_LIMITS.ageMin} y ${PROFILE_LIMITS.ageMax} años).` };
    }
    if (heightRaw === null || !Number.isFinite(heightRaw) || heightRaw < PROFILE_LIMITS.heightMin || heightRaw > PROFILE_LIMITS.heightMax) {
      return { error: `Introduce una altura válida (entre ${PROFILE_LIMITS.heightMin} y ${PROFILE_LIMITS.heightMax} cm).` };
    }
    return { name, sex, age: Math.round(ageRaw), heightCm: Math.round(heightRaw) };
  }

  function handleSubmit(e) {
    const form = e.target.closest('form[data-form]');
    if (!form) return;
    e.preventDefault();
    const kind = form.dataset.form;
    const fd = new FormData(form);

    if (kind === 'onboarding') {
      const profile = readProfileFields(fd);
      if (profile.error) {
        setOnboardingError(profile.error);
        return;
      }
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
      state.settings.name = profile.name;
      state.settings.sex = profile.sex;
      state.settings.age = profile.age;
      state.settings.heightCm = profile.heightCm;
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

    if (kind === 'personal') {
      const profile = readProfileFields(fd);
      if (profile.error) {
        showToast(profile.error, 'error');
        return;
      }
      state.settings.name = profile.name;
      state.settings.sex = profile.sex;
      state.settings.age = profile.age;
      state.settings.heightCm = profile.heightCm;
      save();
      render();
      showToast('Perfil guardado');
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

    if (kind === 'cardio-targets') {
      const targets = {};
      for (const type of CARDIO_ORDER) {
        const raw = String(fd.get(type) ?? '').trim();
        const value = parseNum(raw);
        if (value === null || !Number.isInteger(value) || value < CARDIO_MIN_MINUTES || value > CARDIO_MAX_MINUTES) {
          showToast(`Introduce minutos válidos para ${CARDIO_TYPES[type].label.toLowerCase()} (entre ${CARDIO_MIN_MINUTES} y ${CARDIO_MAX_MINUTES}).`, 'error');
          return;
        }
        targets[type] = value;
      }
      state.settings.cardioTargets = targets;
      save();
      render();
      showToast('Objetivos de cardio guardados');
      return;
    }

    if (kind === 'cardio') {
      const date = form.dataset.date;
      const type = String(fd.get('type') || '');
      const minutes = parseNum(fd.get('minutes'));
      const kcal = parseNum(fd.get('kcal'));
      if (!/^\d{4}-\d{2}-\d{2}$/.test(String(date || '')) || !CARDIO_TYPES[type]) {
        setCardioError('No se pudo guardar el registro. Vuelve a intentarlo.');
        return;
      }
      if (minutes === null || !Number.isInteger(minutes) || minutes < CARDIO_MIN_MINUTES || minutes > CARDIO_MAX_MINUTES) {
        setCardioError(`Introduce minutos válidos (entre ${CARDIO_MIN_MINUTES} y ${CARDIO_MAX_MINUTES}).`);
        return;
      }
      if (kcal === null || !Number.isInteger(kcal) || kcal < KCAL_MIN || kcal > KCAL_MAX) {
        setCardioError(`Introduce las calorías quemadas (entre ${KCAL_MIN} y ${KCAL_MAX} kcal).`);
        return;
      }
      state.cardio[date] = { type, minutes, kcal };
      save();
      closeModal();
      render();
      showToast(`Cardio guardado: ${CARDIO_TYPES[type].label} ${minutes} min · ${formatKcal(kcal)} kcal`);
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
