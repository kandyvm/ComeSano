'use strict';
/* ComeSano v3.13.3 · Aplicación (SPA sin dependencias) */

/* ---------- Utilidades ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// El área se pide dentro del try: con las cookies bloqueadas, solo leer «localStorage» lanza un error
// y antes dejaba la app en blanco. Si no hay almacenamiento, se usa memoria temporal.
const store = (getArea) => {
  const mem = new Map();
  const area = () => { try { const a = getArea(); a.length; return a; } catch { return null; } };
  return {
    get(k, d) { try { const a = area(); const v = a ? a.getItem(k) : (mem.has(k) ? mem.get(k) : null); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { const t = JSON.stringify(v); try { const a = area(); if (a) a.setItem(k, t); else mem.set(k, t); } catch { mem.set(k, t); } },
    del(k) { mem.delete(k); try { area()?.removeItem(k); } catch { /* */ } },
  };
};
const LS = store(() => window.localStorage), SS = store(() => window.sessionStorage);
const CFG = window.COMESANO_CONFIG || {};
const money = n => 'S/ ' + n.toFixed(2);
const r2 = n => Math.round(n * 100 + 1e-7) / 100;
const norm = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
const singular = s => norm(s).split(' ').map(w => {
  if (w.length > 6 && w.endsWith('es') && !/[aeiou]$/.test(w.slice(-3, -2))) return w.slice(0, -2);
  return w.length > 4 && w.endsWith('s') ? w.slice(0, -1) : w;
}).join(' ');
// Cantidades legibles: menos de 1 kg o 1 L se muestran en gramos o mililitros (antes salía «0.00 kg» en especias).
const fmtQty = (q, u) => {
  const trim = v => String(+v.toFixed(2));
  if (u === 'kg' || u === 'L') {
    if (q >= 1) return `${trim(q)} ${u}`;
    const small = q * 1000, step = small >= 100 ? 10 : small >= 20 ? 5 : 1, v = Math.max(1, Math.round(small / step) * step);
    return v >= 1000 ? `1 ${u}` : `${v} ${u === 'kg' ? 'g' : 'ml'}`;
  }
  return `${trim(q)} ${u}`;
};
const fmtDate = iso => new Date(iso).toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit', year: 'numeric' });
function lev(a, b) {
  const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
const similarity = (a, b) => { const m = Math.max(a.length, b.length); return m ? 1 - lev(a, b) / m : 1; };

/* ---------- Íconos ---------- */
const P = {share:'<path d="M3 21l1.65-4.95A9 9 0 1 1 8 19.5Z"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',arrowL:'<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',check:'<path d="M20 6 9 17l-5-5"/>',alert:'<circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/>',wifiOff:'<path d="m2 2 20 20"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M5 12.86a10 10 0 0 1 5.17-2.69"/><path d="M19 12.86a10 10 0 0 0-2-1.43"/><path d="M2 8.82a15 15 0 0 1 4.17-2.65"/><path d="M10.66 5c4.01-.36 8.14.9 11.34 3.76"/><path d="M12 20h.01"/>',wifi:'<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><path d="M12 20h.01"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',plus:'<path d="M12 5v14"/><path d="M5 12h14"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',coins:'<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/>',award:'<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',chevR:'<path d="m9 18 6-6-6-6"/>',leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',pkg:'<path d="M21 8 12 3 3 8v8l9 5 9-5Z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/>',pencil:'<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',okCircle:'<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>',clip:'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',eyeOff:'<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/>',logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',chart:'<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>',file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/>',cart:'<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',bowl:'<path d="M4 13c1 4.7 3.8 7 8 7s7-2.3 8-7H4Z"/><path d="M3 12h18"/><path d="M11 11c-2-2-2-5 1-8 2 3 2 5 0 8"/><path d="M13 10c0-3 2-5 6-6 0 4-2 6-6 7"/>'};
P.play = '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>';
P.upload = '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>';
const ic = (n, c = 'currentColor', s = 24, fill = false, w = 2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${fill ? c : 'none'}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n]}</svg>`;
const G = '#1B7A43', GD = '#145C32', TT = '#9A4313', S2 = '#526056', W = '#FFFFFF', R = '#B42318', O = '#4A5550', K = '#1A211C';

/* ---------- Estado ---------- */
const S = {
  sel: SS.get('cs_sel', []),
  quickFilter: SS.get('cs_quick_filter', null),
  sort: SS.get('cs_sort', 'coin'),
  offlineSim: SS.get('cs_offline', false),
  session: LS.get('cs_session', null),
  pendingFav: SS.get('cs_pending_fav', null),
  fCost: SS.get('cs_fcost', 0) || 0,
  fTime: SS.get('cs_ftime', 0) || 0,
  lastRemoved: null,
};
const save = () => { SS.set('cs_sel', S.sel); SS.set('cs_quick_filter', S.quickFilter); SS.set('cs_sort', S.sort); SS.set('cs_offline', S.offlineSim); SS.set('cs_pending_fav', S.pendingFav); SS.set('cs_fcost', S.fCost); SS.set('cs_ftime', S.fTime); };
const users = () => LS.get('cs_users', {});
const setUsers = u => LS.set('cs_users', u);
const me = () => (S.session ? users()[S.session] : null);
const favs = () => (S.session ? LS.get('cs_favs_' + S.session, []) : []);
const setFavs = f => LS.set('cs_favs_' + S.session, f);
const isFav = id => favs().includes(id);
const isOffline = () => S.offlineSim || !navigator.onLine;
const R_BY_ID = Object.fromEntries(RECIPES.map(r => [r.id, r]));
const USE = {}; for (const r of RECIPES) for (const it of r.items) USE[it[0]] = (USE[it[0]] || 0) + 1;
const TOP_INGS = Object.entries(USE).sort((a, b) => b[1] - a[1]).map(([k]) => k);
S.ppl = 1; // el contador siempre empieza en 1 persona al abrir la app
const pplStepper = (compact) => `<div class="people-box ${compact ? 'compact' : ''}" role="group" aria-labelledby="pplLbl">
  <div><div class="body b-semi" id="pplLbl">${ic('users', G, 18)} ¿Para cuántas personas cocinas?</div><div class="cap c2">Las cantidades y el costo de todas las recetas se calculan para este número.</div></div>
  <div class="stepper"><button type="button" class="step-btn" data-act="people" data-d="-1" aria-label="Una persona menos" ${S.ppl <= 1 ? 'disabled' : ''}>−</button><output class="step-val" aria-live="polite">${S.ppl}<small>${S.ppl > 1 ? 'personas' : 'persona'}</small></output><button type="button" class="step-btn" data-act="people" data-d="1" aria-label="Una persona más" ${S.ppl >= 12 ? 'disabled' : ''}>+</button></div>
</div>`;

/* ---------- Lógica de recetas ---------- */
function costOf(r) {
  const items = r.items.map(([id, q, note]) => ({ id, q, note, ing: INGREDIENTS[id], c: r2(q * INGREDIENTS[id].p) }));
  const total = r2(items.reduce((a, b) => a + b.c, 0));
  return { items, total, per: r2(total / r.por) };
}
// Variantes: elegir «papa canchán» o «aceituna negra» cuenta como tener papa o aceituna en las recetas.
const VARIANT = { papa_canchan: 'papa', papa_huamantanga: 'papa', papa_peruanita: 'papa', aceituna_verde: 'aceituna', aceituna_negra: 'aceituna', aceituna_rellena: 'aceituna', aceituna_pasta: 'aceituna',
  ajo_por: 'poro', limon_naranja: 'limon', aji_rocoto_pasta: 'rocoto', pasta_tomate: 'tomate', harina_quinua: 'quinua', chuño_blanco: 'chuño', atun_fresco: 'pescado', harina_arroz: 'harina_trigo', harina_yuca: 'yuca', mashua: 'oca' };
const covers = (sel, id) => sel.includes(id) || sel.some(s => VARIANT[s] === id);
const hasIng = id => covers(S.sel, id);
function matchOf(r, sel = S.sel) {
  const req = r.items.map(i => i[0]);
  const have = sel.filter(i => req.includes(i) || req.includes(VARIANT[i]));
  const miss = req.filter(i => !covers(sel, i));
  const pct = sel.length ? Math.round((have.length / sel.length) * 100) : 0;
  return { have, miss, pct };
}
const missText = m => m.miss.length === 0 ? '¡Tienes todo!' : `${m.miss.length === 1 ? 'Falta 1' : `Faltan ${m.miss.length}`}: ${m.miss.map(i => INGREDIENTS[i].n).join(', ')}`;
// Coincidencia: % de tus ingredientes que usa la receta, restando 10 puntos por cada faltante después del tercero.
const coinScore = x => x.m.pct - 10 * Math.max(0, x.m.miss.length - 3);
const SORTS = {
  coin: { l: 'Mayor coincidencia (%)', note: 'Primero las recetas que más aprovechan lo que ya tienes y que necesitan menos compras.',
    fn: (a, b) => coinScore(b) - coinScore(a) || a.m.miss.length - b.m.miss.length || a.c.per - b.c.per },
  falt: { l: 'Menos faltantes', note: 'Primero las que necesitan menos compras.',
    fn: (a, b) => a.m.miss.length - b.m.miss.length || b.m.pct - a.m.pct || a.c.per - b.c.per },
  cost: { l: 'Menor costo (S/.)', note: 'De la receta más económica a la más costosa (costo por porción).',
    fn: (a, b) => a.c.per - b.c.per || b.m.pct - a.m.pct },
  time: { l: 'Menor tiempo', note: 'Primero las recetas que requieren menos minutos.',
    fn: (a, b) => a.r.min - b.r.min || b.m.pct - a.m.pct },
};
// Filtros de costo por porción y tiempo (v3.10). resultsBase() da la lista sin filtrar para mostrar «X de Y».
function results() { return resultsBase().filter(x => (!S.fCost || x.c.per <= S.fCost) && (!S.fTime || x.r.min <= S.fTime)); }
function resultsBase() {
  return RECIPES
    .filter(r => !S.quickFilter || (S.quickFilter === 'vegetariano' ? (r.tags || []).some(tag => tag === 'vegano' || tag === 'vegetariano') : (r.tags || []).includes(S.quickFilter)))
    .map(r => ({ r, m: matchOf(r), c: costOf(r) }))
    .filter(x => S.sel.length ? x.m.have.length > 0 : !!S.quickFilter)
    .sort(SORTS[S.sort].fn);
}
function suggestions(q) {
  const nq = norm(q), sq = singular(nq);
  if (!nq) return [];
  const out = [];
  for (const [id, ing] of Object.entries(INGREDIENTS)) {
    if (S.sel.includes(id)) continue;
    let best = 0, prefix = false;
    for (const raw of [ing.n, ...ing.syn]) {
      const name = norm(raw), sn = singular(name), words = sn.split(' ');
      if (name === nq || sn === sq) { best = 3; prefix = true; break; }
      if (nq.length >= 2 && (name.startsWith(nq) || sn.startsWith(sq) || words.some(w => w.startsWith(sq)))) { best = Math.max(best, raw === ing.n ? 2.5 : 2); prefix = true; continue; }
      if (nq.length >= 4 && name.includes(nq)) { best = Math.max(best, 1.2); prefix = true; continue; }
      const queryWords = sq.split(' ').filter(Boolean);
      const tokenScore = queryWords.length > 1
        ? queryWords.reduce((sum, qword) => sum + Math.max(...words.map(w => similarity(qword, w))), 0) / queryWords.length
        : Math.max(...words.map(w => similarity(sq, w)));
      const fuzzy = Math.max(similarity(sq, sn), tokenScore * 0.98);
      // La tolerancia a errores se aplica a términos largos para evitar confundir
      // alimentos distintos por una sola letra (por ejemplo, choclo y chocho).
      if (sq.replace(/\s/g, '').length >= 7) best = Math.max(best, fuzzy);
      // Palabras de 5 o 6 letras: solo se acepta una letra de más o de menos (por ejemplo «tomte» → tomate).
      else if (sq.length >= 5 && !sq.includes(' ')) for (const w of words) if (Math.abs(w.length - sq.length) === 1 && similarity(sq, w) >= 1 - 1 / Math.max(w.length, sq.length) - 1e-9) best = Math.max(best, 0.85);
    }
    if (prefix || best >= 0.70) out.push({ id, score: best, prefix });
  }
  // Primero la coincidencia más exacta; a igualdad, los ingredientes que sí tienen recetas
  const sorted = out.sort((a, b) => b.score - a.score || (USE[b.id] ? 1 : 0) - (USE[a.id] ? 1 : 0) || (USE[b.id] || 0) - (USE[a.id] || 0) || INGREDIENTS[a.id].n.localeCompare(INGREDIENTS[b.id].n)).slice(0, 6);
  // Si ya hay una coincidencia clara, no se muestran parecidos lejanos (p. ej. «galletas» → Pollo).
  return sorted.length && sorted[0].score >= 2 ? sorted.filter(x => x.prefix) : sorted;
}

/* ---------- Componentes de UI ---------- */
const btn = (k, label, attrs = '') => `<button type="button" class="btn btn-${k}" ${attrs}>${label}</button>`;
const badge = (k, t) => {
  const m = { match: ['check', W], falta: ['alert', TT], tiene: ['check', GD], valid: ['shield', GD], ahorro: ['coins', TT], off: ['wifiOff', O] }[k];
  return `<span class="badge bd-${k}">${ic(m[0], m[1], 16)}${t}</span>`;
};
const topbar = (title, backTo) => `<div class="topbar"><button type="button" class="iconbtn" aria-label="Volver" data-act="back" ${backTo ? `data-to="${backTo}"` : ''}>${ic('arrowL', K)}</button><h1 class="h2 tb-title">${esc(title)}</h1></div>`;
const offlineBanner = () => isOffline() ? `<div class="offline-strip" role="status">${ic('wifiOff', W, 18)}Sin conexión · Puedes abrir tus recetas guardadas</div>` : '';
function bottomNav(active) {
  const items = [['buscar', 'Buscar', 'search'], ['favoritos', 'Favoritos', 'heart'], ['cuenta', 'Mi cuenta', 'user']];
  return `<nav class="nav" aria-label="Navegación principal">${items.map(([to, l, i]) => {
    const on = to === active;
    return `<button type="button" class="${on ? 'on' : ''}" ${on ? 'aria-current="page"' : ''} data-act="${on ? 'top' : 'go'}" data-to="${to}"><span class="ib">${ic(i, on ? G : S2)}</span>${l}</button>`;
  }).join('')}</nav>`;
}
/* Fotos reales: solo cuando la foto corresponde al plato (Wikimedia Commons, licencias libres).
   Si no carga (sin internet o archivo no disponible) se muestra la ilustración. */
const PHOTOS = {
  'arroz-con-pollo': ['Arroz con pollo peruano.jpg', 'MiguelAlanCS', 'CC BY-SA 4.0'],
  'aji-de-gallina': ['Ají de gallina.jpg', 'Feralbt', 'CC BY-SA 3.0'],
  'locro-de-zapallo': ['Locro de Zapallo (Bolivia).jpg', 'Sheyla Cordova Nuñez', 'CC BY 4.0'],
  'solterito-arequipeno': ['Solterito.jpg', 'MiguelAlanCS', 'CC BY-SA 4.0'],
  'lentejas-con-arroz': ['Lentejas con arroz servido en plato hondo, preparado con lentejas cocidas y arroz blanco, combinado con cebolla, ajo y condimentos, típico de la cocina casera argentina y nutritiva.jpg', 'Horacio Cambeiro', 'CC BY-SA 4.0'],
  'tallarines-rojos': ['Tallarines rojos con pollo.jpg', 'Jorge Castro Ruso', 'CC BY-SA 2.0'],
  'ocopa-arequipena': ['Ocopa (Peru).JPG', 'Dtarazona', 'CC BY-SA 3.0'],
  'guiso-de-quinua': ['Guiso de quinua (02).jpg', 'MiguelAlanCS', 'CC BY-SA 4.0'],
  'arroz-chaufa': ['Arroz chaufa simple.JPG', 'Dtarazona', 'Dominio p\u00fablico'],
  'olluquito-con-carne': ['Olluquito con carne.jpg', 'Yusuke Kawasaki', 'CC BY 2.0'],
  'sudado-pescado-yuca': ['Sudado de pescado.jpg', 'tacowitte', 'CC BY 2.0'],
  'pescado-sudado': ['Pescado sudado (dorada).jpg', 'MiguelAlanCS', 'CC BY-SA 4.0'],
  'sangrecita-saltada': ['Sangrecita con yuca.jpg', 'MiguelAlanCS', 'CC BY-SA 4.0'],
  'rocoto-relleno': ['Rocoto relleno arequipeño.jpg', 'Angel Olin', 'CC BY 2.0'],
  'adobo-arequipeno': ['Adobo Arequipeño (cropped).jpg', 'Angel Olin', 'CC BY-SA 2.0'],
  'causa-atun': ['Causa limeña.JPG', 'Manuel González Olaechea y Franco', 'CC BY-SA 3.0'],
  'papa-huancaina': ['Cuisine Perú Papa a la Huancaína.jpg', 'AgainErick', 'CC BY-SA 3.0'],
  'tacu-tacu': ['Tacu Tacu.jpg', 'Suedehead', 'CC BY-SA 2.0'],
  'garbanzos-espinaca': ['Garbanzos y espinacas.jpg', 'Xemenendura', 'CC BY-SA 3.0'],
  'ensalada-tarwi': ['La comida típica Tarwi.JPG', 'Jaime Xenius', 'CC BY-SA 4.0'],
  'crema-zapallo': ['Crema de zapallo.JPG', 'Daniela Ronda', 'CC BY-SA 4.0'],
  'tortilla-espinaca': ['Spinach omelette (3278835124).jpg', 'David Pursehouse', 'CC BY 2.0'],
  'papa-rellena-casera': ['Peru PapasRellenas2.jpg', 'Håkan Svensson (Xauxa)', 'CC BY-SA 3.0'],
  'sopa-quinua': ['Sopa de Quinua.jpg', 'Trujillo Wendy', 'CC BY-SA 4.0'],
  'salteado-higado': ['Higado encebollado.jpg', 'Jorge Díaz', 'CC BY-SA 2.0'],
  'lomo-saltado': ['Lomo saltado Arequipa 2013.jpg', 'rat_racer', 'CC BY 2.0'],
  'chupe-camarones': ['Chupe de Camarones arequipeño.jpg', 'MenaPanda18', 'CC BY-SA 4.0'],
  'trucha-frita': ['Fried trout Trucha frita con papas y arroz (31008005061).jpg', 'Lucerito Corrales', 'CC BY 2.0'],
  'cuy-chactado': ['Cuy chactao.jpg', 'Jorge Gobbi', 'CC BY 2.0'],
  'choros-chalaca': ['Choritos a la chalaca.JPG', 'Dtarazona', 'Dominio p\u00fablico'],
  'ensalada-frutas': ['Ensalada de fruta casera.jpg', 'Andreafc23', 'CC BY-SA 3.0'],
  'mazamorra-morada': ['Mazamorra morada peruana.jpg', 'Jimena Bernal', 'CC BY-SA 4.0'],
  'estofado-pollo': ['Estofado de pollo.jpg', 'MiguelAlanCS', 'CC BY-SA 4.0'],
  'escabeche-pollo': ['Escabeche de pollo Peru.jpg', 'MiguelAlanCS', 'CC BY-SA 4.0'],
  'seco-res-frejoles': ['Seco y frejoles.jpg', 'MiguelAlanCS', 'CC BY-SA 4.0'],
  'ceviche-pescado': ['Ceviche peruano.jpg', 'MiguelAlanCS', 'CC BY-SA 4.0'],
  'pollo-horno': ['Pollo al horno Perú.jpg', 'MiguelAlanCS', 'CC BY-SA 4.0'],
  'sopa-res-verduras': ['Sopa de carne y verduras (en plato).jpg', 'Horacio Cambeiro', 'CC BY-SA 4.0'],
  'arroz-con-leche': ['Arroz con leche estilo peruano.jpg', 'Francesc Fort', 'CC BY-SA 4.0'],
  'pastel-choclo': ['Pastel de choclo (tray).jpg', 'E4024', 'CC BY-SA 4.0'],
  'sopa-habas': ['Sopa de haba con queso.jpg', 'Pequeño mar', 'CC BY-SA 4.0'],
  'aguadito-pollo': ['Aguadito.jpg', 'MiguelAlanCS', 'CC BY-SA 4.0'],
  'arroz-tapado': ['Arroz tapado.jpg', 'MiguelAlanCS', 'CC BY-SA 4.0'],
  'cau-cau': ['Caucau.jpg', 'MiguelAlanCS', 'CC BY-SA 4.0'],
  'tallarines-verdes': ['Tallarines verdes.jpg', 'Miguel Alan Córdova Silva', 'CC BY-SA 4.0'],
  'bistec-pobre': ['Bistec a lo pobre (11246262064).jpg', 'César Ignacio Correa Pérez', 'CC BY-SA 2.0'],
  'chicha-morada': ['Chicha morada.jpg', 'August Dominus', 'CC0'],
  'queso-helado': ['Queso helado de Arequipa.jpg', '_e.t', 'CC BY-SA 2.0'],
  'humitas': ['Humitas (1).jpg', 'JordiCuber', 'CC BY-SA 4.0'],
  'picarones': ['Peru Picarones.jpg', 'Autor en Wikimedia Commons', 'CC BY-SA 3.0'],
  'chairo': ['Sopa de chairo andino.jpg', 'Abelchristian111', 'CC BY-SA 4.0'],
  'ensalada-pollo': ['Ensalada de Pollo y aderezo.jpg', 'Photo.MarioVG', 'CC BY-SA 4.0'],
  'pescado-frito-sarza': ['Pescado frito diverso.jpg', 'Tamorlan', 'CC BY 3.0'],
  'sopa-verduras': ['Sopa de verduras con fideos cabellos de ángel.jpg', 'Horacio Cambeiro', 'CC BY 4.0'],
  'pastel-papa': ['Pastel de papa (porción).jpg', 'Horacio Cambeiro', 'CC BY-SA 4.0'],
  'mazamorra-avena': ['Banana oatmeal 2.jpg', 'Shisma', 'CC BY 4.0'],
  'frejoles-arroz': ['A Plate of Rice Served with Beans Stew.jpg', 'Uthman salma', 'CC0'],
  'ensalada-garbanzos': ['Colorful healthy Chickpea Salad - 49859083608.jpg', 'FitTasteTic', 'CC BY-SA 2.0'],
  'pure-papa-pollo': ['Grilled chicken with mashed potatoes fresh salad.jpg', 'Shark2025', 'CC BY-SA 4.0'],
  'pollo-plancha-ensalada': ['Gilled chicken breast salad.jpg', 'Sarkar Sayantan', 'CC BY-SA 4.0'],
  'avena-quinua-manzana': ['Apple cinnamon oatmeal.jpg', 'Shisma', 'CC BY 4.0'],
  'ensalada-quinua-palta': ['Quinoa Salad (5045982815).jpg', 'Geoff Peters', 'CC BY 2.0'],
  // v3.10.0 · 16 fotos más, revisadas una por una (el plato coincide con la receta)
  'tortitas-atun': ['Fish Cakes (49849478523).jpg', 'Ross Dunn', 'CC BY-SA 2.0'],
  'avena-quinua-platano': ['Banana oatmeal.jpg', 'Shisma', 'CC BY 4.0'],
  'saltado-verduras': ['Stir Fry Vegetables in Pan.jpg', 'Alabama Extension', 'CC0'],
  'salteado-verduras-arroz': ['Vegetable Fried Rice.jpg', 'Gaurav Dhwaj Khadka', 'CC BY-SA 4.0'],
  'ensalada-lentejas': ['Mediterranean Lentil Salad 1 (28905407141).jpg', 'Sharon Chen from Austin, United States', 'CC BY 2.0'],
  'pure-zapallo': ['Odia-Style Mashed Pumpkin and Potato.jpg', 'Raseswari', 'CC BY-SA 4.0'],
  'yuca-huancaina': ['Yuca frita a la huancaina.jpg', 'franzconde', 'CC BY 2.0'],
  'champinones-saltados': ['Sautéed baby bella (portobello) mushrooms.jpg', 'Cheryl from River City (Richmond), VA, USA', 'CC BY-SA 2.0'],
  'quinua-desayuno': ['Quinoa Breakfast (7865498832).jpg', 'Jennifer from Vancouver, Canada', 'CC BY 2.0'],
  'garbanzos-guisados': ['Nohut yahnisi.jpg', 'E4024', 'CC BY-SA 4.0'],
  'pollo-guisado': ['Guiso de alitas de pollo en salsa con hierbas aromáticas de la comarca del Montsiá.jpg', 'Juan Emilio Prades Bel', 'CC BY 4.0'],
};
const photoUrl = (id, w = 800) => PHOTOS[id] ? `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(PHOTOS[id][0])}?width=${w}` : '';
const photo = (r, w) => PHOTOS[r.id] ? `<img class="dish-photo" src="${photoUrl(r.id, w)}" alt="Foto de ${esc(r.t)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : '';
function recipeCard(x) {
  const ready = S.sel.length && x.m.miss.length === 0, almost = S.sel.length && x.m.miss.length === 1;
  return `<button type="button" class="rcard ${ready ? 'ready' : ''}" data-act="go" data-to="receta/${x.r.id}">
    <div class="rcard-img" style="background:${x.r.art.bg}">${foodArt(x.r, { noSteam: true })}${photo(x.r)}<span class="time-pill">${ic('clock', K, 14)}${x.r.min} min</span>${ready ? `<span class="ready-ribbon">${ic('check', W, 16)}¡Puedes hacerla ya!</span>` : almost ? `<span class="almost-ribbon">Te falta solo 1</span>` : ''}</div>
    <div class="rcard-body">
      <div class="row" style="align-items:flex-start"><h3 class="h2" style="flex:1">${esc(x.r.t)}</h3>${ic('chevR', S2)}</div>
      <div class="wrap">${S.sel.length ? badge('match', x.m.have.length === S.sel.length ? `Usa tus ${S.sel.length} ingredientes` : `Usa ${x.m.have.length} de tus ${S.sel.length} ingredientes`) : ''}${badge('valid', 'Catálogo de prueba')}</div>
      ${S.sel.length ? (x.m.miss.length ? badge('falta', missText(x.m)) : badge('tiene', '¡Tienes todos los ingredientes! Puedes cocinarla ahora')) : `<p class="cap c2">${esc(x.r.desc)}</p>`}
      <div class="divider"></div>
      <div class="row between" style="align-items:flex-end">
        <div><div class="cap c2">Costo para ${S.ppl} ${S.ppl > 1 ? 'personas' : 'persona'}</div><div class="cost">${money(r2(x.c.total * S.ppl / x.r.por))}</div><div class="cap b-semi c2">${money(x.c.per)} / porción</div></div>
        <div class="meta-col"><span>${ic('flame', S2, 18)}${x.r.nut.kcal} kcal/porción</span><span>${ic('users', S2, 18)}${S.ppl} ${S.ppl > 1 ? 'porciones' : 'porción'}</span></div>
      </div>
    </div></button>`;
}
const gate = (title, text) => `<div class="sec gate"><div class="circle" style="width:88px;height:88px;background:var(--verde-suave)">${ic('lock', G, 40)}</div>
  <h1 class="h1 center">${title}</h1><p class="body c2 center">${text}</p>
  <div class="stack">${btn('pri', 'Crear cuenta gratis', 'data-act="go" data-to="acceso?modo=registro"')}${btn('sec', 'Ya tengo cuenta', 'data-act="go" data-to="acceso?modo=login"')}</div></div>`;

S.sel = (Array.isArray(S.sel) ? S.sel : []).filter(id => INGREDIENTS[id]).slice(0, 5); // por si quedó un ingrediente que ya no existe

/* ---------- Pantallas ---------- */
const screens = {};

screens.bienvenida = () => ({
  html: `<div class="welcome">
    <div class="welcome-art"><div class="welcome-brand-lockup"><div class="welcome-plate"><img src="assets/plate-cover.png" alt="Plato saludable con pollo a la plancha y verduras" width="760" height="760" fetchpriority="high"></div><div class="welcome-brand-text"><span class="welcome-kicker">TU COCINA, TU PUNTO DE PARTIDA</span><h1 class="welcome-title">ComeSano</h1><p class="welcome-subtitle">Cocina rico con lo que ya tienes.</p></div></div></div>
    <div class="sec" style="gap:14px;padding-top:24px">
      <p class="welcome-kicker">UNA FORMA MÁS FÁCIL DE COCINAR</p><h2 class="welcome-title welcome-intro-title">¡Aprovecha lo que ya tienes en casa!</h2><p class="welcome-subtitle">Encuentra recetas para tus ingredientes y tu presupuesto.</p>
      <ul class="tips">
        <li>${ic('search', G, 20)}<span>Busca recetas con los ingredientes que tienes en casa.</span></li>
        <li>${ic('heart', G, 20)}<span>Crea tu cuenta y guarda tus recetas favoritas.</span></li>
      </ul>
    </div></div>`,
  cta: `<div class="stack">${btn('pri', 'Comenzar', 'data-act="toguide"')}${btn('txt', `Saltar e ir al buscador ${ic('chevR', G, 18)}`, 'data-act="start"')}</div>`,
});


/* Guía paso a paso al abrir la app (desde la v3.4) */
screens.guia = () => {
  const idx = Math.max(0, Math.min(ONBOARDING_STEPS.length - 1, Number(SS.get('cs_guide_step', 0)) || 0));
  const cur = ONBOARDING_STEPS[idx], isLast = idx === ONBOARDING_STEPS.length - 1;
  return {
    html: `<div class="sec page-title"><div class="row between"><span class="eyebrow">GUÍA RÁPIDA</span><button type="button" class="skip-btn" data-act="start">Saltar guía →</button></div>
      <h1 class="h1">Antes de empezar</h1><p class="body c2">En ${ONBOARDING_STEPS.length} pasos cortos.</p></div>
      <div class="sec" style="gap:14px">
        <div class="row between"><span class="cap b-semi c2">Paso ${cur.step} de ${ONBOARDING_STEPS.length}</span><span class="badge badge-step-${cur.color}">${esc(cur.badge)}</span></div>
        <div class="stepper-bar" role="tablist" aria-label="Pasos de la guía">${ONBOARDING_STEPS.map((st, i) => `<button type="button" role="tab" aria-selected="${i === idx}" class="step-dot ${i === idx ? 'active ' + st.color : i < idx ? 'done' : ''}" data-act="setstep" data-step="${i}" aria-label="Ir al paso ${st.step}"><span>${i < idx ? '✓' : st.step}</span></button>`).join('')}</div>
        <article class="wizard-card theme-${cur.color}" aria-live="polite"><h2 class="h1">${esc(cur.title)}</h2><p class="body">${esc(cur.desc)}</p>${cur.glossary ? `<dl class="gloss">${GLOSARIO.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>` : ''}<div class="wizard-tip">${ic('info', 'currentColor', 18)}<span>${esc(cur.tip)}</span></div></article>
      </div>`,
    cta: `<div class="row" style="gap:10px">${idx > 0 ? btn('sec', '← Anterior', 'data-act="prevstep" style="flex:1"') : ''}${isLast ? btn('pri', '¡Empezar a buscar recetas!', 'data-act="start" style="flex:2"') : btn('pri', 'Siguiente paso →', 'data-act="nextstep" style="flex:2"')}</div>`,
  };
};

screens.manual = () => ({ nav:'cuenta', html:`<div class="sec page-title"><span class="eyebrow">GUÍA DE INICIO</span><h1 class="h1">Cómo usar ComeSano</h1><p class="body c2">En pocos pasos puedes encontrar recetas con lo que tienes en casa.</p></div>
  <div class="sec manual-list">
    <article class="card manual-step"><span class="manual-num">01</span><div><h2 class="h2">Busca tus ingredientes</h2><p class="body c2">Escribe el nombre de un alimento, por ejemplo papa, palta, arroz o choclo. También puedes probar nombres alternativos.</p></div></article>
    <article class="card manual-step"><span class="manual-num">02</span><div><h2 class="h2">Selecciona lo que tienes</h2><p class="body c2">Agrega de 3 a 5 ingredientes. La app considera básicos como agua, sal, aceite y pimienta.</p></div></article>
    <article class="card manual-step"><span class="manual-num">03</span><div><h2 class="h2">Explora las recetas</h2><p class="body c2">Revisa cuánto coincide cada receta con tus ingredientes y qué productos te faltan.</p></div></article>
    <article class="card manual-step"><span class="manual-num">04</span><div><h2 class="h2">Elige y cocina</h2><p class="body c2">Abre una receta para ver cantidades, porciones, preparación, costo estimado e información nutricional. La «Lista de compras» junta lo que te falta para copiarlo o enviarlo por WhatsApp, y puedes tocar cada paso al terminarlo. Con el «Modo cocina» ves un paso a la vez, con letra grande y temporizador.</p></div></article>
    <article class="card manual-step"><span class="manual-num">05</span><div><h2 class="h2">Guarda tus favoritas</h2><p class="body c2">Puedes crear una cuenta para conservar tus recetas favoritas en este dispositivo.</p></div></article>
    <article class="card manual-step"><span class="manual-num">06</span><div><h2 class="h2">Arma tu menú y ajusta precios</h2><p class="body c2">Con tu cuenta, toca «Agregar a mi menú» en varias recetas y obtén una sola lista de compras (Favoritos → Mi menú de la semana). En Mi cuenta → Mis precios puedes poner lo que cuesta cada ingrediente en tu mercado. También puedes escribir el nombre de un plato en el buscador.</p></div></article>
    <article class="card manual-step"><span class="manual-num">07</span><div><h2 class="h2">Más ayudas</h2><p class="body c2">Si te falta un ingrediente, la receta te dice con qué reemplazarlo. En los resultados puedes filtrar por costo y tiempo. Califica las recetas que cocinaste (las verás en Favoritos), repite tu última búsqueda desde Buscar y activa «Letra grande» en Mi cuenta.</p></div></article>
    <div class="card"><h2 class="h2">Glosario: ¿qué significa cada término?</h2><dl class="gloss">${GLOSARIO.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></div>
    <div class="card manual-tip"><h2 class="h2">Consejo</h2><p class="body c2">Si no encuentras un ingrediente, intenta con otro nombre. Por ejemplo, también puedes buscar palta como aguacate, camote como batata o vainita como ejote.</p></div>
    <div class="manual-actions">${btn('pri','Empezar a buscar recetas','data-act="go" data-to="buscar"')}${btn('sec','Ver la guía paso a paso','data-act="toguide"')}${btn('sec','Créditos de fotos y precios','data-act="go" data-to="creditos"')}</div>
  </div>` });

screens.creditos = () => ({ nav:'cuenta', html:`${topbar('Créditos de fotos y precios', 'manual')}
  <div class="sec"><div class="card" style="gap:10px"><p class="body c2">Las fotos reales provienen de <strong>Wikimedia Commons</strong> y se usan bajo licencias libres, citando a su autor. Las recetas sin foto verificada muestran una ilustración propia de ComeSano, marcada como «Ilustración». Toca un plato para ver el archivo original y su licencia.</p><p class="body c2"><strong>Precios:</strong> ${Object.keys(SISAP_AQP).filter(k => INGREDIENTS[k]).length} productos con el precio promedio oficial del <a href="${CFG.SISAP_URL}" target="_blank" rel="noopener">SISAP-MIDAGRI</a> en los mercados minoristas de Arequipa (${esc(SISAP_FECHA)}; elaboración MINAGRI-DGESEP-DEIA). Los productos que el SISAP no publica usan el mercado San Camilo de Arequipa (diario El Búho, 22 de noviembre de 2026) o referencias de noviembre de 2026: Mi Mercado y Nueva Esperanza de la plataforma Andrés Avelino Cáceres y Feria Altiplano, según Diario Correo (14 y 28 de noviembre), Diario El Pueblo (21 y 29 de noviembre) y Revelación (15 de noviembre); leche condensada y otros envasados, Plaza Vea. Pueden variar según el mercado y el puesto. En «Mis precios» cada ingrediente indica su fuente, y puedes poner el precio de tu mercado o subir un reporte SISAP más reciente.</p></div></div>
  <div class="sec credits">${Object.entries(PHOTOS).map(([id, [f, a, l]]) => { const r = RECIPES.find(x => x.id === id); return r ? `<a class="card credit" href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, '_'))}" target="_blank" rel="noopener"><div class="fthumb" style="background:${r.art.bg};position:relative">${foodArt(r, { noSteam: true })}${photo(r, 200)}</div><div><strong>${esc(r.t)}</strong><p class="cap c2">Foto: ${esc(a)} · ${esc(l || 'Licencia libre, ver archivo')}</p><p class="cap c2">${esc(f)}</p></div></a>` : ''; }).join('')}</div>` });

screens.buscar = () => {
  return {
    nav: 'buscar',
    html: `<header class="app-header">
        <div class="brandline"><div class="row" style="gap:11px"><span class="logo-mark">${ic('bowl', W, 24)}</span><span class="logo">ComeSano<span class="logo-period">.</span></span></div>
          <span class="brand-note">COCINA CON LO QUE TIENES</span></div>
      </header>
      ${offlineBanner()}
      <section class="discover-hero">
        <div class="discover-copy">
          <span class="eyebrow"><span class="eyebrow-dot"></span> SABORES DE CASA · AREQUIPA</span>
          <h1 class="display-title">Lo bueno empieza <em>con lo que tienes.</em></h1>
          <p class="discover-lead">Cuéntanos qué hay en tu cocina. Nosotros te ayudamos a convertirlo en algo delicioso.</p>
          <div class="discover-points"><span>${ic('leaf', G, 17)} Aprovecha tus ingredientes</span><span>${ic('coins', G, 17)} Cuida tu presupuesto</span></div>
        </div>
        <div class="discover-art" aria-hidden="true"><div class="art-orbit"></div>${foodArt(R_BY_ID['locro-de-zapallo'], { noSteam: true })}<span class="art-note">Hecho en casa,<br><b>con mucho sabor.</b></span></div>
      </section>
      <section class="ingredient-panel">
        <div class="ingredient-heading"><div><span class="eyebrow">TU COCINA, TU PUNTO DE PARTIDA</span><h2 class="h1">¿Qué ingredientes tienes hoy?</h2><p class="body c2">Selecciona de 3 a 5 ingredientes para encontrar recetas.</p></div></div>
        <div class="search-wrap">
          <label class="sr-only" for="q">Buscar ingrediente</label>
          <div class="field-box search-box">${ic('search', S2, 22)}<input id="q" type="search" autocomplete="off" enterkeyhint="done" placeholder="Prueba con palta, papa, choclo…" aria-controls="dd" aria-autocomplete="list"><button type="button" class="search-go" data-act="searchgo" aria-label="Agregar el ingrediente escrito">${ic('plus', W, 18)}<span>Agregar</span></button></div>
          <div id="dd" class="dropdown" role="listbox" hidden></div>
        </div>
        <div class="selected-section" id="selbox"></div>
        <p class="pantry-mini cap c2">${ic('info', GD, 16)} Ya cuentas con agua, sal, aceite y pimienta: no hace falta agregarlos.</p>
      </section>
      <div class="sec popular-section" id="popbox"></div>
      <div class="sec"><button type="button" class="card wheel-cta" data-act="go" data-to="ruleta"><span class="wheel-mini" aria-hidden="true"></span><span style="flex:1;text-align:left"><span class="body b-semi d-block">¿No sabes qué cocinar hoy?</span><span class="cap c2">Gira la ruleta y te elegimos una receta</span></span>${ic('chevR', S2, 18)}</button></div>
      <section class="sec cheap-week" aria-labelledby="cheapTitle"><div class="row between"><h2 class="h2" id="cheapTitle">Más económicas esta semana</h2><span class="cap c2">por porción</span></div>
        <div class="cheap-row" role="list">${cheapWeek().map(x => `<button type="button" role="listitem" class="cheap-card" data-act="go" data-to="receta/${x.r.id}"><span class="cheap-img" style="background:${x.r.art.bg}">${foodArt(x.r, { noSteam: true })}${photo(x.r, 300)}</span><span class="body b-semi cheap-name">${esc(x.r.t)}</span><span class="cap b-semi cv">${money(x.per)} · ${x.r.min} min</span></button>`).join('')}</div>
        <p class="cap c2">Según precios de mercados de Arequipa (${esc(CFG.PRECIOS_FECHA)}) o tus propios precios.</p></section>
      <section class="quick-recommendations" aria-labelledby="quickTitle">
        <div class="quick-head"><div><span class="eyebrow">INSPÍRATE PARA HOY</span><h2 class="h2" id="quickTitle">Recomendaciones rápidas</h2></div><span class="quick-spark">${ic('leaf', TT, 19)}</span></div>
        <div class="quick-grid" role="list">
          ${[
            ['desayuno','☀️','Desayuno','Energía para la mañana'],
            ['almuerzo','🍲','Almuerzo','Platos de fondo caseros'],
            ['cena','🌙','Cena ligera','Suaves y fáciles de digerir'],
            ['vegetariano','🥬','Vegano / Vegetariano','Opciones con vegetales y legumbres'],
            ['hierro','💪','Alto en hierro','Recetas con ingredientes fuente de hierro'],
            ['economico','💰','Súper económico','Cuidando el presupuesto'],
            ['tiempo','⏱️','Listo en ≤ 30 min','Cuando tienes poco tiempo']
          ].map(([id,emoji,title,sub]) => `<button type="button" class="quick-card" data-act="quickset" data-set="${id}"><span class="quick-icon qi-${id}" aria-hidden="true">${emoji}</span><span class="quick-copy"><b>${title}</b><small>${sub}</small></span><span class="quick-arrow">${ic('chevR', S2, 17)}</span></button>`).join('')}
        </div>
      </section>`,
    cta: `<div id="ctaslot"></div>`,
    after() {
      if (!LS.get('cs_coach2', 0)) setTimeout(() => { if (parse().name === 'buscar' || !parse().name) coach(0); }, 450);
      const q = $('#q');
      q.addEventListener('input', () => renderDropdown(q.value));
      q.addEventListener('focus', () => { document.body.classList.add('typing'); if (innerWidth < 700 && !$('#coach')) setTimeout(() => $('.search-wrap')?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 250); });
      q.addEventListener('blur', () => setTimeout(() => document.body.classList.remove('typing'), 200));
      q.addEventListener('keydown', e => {
        if (e.key === 'Enter') { e.preventDefault(); if ($('#dd')?.dataset.dish === '1') { const d = $('#dd .dish-opt'); if (d) { go(d.dataset.to); return; } } const a = alreadyIn(q.value); if (a) { announce(`Ya agregaste ${INGREDIENTS[a].n}.`); return; } const first = $('#dd [data-ing]'); if (first) addIng(first.dataset.ing); }
        if (e.key === 'Escape') { q.value = ''; renderDropdown(''); }
      });
      refreshPicker();
    },
  };
};
function synonymLabel(ing, query = '') {
  const q = String(query || '').trim();
  const aliases = [...new Set((ing.syn || []).map(x => String(x).trim()).filter(x => x && norm(x) !== norm(ing.n)))];
  if (q && norm(ing.n).startsWith(norm(q))) {
    const seen = new Set();
    const other = aliases.filter(x => { const k = norm(x); if (k.startsWith(norm(ing.n)) || seen.has(k)) return false; seen.add(k); return true; }).slice(0, 2);
    return other.length ? `También llamado: ${other.map(esc).join(', ')}` : 'Nombre usado en ComeSano';
  }
  const matched = aliases.find(x => norm(x) === norm(q));
  if (matched) return `Equivalente a «${esc(q)}»`;
  if (q && aliases.some(x => norm(x).startsWith(norm(q)))) return `También llamado «${esc(aliases.find(x => norm(x).startsWith(norm(q))))}»`;
  return aliases.length ? `También llamado: ${esc(aliases[0])}` : 'Nombre usado en ComeSano';
}
function renderDropdown(v) {
  const dd = $('#dd'); if (!dd) return;
  const nq = norm(v);
  if (nq.length < 2) { dd.hidden = true; dd.innerHTML = ''; return; } // con una sola letra aún no se sugiere nada (antes decía «No encontramos «a»»)
  let html = '';
  if (S.sel.length >= 5) html = `<div class="dd-msg">${ic('info', TT, 20)}Llegaste al límite de 5 ingredientes. Quita uno para agregar otro.</div>`;
  else {
    const pantryHit = nq.length >= 3 && PANTRY.some(p => similarity(nq, norm(p)) >= 0.75 || norm(p).startsWith(nq));
    const pantryExact = PANTRY.some(p => norm(p) === nq || singular(norm(p)) === singular(nq));
    if (pantryHit) html += `<div class="dd-msg">${ic('pkg', GD, 20)}Ya lo asumimos en tu despensa básica, no necesitas agregarlo.</div>`;
    const alreadyId = alreadyIn(v), already = alreadyId ? [alreadyId] : null;
    const sug = pantryExact ? [] : suggestions(v).filter(x => !S.sel.includes(x.id));
    if (already) html += `<div class="dd-msg">${ic('check', GD, 20)}Ya agregaste ${esc(INGREDIENTS[already[0]].n)} a tus ingredientes.</div>`;
    if (sug.length) {
      html += `<div class="cap b-semi c2 dd-head">${sug.some(s => !s.prefix) ? '¿Quisiste decir…?' : 'Sugerencias'}</div>`;
      html += sug.map(s => `<button type="button" class="dd-opt" role="option" data-act="add" data-ing="${s.id}">
        <span style="flex:1"><span class="body b-semi d-block">${INGREDIENTS[s.id].n} ${USE[s.id] ? `<span class="use-tag">En ${USE[s.id]} receta${USE[s.id] > 1 ? 's' : ''}</span>` : '<span class="use-tag none">Aún sin recetas</span>'}</span><span class="cap c2 dd-alias">${synonymLabel(INGREDIENTS[s.id], v)}</span>${s.prefix ? '' : `<span class="cap c2">Coincidencia aproximada con «${esc(v.trim())}»</span>`}</span>
        <span class="add-pill">${ic('plus', W, 18)}Agregar</span></button>`).join('');
    } else if (!pantryHit && !already) html += `<div class="dd-msg">${ic('alert', TT, 20)}<span>No encontramos «${esc(v.trim())}». Prueba con otro nombre o con uno de estos ingredientes que tienen más recetas:</span></div><div class="dd-chips">${TOP_INGS.filter(id => !S.sel.includes(id)).slice(0, 4).map(id => `<button type="button" class="chip sug sm" data-act="add" data-ing="${id}">${ic('plus', G, 16)}${INGREDIENTS[id].n}</button>`).join('')}</div>`;
  }
  const dishes = dishMatches(v), k = norm(v).trim();
  // Si lo escrito es claramente el nombre de un plato («ají de gallina») y no hay un ingrediente que empiece así, el plato va primero y Enter lo abre.
  const strong = dishes.length > 0 && k.includes(' ') && norm(dishes[0].t).includes(k) && !suggestions(v).some(x => x.prefix);
  if (dishes.length) html = html.replace(/<div class="dd-msg">[^]*?No encontramos[^]*?<\/div><div class="dd-chips">[^]*?<\/div>/, '');
  html = strong ? dishHtml(dishes) + html : html + dishHtml(dishes);
  dd.dataset.dish = strong ? '1' : '';
  dd.innerHTML = html; dd.hidden = false;
  dd.dataset.already = S.sel.length < 5 && alreadyIn(v) ? '1' : '';
}
// ¿Lo escrito es exactamente un ingrediente que ya está en la lista? (evita que Enter agregue otro parecido, p. ej. «papa» → Papaya)
function alreadyIn(v) { const k = singular(v); return S.sel.find(id => [INGREDIENTS[id].n, ...(INGREDIENTS[id].syn || [])].some(x => singular(x) === k)); }
function refreshPicker() {
  const n = S.sel.length;
  $('#selbox').innerHTML = `<div class="row between"><h2 class="h2">Tus ingredientes</h2><span class="cap b-semi cv">${n}/5 seleccionados</span></div>
    <div class="progress" aria-hidden="true">${[0, 1, 2, 3, 4].map(i => `<span class="${i < n ? 'on' : ''}"></span>`).join('')}</div>
    ${n ? `<div class="wrap">${S.sel.map(id => `<button type="button" class="chip sel" data-act="remove" data-ing="${id}" aria-label="Quitar ${INGREDIENTS[id].n}">${INGREDIENTS[id].n}${ic('x', GD, 18)}</button>`).join('')}</div>
      <div class="search-hint" role="status">${ic('info', GD, 19)}<span>${n < 3 ? `<strong>Te faltan ingredientes.</strong> Agrega ${3 - n} más (mínimo 3, máximo 5) para buscar recetas.` : `<strong>¡Listo para buscar!</strong> ${n < 5 ? 'Puedes agregar hasta 5 ingredientes para afinar el resultado.' : 'Buscaremos recetas que aprovechen la mayor cantidad posible de tus ingredientes.'}`}</span></div>`
        : `<div class="empty-sel">${ic('leaf', S2, 20)}<span>Aún no agregas ingredientes.</span><button type="button" class="link" data-act="example">Probar con un ejemplo</button></div>${lastSearchBtn()}`}`;
  const pop = POPULAR.filter(id => !S.sel.includes(id));
  $('#popbox').innerHTML = pop.length ? `<h2 class="h2">Populares en Arequipa</h2><div class="wrap">${pop.map(id => `<button type="button" class="chip sug" data-act="add" data-ing="${id}" ${n >= 5 ? 'disabled' : ''}>${ic('plus', G, 18)}${INGREDIENTS[id].n}</button>`).join('')}</div>` : '';
  $('#ctaslot').innerHTML = btn('pri', n >= 3 ? `Buscar recetas (${n} ingredientes)` : 'Buscar recetas', 'data-act="search"');
  fitDock();
}
function lastSearchBtn() {
  const last = (LS.get('cs_last', []) || []).filter(id => INGREDIENTS[id]);
  return last.length >= 3 ? `<button type="button" class="card repeat-last" data-act="repeatlast">${ic('clock', G, 22)}<span style="flex:1;text-align:left"><span class="body b-semi d-block">Repetir tu última búsqueda</span><span class="cap c2">${last.map(id => INGREDIENTS[id].n).join(', ')}</span></span>${ic('chevR', S2, 18)}</button>` : '';
}
function addIngSilent(id) { if (!S.sel.includes(id) && S.sel.length < 5) { S.sel.push(id); save(); } }
function popHeart() {
  const b = $('[data-act="unfav"]'); if (!b) return;
  b.classList.add('just-saved');
  b.classList.add('fav-pop');
  const burst = document.createElement('span'); burst.className = 'heart-burst'; burst.setAttribute('aria-hidden', 'true');
  burst.innerHTML = Array.from({ length: 8 }, (_, i) => `<i style="--a:${i * 45}deg"></i>`).join('');
  b.appendChild(burst); setTimeout(() => burst.remove(), 900);
}
function addIng(id) {
  if (S.sel.includes(id)) return;
  if (S.sel.length >= 5) { toast('Llegaste al límite de 5 ingredientes.'); return; }
  S.sel.push(id); save();
  const q = $('#q'); if (q) { q.value = ''; renderDropdown(''); }
  refreshPicker();
  announce(`${INGREDIENTS[id].n} agregado. ${S.sel.length} de 5.`);
}

screens.resultados = () => {
  if (S.sel.length < 3 && !S.quickFilter) return { redirect: 'buscar' };
  const base = resultsBase(), list = results(), filt = !!(S.fCost || S.fTime);
  if (S.sel.length >= 3) LS.set('cs_last', S.sel.slice()); // para «Repetir tu última búsqueda»
  return {
    nav: 'buscar',
    html: `${topbar('Recetas para ti', 'buscar')}
      <div class="summary"><div class="row between"><span class="body b-semi">${S.quickFilter ? `Recomendación: ${({desayuno:'Desayuno',almuerzo:'Almuerzo',cena:'Cena ligera',vegano:'Vegano',vegetariano:'Vegano / Vegetariano',hierro:'Alto en hierro',economico:'Súper económico',tiempo:'Listo en poco tiempo'})[S.quickFilter]}` : `Buscaste ${S.sel.length} ingrediente${S.sel.length > 1 ? 's' : ''}`}</span>
        <button type="button" class="edit-btn" data-act="go" data-to="buscar">${ic('pencil', G, 18)}Editar búsqueda</button></div>
        ${S.sel.length ? `<div class="wrap">${S.sel.map(id => `<span class="tag">${ic('check', GD, 16)}${INGREDIENTS[id].n}</span>`).join('')}</div>` : ''}</div>
      ${offlineBanner()}
      <div class="sec res-head"><h1 class="h1">${filt ? `${list.length} de ${base.length} recetas` : `${list.length} receta${list.length === 1 ? '' : 's'} encontrada${list.length === 1 ? '' : 's'}`}</h1>
        <div class="res-tools">
          <div class="mini-ppl" role="group" aria-labelledby="pplMini"><span class="cap b-semi c2" id="pplMini">${ic('users', G, 16)} Personas</span>
            <div class="stepper sm"><button type="button" class="step-btn" data-act="people" data-d="-1" aria-label="Una persona menos" ${S.ppl <= 1 ? 'disabled' : ''}>−</button><output class="step-val" aria-live="polite">${S.ppl}</output><button type="button" class="step-btn" data-act="people" data-d="1" aria-label="Una persona más" ${S.ppl >= 12 ? 'disabled' : ''}>+</button></div></div>
          <label class="sort-sel"><span class="cap b-semi c2">Ordenar por</span><select id="sortSel">${Object.entries(SORTS).map(([k, o]) => `<option value="${k}" ${S.sort === k ? 'selected' : ''}>${o.l}</option>`).join('')}</select></label>
        </div>
        <div class="res-filters" role="group" aria-label="Filtros">
          <label class="sort-sel"><span class="cap b-semi c2">Costo por porción</span><select id="fCost">${[[0, 'Cualquiera'], [2, 'Hasta S/ 2'], [3, 'Hasta S/ 3'], [5, 'Hasta S/ 5']].map(([v, l]) => `<option value="${v}" ${S.fCost === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
          <label class="sort-sel"><span class="cap b-semi c2">Tiempo</span><select id="fTime">${[[0, 'Cualquiera'], [30, 'Hasta 30 min'], [45, 'Hasta 45 min'], [60, 'Hasta 1 hora']].map(([v, l]) => `<option value="${v}" ${S.fTime === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
        </div>
        ${filt ? `<button type="button" class="link" data-act="clearfilters">Quitar filtros</button>` : ''}
        <p class="cap c2">${SORTS[S.sort].note} Costos y cantidades para ${S.ppl} ${S.ppl > 1 ? 'personas' : 'persona'}.</p>
        ${S.sort === 'cost' && list.length ? badge('ahorro', `Más económica: ${money(list[0].c.per)} por porción`) : ''}
        ${S.sel.length && list.some(x => !x.m.miss.length) ? `<div class="ready-note">${ic('check', W, 18)}<span><b>${list.filter(x => !x.m.miss.length).length} receta${list.filter(x => !x.m.miss.length).length > 1 ? 's' : ''} que puedes hacer ya</b> con lo que tienes en casa.</span></div>` : ''}</div>
      <div class="sec list">${list.length ? list.map(recipeCard).join('') : filt && base.length ? `<div class="empty">${ic('search', S2, 40)}<p class="body c2 center">Ninguna receta cumple esos filtros. Hay ${base.length} receta${base.length > 1 ? 's' : ''} con tus ingredientes si quitas los filtros.</p><div class="center">${btn('sec', 'Quitar filtros', 'data-act="clearfilters"')}</div></div>` : `<div class="empty">${ic('search', S2, 40)}<p class="body c2 center">Aún no tenemos recetas con esos ingredientes. Agrega uno de los que más se usan en nuestras recetas:</p><div class="wrap" style="justify-content:center">${TOP_INGS.filter(id => !S.sel.includes(id)).slice(0, 5).map(id => `<button type="button" class="chip sug" data-act="addgo" data-ing="${id}">${ic('plus', G, 18)}${INGREDIENTS[id].n} · ${USE[id]} recetas</button>`).join('')}</div><div class="center">${btn('sec', 'Editar ingredientes', 'data-act="go" data-to="buscar"')}</div></div>`}</div>
      <div class="sec"><p class="cap c2">Costos orientativos con precios referenciales de mercados de Arequipa (${CFG.PRECIOS_FECHA}). Pueden variar según el mercado y el puesto.</p></div>`,
    after() {
      $('#sortSel')?.addEventListener('change', e => { S.sort = e.target.value; save(); render(); announce(`Ordenado por ${SORTS[S.sort].l}`); });
      const fil = (k, el) => el?.addEventListener('change', e => { S[k] = Number(e.target.value) || 0; save(); render(); announce(`${results().length} recetas con ese filtro`); });
      fil('fCost', $('#fCost')); fil('fTime', $('#fTime'));
    },
  };
};

/* ---------- v3.13 · Ayudas de la receta (pedidas en la encuesta) ---------- */
// Dificultad: según tiempo, número de pasos y si necesita remojo.
const difficulty = r => { const soak = r.steps.some(t => /noche anterior/i.test(t)); return soak || r.min > 60 || r.steps.length > 6 ? ['Elaborada', 'dif-3'] : r.min > 30 || r.steps.length > 4 ? ['Media', 'dif-2'] : ['Fácil', 'dif-1']; };
// Tiempo: cocinar para más personas tarda un poco más (más cantidad que picar y que hervir).
const timeFor = (r, ppl) => { const f = ppl / r.por; return f <= 1 ? r.min : Math.round(r.min * (1 + 0.12 * (f - 1)) / 5) * 5; };
// Señales de fuego y de «listo» que se muestran debajo de cada paso.
const STEP_HINTS = [
  [/sin (dejar )?(que )?(hierva|hervir)|sin hervir/i, 'Fuego bajo', null],
  [/fuego (muy )?bajo|a fuego lento/i, 'Fuego bajo', null],
  [/fuego medio/i, 'Fuego medio', null],
  [/fuego alto|fuego fuerte/i, 'Fuego alto', null],
  [/\bhornea\b|horno a \d|horno precalentado/i, 'Horno a 180 °C', 'cuando esté dorado por encima'],
  [/\bd[oó]ra(lo|la|los|las|r)?\b|\bdóra/i, 'Fuego medio-alto', 'cuando tenga color dorado por fuera'],
  [/\bfr[ií]e(lo|la|los|las)?\b|\bfre[ií]r\b/i, 'Fuego medio-alto', 'cuando esté dorado y crocante; escúrrelo en papel'],
  [/aderezo|\bsofr[ií]e|\bsofre[ií]r/i, 'Fuego medio', 'cuando la cebolla se vea transparente y huela rico'],
  [/\bhierv|\bherv|\bsancocha(r|n)?\b/i, 'Fuego alto hasta que hierva, luego medio', null],
  [/\bsaltea|\bsaltéa/i, 'Fuego alto', 'cuando las verduras sigan algo crocantes'],
];
const READY_HINTS = [
  [/\b(papas?|camote|yuca|oca|olluco)\b/i, 'cuando la pinches con un tenedor y entre fácil'],
  [/\bpollo\b/i, 'cuando por dentro ya no esté rosado'],
  [/\b(pescado|trucha)\b/i, 'cuando la carne se separe fácil con un tenedor'],
  [/\b(frejoles|lentejas|pallares|garbanzos|habas)\b/i, 'cuando estén suaves al apretarlas'],
  [/\b(fideos?|tallarines)\b/i, 'cuando estén suaves pero firmes al morder'],
  [/\barroz\b/i, 'cuando ya no quede agua y el grano esté suave'],
  [/\b(carne|res|cerdo|h[ií]gado|bistecs?)\b/i, 'cuando esté suave al pincharla'],
];
function stepHint(t) {
  if (/^(lic[uú]a|mezcla|sirve|termina|prueba|decora|corta|pela|lava|bate|añade el br)/i.test(t.trim()) && !/\b(cocina|hierv|fr[ií]e|d[oó]ra|sancocha\b|saltea|hornea)/i.test(t)) return null;
  if (/\bsirve\b/i.test(t) && !/\b(cocina|hierv|fr[ií]e|d[oó]ra|sancocha\b|saltea|hornea)/i.test(t)) return null;
  let fire = null, ready = null;
  for (const [re, f, rd] of STEP_HINTS) if (re.test(t)) { fire ||= f; ready ||= rd; }
  const temp = t.match(/(\d{3})\s?°\s?C/); if (fire && /^Horno/.test(fire) && temp) fire = `Horno a ${temp[1]} °C`;
  if (/\b(cocina|hierv|herv|sancocha\b|tapa|d[oó]ra|fr[ií]e)/i.test(t)) for (const [re, rd] of READY_HINTS) if (re.test(t)) { ready = rd; break; }
  if (/\bhuevos?\b/i.test(t) && !/duro/i.test(t) && /\b(fr[ií]e|cuaj|cocina|sartén)/i.test(t)) ready = 'cuando la clara esté blanca y firme';
  if (/hasta que|hasta dorar|hasta cuajar|hasta que espese/i.test(t)) ready = null; // el paso ya dice cuándo está listo
  if (/sopa|caldo|tazas de agua|litros de agua/i.test(t) && ready && /grano/.test(ready)) ready = null;
  return fire || ready ? { fire, ready } : null;
}
const hintHtml = t => { const h = stepHint(t); return h ? `<span class="step-hint cap">${h.fire ? `<span>${ic('flame', TT, 14)}${h.fire}</span>` : ''}${h.ready ? `<span>${ic('check', G, 14)}Listo ${h.ready}</span>` : ''}</span>` : ''; };
// Medida casera aproximada (tazas, unidades, dientes…) para quien no tiene balanza.
function houseMeasure(id, q) {
  const m = MEDIDAS[id]; if (!m) return '';
  const n = q / m[0]; if (n < 0.2) return /culantro|perejil|huacatay|cebolla_china/.test(id) ? '≈ unas ramitas' : '';
  const r = n < 3 ? Math.round(n * 4) / 4 : Math.round(n * 2) / 2; if (!r) return '';
  const w = Math.floor(r), fr = { 0.25: '¼', 0.5: '½', 0.75: '¾' }[r - w] || '';
  return `≈ ${w ? w : ''}${fr} ${r > 1 ? m[2] : m[1]}`;
}
const NUT_HELP = { Calorías: 'energía para el día', Proteínas: 'forman los músculos', Grasas: 'energía de reserva', Carbohidratos: 'energía rápida', Hierro: 'previene la anemia' };

screens.receta = (arg) => {
  const r = R_BY_ID[arg];
  if (!r) return { nav: 'buscar', html: `${topbar('Receta', 'buscar')}<div class="empty">${ic('alert', TT, 40)}<p class="body center">No encontramos esta receta.</p></div>` };
  const saved = isFav(r.id);
  if (isOffline() && !saved) {
    return { nav: 'buscar', html: `${topbar('Sin conexión', 'buscar')}${offlineBanner()}<div class="sec gate"><div class="circle" style="width:88px;height:88px;background:var(--off-suave)">${ic('wifiOff', O, 40)}</div>
      <h1 class="h1 center">Esta receta no está guardada en tu dispositivo</h1><p class="body c2 center">Sin internet solo puedes abrir las recetas que guardaste en Favoritos. Vuelve a conectarte para ver «${esc(r.t)}».</p>
      <div class="stack">${btn('pri', 'Ir a mis favoritos', 'data-act="go" data-to="favoritos"')}${S.offlineSim ? btn('sec', 'Volver a conectarme', 'data-act="online"') : ''}</div></div>` };
  }
  const m = matchOf(r), base = costOf(r), hasSel = S.sel.length > 0;
  const ppl = S.ppl, f = ppl / r.por;
  const units = v => { const r = v < 1 ? Math.max(0.25, Math.round(v * 4) / 4) : Math.round(v * 2) / 2, w = Math.floor(r), fr = { 0.25: '¼', 0.5: '½', 0.75: '¾' }[r - w] || ''; return (w ? String(w) : '') + fr; };
  const scaleNote = n => n ? n.replace(/(\d+(?:[.,]\d+)?)/, x => units(parseFloat(x.replace(',', '.')) * f)) : n;
  const c = { items: base.items.map(it => ({ ...it, q: it.q * f, c: r2(it.c * f), note: it.note ? scaleNote(it.note) : it.id === 'huevo' ? `${units(it.q * f / 0.06)} unid.` : '' })), total: r2(base.total * f), per: base.per };
  const mins = timeFor(r, ppl), [dif, difCls] = difficulty(r);
  const shareTxt = [`*${r.t}* — ComeSano`, `Para ${ppl} persona${ppl > 1 ? 's' : ''} · ${mins} min · Costo aprox.: ${money(c.total)}`, '', '*Ingredientes:*', ...c.items.map(it => `• ${it.ing.n}: ${fmtQty(it.q, it.ing.u)}${it.note ? ` (${it.note})` : ''}`), '• Despensa básica: agua, sal, aceite y pimienta', '', '*Preparación:*', ...r.steps.map((t, i) => `${i + 1}. ${t}`), '', `Ver la receta: ${location.origin}${location.pathname}#/receta/${r.id}`].join('\n');
  const prep = r.steps.some(t => /noche anterior/i.test(t)) ? ' + remojo de una noche' : r.steps.some(t => /macer/i.test(t)) ? ' + macerado previo' : '';
  const buy = c.items.filter(it => !hasIng(it.id)).map(buyItem), buyTotal = r2(buy.reduce((a, b) => a + b.pay, 0));
  const buyTxt = [`*Lista de compras · ${r.t}* (${ppl} persona${ppl > 1 ? 's' : ''})`, ...buy.map(it => `• ${it.ing.n}: ${it.buyLbl} — ${money(it.pay)}`), `Total aprox.: ${money(buyTotal)}`, '', 'Hecho con ComeSano'].join('\n');
  const doneSteps = (SS.get('cs_steps', {}) || {})[r.id] || [];
  const kcalPct = Math.round(r.nut.kcal / 2000 * 100);
  const nutr = [['Calorías', `${r.nut.kcal} kcal`], ['Proteínas', `${r.nut.prot.toFixed(1)} g`], ['Grasas', `${r.nut.gras.toFixed(1)} g`], ['Carbohidratos', `${r.nut.carb.toFixed(1)} g`]];
  const open = SS.get('cs_open', {}) || {};
  const fold = (key, title, extra, body) => `<details class="card fold" data-fold="${key}" ${open[key] ? 'open' : ''}><summary><span class="h2">${title}</span><span class="fold-extra cap b-semi cv">${extra}</span>${ic('chevR', S2, 18)}</summary><div class="fold-body">${body}</div></details>`;
  return {
    nav: 'buscar',
    html: `${topbar('Ficha de receta')}
      ${offlineBanner()}
      <div class="hero" style="background:${r.art.bg}">${foodArt(r)}${photo(r)}${PHOTOS[r.id] ? '' : '<span class="art-tag cap">Ilustración</span>'}</div>
      <div class="sec"><div class="row" style="gap:8px;flex-wrap:wrap"><span class="dif ${difCls}">${dif}</span>${hasSel && m.have.length ? badge('match', m.have.length === S.sel.length ? `Usa tus ${S.sel.length} ingredientes` : `Usa ${m.have.length} de tus ${S.sel.length} ingredientes`) : ''}</div>
        <h1 class="h1">${esc(r.t)}</h1><p class="body c2">${esc(r.desc)}</p>
        <div class="wrap recipe-facts">${[['clock', `${mins} min${prep}`], ['coins', money(c.total)], ['flame', `${r.nut.kcal} kcal/plato`]].map(([i, t]) => `<span class="row body b-med" style="gap:6px">${ic(i, S2, 18)}${t}</span>`).join('')}</div>
        ${pplStepper(true)}
        ${ppl > r.por ? `<p class="cap c2">Para ${ppl} personas calcula unos ${mins} min: hay más que picar y cocinar.</p>` : ''}
        ${saved ? btn('fav-on', `<span class="heart-ico filled">${ic('heart', '#fff', 24, true)}</span>Guardado en Favoritos`, `data-act="unfav" data-id="${r.id}" aria-pressed="true"`)
                : btn('fav', `<span class="heart-ico">${ic('heart', '#E11D48', 24)}</span>Guardar en Favoritos`, `data-act="fav" data-id="${r.id}" aria-pressed="false"`)}
        <a class="btn btn-wa" href="https://wa.me/?text=${encodeURIComponent(shareTxt)}" target="_blank" rel="noopener">${ic('share', '#fff', 20)}Compartir por WhatsApp</a>
      </div>
      <section class="sec" aria-labelledby="s1"><div class="card">
        <div class="row between"><h2 class="h2" id="s1">Ingredientes para ${ppl} persona${ppl > 1 ? 's' : ''}</h2>${hasSel ? `<span class="cap b-semi cv">Tienes ${m.have.length} de ${r.items.length}</span>` : ''}</div>
        ${c.items.map(it => { const has = hasIng(it.id), sub = has ? null : subOf(it.id); return `<div class="ing">${hasSel ? ic(has ? 'check' : 'alert', has ? G : TT) : ic('leaf', S2)}<div style="flex:1"><div class="body b-semi">${it.ing.n}</div><div class="cap c2">${fmtQty(it.q, it.ing.u)}${it.note ? ` · ${it.note}` : houseMeasure(it.id, it.q) ? ` · <b class="house">${houseMeasure(it.id, it.q)}</b>` : ''}</div>${sub ? `<div class="cap sub-line ${sub.mine ? 'mine' : ''}">${ic(sub.mine ? 'check' : 'info', sub.mine ? G : S2, 15)}${sub.mine ? `Puedes usar tu ${esc(sub.mine)} en su lugar` : `Se puede reemplazar por ${esc(sub.txt)}`}</div>` : ''}</div>${hasSel ? (has ? badge('tiene', 'Lo tienes') : badge('falta', 'Te falta')) : ''}</div>`; }).join('')}
        <p class="cap c2">${ic('pkg', S2, 16)} Ya cuentas con agua, sal, aceite y pimienta.</p></div></section>
      <section class="sec" aria-labelledby="s2"><div class="card"><div class="row between" style="align-items:center"><h2 class="h2" id="s2">Preparación paso a paso</h2></div>
        <div class="prep-tools">${btn('pri', `${ic('flame', W, 20)}Modo cocina`, `data-act="go" data-to="cocinar/${r.id}"`)}<a class="btn btn-sec" href="https://www.youtube.com/results?search_query=${encodeURIComponent('receta ' + r.t + ' peruana')}" target="_blank" rel="noopener">${ic('play', G, 20)}Ver en YouTube</a></div>
        <p class="cap c2">El <b>modo cocina</b> muestra un paso a la vez con letra grande y temporizador. Aquí también puedes tocar cada paso al terminarlo.</p>
        <ol class="steps">${r.steps.map((t, i) => { const d = doneSteps.includes(i); return `<li><button type="button" class="step-item ${d ? 'done' : ''}" data-act="stepdone" data-id="${r.id}" data-i="${i}" aria-pressed="${d}"><span class="step-n" aria-hidden="true">${d ? ic('check', W, 18, false, 3) : i + 1}</span><span class="step-txt"><span class="body">${esc(t)}</span>${hintHtml(t)}</span><span class="sr-only">${d ? ' (hecho)' : ''}</span></button></li>`; }).join('')}</ol>
        ${btn('txt', inMenu(r.id) ? `${ic('check', G, 18)}Está en mi menú de la semana` : `${ic('clip', G, 18)}Agregar a mi menú de la semana`, `data-act="menuadd" data-id="${r.id}" aria-pressed="${inMenu(r.id)}"`)}</div></section>
      <section class="sec">${fold('buy', `${ic('cart', G, 20)} Compras y costo`, `${money(c.per)} por plato`, `
        <div class="row" style="gap:12px">${(ppl > 1 ? [[`Costo de la receta (${ppl} platos)`, money(c.total)], ['Por plato', money(c.per)]] : [['Costo de 1 plato', money(c.per)]]).map(([l, v]) => `<div class="cost-tile"><div class="cap b-semi cv">${l}</div><div class="cost">${v}</div></div>`).join('')}</div>
        ${buy.length ? `<h3 class="body b-semi">${hasSel ? 'Lo que te falta comprar' : 'Lo que tienes que comprar'}</h3>
        <p class="cap c2">En el mercado se vende por unidad, atado o cuarto de kilo, por eso pagas un poco más de lo que usa la receta y te sobra para otra comida.</p>
        ${bProg('r:' + r.id, buy.map(it => it.id))}
        <ul class="buy-list checkable">${buy.map(it => `<li ${bLi('r:' + r.id, it.id)}>${bBox('r:' + r.id, it)}<span class="body">${it.ing.n} <span class="cap c2 d-block">Compra ${it.buyLbl}${subOf(it.id)?.mine ? ` · o usa tu ${esc(subOf(it.id).mine)}` : ''}</span></span><span class="body b-semi">${money(it.pay)}</span></li>`).join('')}
          <li class="buy-total"><span class="body b-semi">Pagarías en el mercado</span><span class="body b-bold">${money(buyTotal)}</span></li></ul>
        <div class="buy-actions"><button type="button" class="btn btn-sec" data-act="copylist" data-txt="${esc(buyTxt)}">${ic('copy', G, 20)}Copiar lista</button>
          <a class="btn btn-wa" href="https://wa.me/?text=${encodeURIComponent(buyTxt)}" target="_blank" rel="noopener">${ic('share', '#fff', 20)}Enviar por WhatsApp</a></div>` : `<p class="body">${ic('check', G, 18)} Tienes todos los ingredientes: no necesitas comprar nada.</p>`}
        <p class="cap c2">Precios de mercados de Arequipa (${CFG.PRECIOS_FECHA}). <button type="button" class="link" data-act="go" data-to="precios">¿En tu mercado cuesta distinto?</button></p>`)}</section>
      <section class="sec">${fold('nut', `${ic('award', G, 20)} Nutrición`, `${r.nut.kcal} kcal por plato`, `
        <p class="body">Estos valores son para <b>1 plato</b> (1 porción = lo que come 1 persona). Este plato da el <b>${kcalPct} %</b> de la energía que un adulto necesita en un día.</p>
        <div class="kcal-bar" role="img" aria-label="${kcalPct} por ciento de 2000 kilocalorías"><span style="width:${Math.min(100, kcalPct)}%"></span></div>
        <div class="nut-grid">${nutr.map(([l, v]) => `<div class="tile"><div class="cap b-semi c2">${l}</div><div class="v">${v}</div><div class="cap c2">${NUT_HELP[l]}</div></div>`).join('')}
          <div class="tile hl"><div class="row cap b-semi cv" style="gap:6px">${ic('award', GD, 16)}Hierro</div><div class="v">${r.nut.fe.toFixed(1)} mg</div><div class="cap c2">${NUT_HELP.Hierro}</div></div></div>
        <p class="cap c2">g = gramos (1000 g = 1 kg). Fuente: Tablas Peruanas de Composición de Alimentos (CENAN/INS); valores referenciales que debe revisar un nutricionista. <button type="button" class="link" data-act="glosario">Más definiciones</button></p>`)}</section>
      ${rateCard(r)}`,
    after() { $$('details.fold').forEach(d => d.addEventListener('toggle', () => { const o = SS.get('cs_open', {}) || {}; o[d.dataset.fold] = d.open; SS.set('cs_open', o); })); },
  };
};

screens.acceso = (arg, q) => {
  REC.step = 1;
  const modo = q.get('modo') === 'login' ? 'login' : 'registro', reg = modo === 'registro';
  const r = S.pendingFav ? R_BY_ID[S.pendingFav] : null, pm = SS.get('cs_pending_menu', null), rm = pm && R_BY_ID[pm.id], pr = SS.get('cs_pending_rate', null), rr = pr && R_BY_ID[pr.id];
  return {
    html: `<div class="close-row"><button type="button" class="iconbtn" aria-label="Cerrar" data-act="back">${ic('x', K)}</button></div>
      <div class="sec" style="gap:8px"><span class="logo-mark">${ic('bowl', W, 24)}</span>
        <h1 class="h1">${rr ? 'Califica tus recetas' : rm ? 'Arma tu menú de la semana' : reg ? (r ? 'Guarda tus recetas favoritas' : 'Crea tu cuenta') : '¡Hola de nuevo!'}</h1>
        <p class="body c2">${rr ? `${reg ? 'Crea tu cuenta gratis' : 'Inicia sesión'} para guardar tu calificación de «${esc(rr.t)}».` : rm ? `${reg ? 'Crea tu cuenta gratis' : 'Inicia sesión'} para agregar «${esc(rm.t)}» a tu menú y obtener una sola lista de compras.` : r ? `${reg ? 'Crea tu cuenta gratis para guardar' : 'Inicia sesión para guardar'} «${esc(r.t)}» y verla incluso sin internet.` : (reg ? 'Es gratis. Guarda recetas y míralas incluso sin internet.' : 'Inicia sesión para ver tus recetas guardadas.')}</p></div>
      <div class="sec"><div class="tabs" role="tablist">
        <button type="button" role="tab" aria-selected="${reg}" class="${reg ? 'on' : ''}" data-act="mode" data-mode="registro">Crear Cuenta</button>
        <button type="button" role="tab" aria-selected="${!reg}" class="${!reg ? 'on' : ''}" data-act="mode" data-mode="login">Iniciar Sesión</button></div></div>
      <form class="sec" id="authForm" novalidate style="gap:16px" aria-describedby="form-err">
        <div class="field"><label for="em">Correo electrónico</label><div class="field-box">${ic('mail', S2, 22)}<input id="em" type="email" autocomplete="email" inputmode="email" placeholder="tucorreo@ejemplo.pe" required></div><p class="err" id="em-err" role="alert"></p></div>
        <div class="field"><label for="pw">Contraseña</label><div class="field-box">${ic('lock', S2, 22)}<input id="pw" type="password" autocomplete="${reg ? 'new-password' : 'current-password'}" placeholder="${reg ? 'Mínimo 8 caracteres' : 'Tu contraseña'}" required minlength="8">
          <button type="button" class="eye" data-act="pwshow" aria-label="Mostrar contraseña">${ic('eye', S2, 22)}</button></div>
          ${reg ? '<p class="cap c2">Mínimo 8 caracteres, con al menos un número.</p>' : '<button type="button" class="link" data-act="go" data-to="recuperar">¿Olvidaste tu contraseña?</button>'}<p class="err" id="pw-err" role="alert"></p></div>
        ${reg ? `<div class="consent" id="consentBox"><label class="check-wrap"><input type="checkbox" id="cs"><span class="check-ui">${ic('check', W, 18, false, 3)}</span></label>
          <p class="body"><label for="cs">Acepto la Política de Privacidad (Ley N.º 29733). Tus datos no se venden ni se usan para spam; puedes eliminar tu cuenta en cualquier momento.</label> <button type="button" class="link" data-act="policy">Leer la política</button></p></div>
          <p class="err" id="cs-err" role="alert"></p>` : ''}
        <p class="err" id="form-err" role="alert"></p>
        ${btn('pri', reg ? (r ? 'Registrarme y guardar receta' : 'Crear mi cuenta') : (r ? 'Iniciar sesión y guardar receta' : 'Iniciar sesión'), 'type="submit"').replace('type="button" ', '')}
        <p class="row cap c2" style="justify-content:center;gap:8px">${ic('lock', S2, 18)}Tus datos protegidos · Ley N.º 29733</p>
      </form>`,
    after() { $('#authForm').addEventListener('submit', e => { e.preventDefault(); submitAuth(reg); }); },
  };
};
async function hash(pw, salt) {
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + ':' + pw));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  } catch { let h = 0; for (const c of salt + pw) h = (Math.imul(h, 31) + c.charCodeAt(0)) | 0; return 'x' + h; }
}
async function submitAuth(reg) {
  // El correo solo se recorta y pasa a minúsculas; norm() elimina @ y puntos para ingredientes.
  const em = String($('#em').value || '').trim().toLowerCase(), pw = $('#pw').value;
  const setErr = (id, msg) => { const e = $('#' + id); if (e) e.textContent = msg; const inp = { 'em-err': '#em', 'pw-err': '#pw' }[id]; if (inp) $(inp).setAttribute('aria-invalid', msg ? 'true' : 'false'); };
  ['em-err', 'pw-err', 'cs-err', 'form-err'].forEach(i => setErr(i, ''));
  let ok = true;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) { setErr('em-err', 'Escribe un correo válido, por ejemplo: maria@ejemplo.pe'); ok = false; }
  if (reg) {
    if (pw.length < 8 || !/\d/.test(pw)) { setErr('pw-err', 'La contraseña debe tener al menos 8 caracteres y un número.'); ok = false; }
    if (!$('#cs').checked) { setErr('cs-err', 'Para crear tu cuenta debes aceptar la Política de Privacidad.'); $('#consentBox').classList.add('shake'); setTimeout(() => $('#consentBox')?.classList.remove('shake'), 400); ok = false; }
  } else if (!pw) { setErr('pw-err', 'Escribe tu contraseña.'); ok = false; }
  if (!ok) { const first = $('[aria-invalid="true"]') || $('.err:not(:empty)'); first?.scrollIntoView({ block: 'center', behavior: 'smooth' }); first?.focus?.(); announce('Revisa los campos señalados antes de continuar.'); return; }
  const all = users();
  if (reg) {
    if (all[em]) { setErr('form-err', 'Ya existe una cuenta con este correo. Toca «Iniciar Sesión».'); $('#form-err')?.scrollIntoView({ block: 'center', behavior: 'smooth' }); announce('Ya existe una cuenta con ese correo.'); return; }
    const salt = Math.random().toString(36).slice(2);
    all[em] = { salt, hash: await hash(pw, salt), created: new Date().toISOString(), consent: { ley29733: true, at: new Date().toISOString() }, optOut: false };
    setUsers(all);
  } else {
    const u = all[em];
    if (!u || u.hash !== await hash(pw, u.salt)) { setErr('form-err', 'El correo o la contraseña no coinciden. Revisa e inténtalo otra vez.'); $('#form-err')?.scrollIntoView({ block: 'center', behavior: 'smooth' }); announce('No se pudo iniciar sesión. Revisa tus datos.'); return; }
  }
  S.session = em; LS.set('cs_session', em);
  const pend = S.pendingFav; S.pendingFav = null; save();
  const pm = SS.get('cs_pending_menu', null); SS.del('cs_pending_menu');
  const pr = SS.get('cs_pending_rate', null); SS.del('cs_pending_rate');
  const pi = SS.get('cs_pending_import', null); SS.del('cs_pending_import');
  if (pi) {
    const cur = menu(); for (const x of parseMenuCode(pi)) if (!cur.some(y => y.id === x.id)) cur.push(x); setMenu(cur);
    replace('menu'); toast('Menú guardado en tu cuenta.');
  } else if (pr && R_BY_ID[pr.id]) {
    const rm = rates(); rm[pr.id] = { s: pr.s, d: new Date().toISOString() }; setRates(rm);
    replace('receta/' + pr.id);
    toast(`Calificaste «${R_BY_ID[pr.id].t}» con ${pr.s} estrella${pr.s > 1 ? 's' : ''}.`, { label: 'Ver en Favoritos', to: 'favoritos' });
  } else if (pm && R_BY_ID[pm.id]) {
    if (!inMenu(pm.id)) setMenu([...menu(), { id: pm.id, ppl: pm.ppl || 1 }]);
    replace('receta/' + pm.id);
    toast(`Agregada a tu menú para ${pm.ppl || 1} persona${(pm.ppl || 1) > 1 ? 's' : ''}.`, { label: 'Ver mi menú', to: 'menu' });
  } else if (pend) {
    if (!isFav(pend)) setFavs([...favs(), pend]);
    replace('receta/' + pend); setTimeout(popHeart, 60);
    toast('Receta guardada. Podrás verla desde este dispositivo.', { label: 'Ver mis favoritos', to: 'favoritos' });
  } else {
    replace('cuenta');
    toast(reg ? `¡Listo! Tu cuenta fue creada. Enviamos un correo de confirmación a ${em} (simulado).` : '¡Bienvenida de vuelta!');
  }
}

screens.favoritos = () => {
  const menuLink = `<div class="sec"><button type="button" class="card menu-link" data-act="go" data-to="menu">${ic('cart', G, 24)}<span style="flex:1;text-align:left"><span class="body b-semi d-block">Mi menú de la semana</span><span class="cap c2">${menu().length ? `${menu().length} receta${menu().length > 1 ? 's' : ''} · una sola lista de compras` : 'Junta recetas y arma una sola lista de compras'}</span></span>${ic('chevR', S2, 18)}</button></div>`;
  if (!S.session) return { nav: 'favoritos', html: `<div class="sec page-title"><div class="row between"><h1 class="h1">Mis favoritos</h1></div></div>${gate('Guarda tus recetas favoritas', 'Crea una cuenta gratis para guardar recetas, armar tu menú de la semana y verlas incluso sin internet.')}` };
  const list = favs().map(id => R_BY_ID[id]).filter(Boolean), off = isOffline();
  return {
    nav: 'favoritos',
    html: `<div class="sec page-title"><div class="row between"><h1 class="h1">Mis favoritos</h1></div><p class="body c2">${list.length} receta${list.length === 1 ? '' : 's'} guardada${list.length === 1 ? '' : 's'} en este dispositivo</p></div>${menuLink}
      <div class="sec">${off ? `<div class="card status off"><div class="row body b-semi" style="align-items:flex-start;gap:10px">${ic('wifiOff', O)}<span style="flex:1">Modo Sin Conexión (Offline) — Mostrando recetas guardadas en tu dispositivo</span></div>${S.offlineSim ? btn('sec', `${ic('wifi', G, 20)}Volver a conectarme`, 'data-act="online"') : '<p class="cap">Se reconectará automáticamente cuando vuelva tu internet.</p>'}</div>`
        : `<div class="card status on"><div class="row body b-semi cv" style="gap:10px"><span class="dot"></span>Guardado en este dispositivo</div>${btn('sec', `${ic('wifiOff', G, 20)}Simular modo sin internet`, 'data-act="offline"')}</div>`}</div>
      ${ratedList().length ? `<div class="sec"><div class="card cooked-card"><h2 class="h2">Recetas que cocinaste</h2><ul class="cooked-list">${ratedList().map(x => `<li><button type="button" class="cooked-row" data-act="go" data-to="receta/${x.r.id}"><span class="body b-semi" style="flex:1;text-align:left">${esc(x.r.t)}</span><span class="stars-txt" aria-label="${x.s} de 5 estrellas">${starsTxt(x.s)}</span></button></li>`).join('')}</ul></div></div>` : ''}
      <div class="sec list">${list.length ? list.map(r => { const c = costOf(r); return `<article class="fcard"><div class="fcard-top"><div class="fthumb" style="background:${r.art.bg};position:relative">${foodArt(r, { noSteam: true })}${photo(r, 200)}</div>
          <div style="flex:1;min-width:0"><h2 class="h2">${esc(r.t)}</h2><p class="body c2">${money(c.total)} · ${r.por} porciones · ${r.nut.kcal} kcal</p></div></div>
          ${badge('off', 'Disponible sin conexión')}
          <div class="row" style="gap:12px">${btn('sec', 'Ver receta', `data-act="go" data-to="receta/${r.id}"`)}<button type="button" class="trash" aria-label="Quitar ${esc(r.t)} de favoritos" data-act="askunfav" data-id="${r.id}">${ic('trash', R, 22)}</button></div></article>`; }).join('')
        : `<div class="empty">${ic('heart', S2, 40)}<p class="body c2 center">Aún no tienes recetas guardadas. Busca una receta y toca «Guardar en Favoritos».</p>${btn('pri', 'Buscar recetas', 'data-act="go" data-to="buscar"')}</div>`}</div>`,
  };
};

screens.cuenta = () => {
  const helpLinks = `<div class="sec"><div class="card"><div class="opt-row"><div style="flex:1"><div class="body b-semi" id="bigLbl">Letra grande</div><div class="cap c2">Agranda el texto y los botones de toda la app en este dispositivo.</div></div>
      <button type="button" class="toggle" role="switch" aria-checked="${bigText()}" aria-labelledby="bigLbl" data-act="bigtext"></button></div>
      <div class="opt-row"><div style="flex:1"><div class="body b-semi" id="darkLbl">Tema oscuro</div><div class="cap c2">Colores oscuros, más cómodos de noche y con poca luz.</div></div>
      <button type="button" class="toggle" role="switch" aria-checked="${darkOn()}" aria-labelledby="darkLbl" data-act="darktheme"></button></div>
      ${btn('txt', `${ic('info', G, 18)}Ver otra vez la ayuda del buscador`, 'data-act="coachagain"')}</div></div>
    <div class="sec"><div class="card account-links"><h2 class="h2">Ayuda y participación</h2>
    ${S.session ? btn('sec', `${ic('clip', G, 20)}Mi menú de la semana${menu().length ? ` (${menu().length})` : ''}${ic('chevR', S2, 18)}`, 'data-act="go" data-to="menu"') : ''}
    ${btn('sec', `${ic('coins', G, 20)}Mis precios${ic('chevR', S2, 18)}`, 'data-act="go" data-to="precios"')}
    ${btn('sec', `${ic('clip', G, 20)}Manual de uso${ic('chevR', S2, 18)}`, 'data-act="go" data-to="manual"')}
    ${btn('sec', `${ic('info', G, 20)}Información de la cuenta y privacidad${ic('chevR', S2, 18)}`, 'data-act="go" data-to="privacidad"')}
    ${btn('sec', `${ic('chart', G, 20)}Encuestas de la prueba${ic('chevR', S2, 18)}`, 'data-act="go" data-to="encuestas"')}
  </div></div>`;
  if (!S.session) return { nav: 'cuenta', html: `<div class="sec page-title"><div class="row between"><h1 class="h1">Mi cuenta</h1></div></div>${gate('Crea tu cuenta', 'Con una cuenta puedes guardar recetas, verlas sin internet y gestionar tus datos personales.')}${helpLinks}` };
  const u = me() || {};
  return {
    nav: 'cuenta',
    html: `<div class="sec page-title"><div class="row between"><h1 class="h1">Mi cuenta</h1></div></div>
      <div class="sec"><div class="card"><div class="row" style="gap:14px"><div class="avatar">${esc(S.session.slice(0, 2).toUpperCase())}</div>
        <div style="min-width:0"><div class="body b-semi ellipsis">${esc(S.session)}</div><div class="cap c2">Cuenta creada el ${u.created ? fmtDate(u.created) : '—'} · ${favs().length} favorito${favs().length === 1 ? '' : 's'}</div></div></div></div></div>
      <div class="sec"><div class="card" style="gap:12px"><h2 class="h2">Datos de acceso</h2>${btn('sec', `${ic('lock', G, 20)}Cambiar correo o contraseña${ic('chevR', S2, 18)}`, 'data-act="go" data-to="seguridad"')}</div></div>
      <div class="sec"><details class="card fold"><summary><span class="h2">${ic('shield', G, 20)} Privacidad y mis datos</span><span class="fold-extra cap c2">Ley 29733</span>${ic('chevR', S2, 18)}</summary><div class="fold-body">
        <div class="opt-row"><div style="flex:1"><div class="body b-semi" id="opLbl">Oposición al uso de datos analíticos</div><div class="cap c2">${u.optOut ? 'Activado: no usamos tu actividad para estadísticas de uso.' : 'Actívalo y no usaremos tu actividad para estadísticas de uso.'}</div></div>
          <button type="button" class="toggle" role="switch" aria-checked="${!!u.optOut}" aria-labelledby="opLbl" data-act="optout"></button></div>
        ${btn('sec', `${ic('download', G, 20)}Descargar mis datos (imagen)`, 'data-act="exportimg"')}${btn('txt', `${ic('download', G, 18)}Descargar en formato técnico (JSON)`, 'data-act="export"')}</div></details></div>
      ${helpLinks}
      <div class="sec"><div class="card danger">${btn('pel', 'Eliminar mi cuenta definitivamente', 'data-act="delete"')}<p class="cap">Se borran tu correo, tus favoritos, tu menú y tus calificaciones.</p></div></div>
      <div class="sec">${btn('txt', `${ic('logout', G, 20)}Cerrar sesión`, 'data-act="logout"')}</div>`,
  };
};

screens.privacidad = () => ({ nav:'cuenta', html:`${topbar('Información y privacidad', 'cuenta')}
  <div class="sec"><div class="card"><h2 class="h2">Tus datos y tu cuenta</h2><p class="body c2">ComeSano guarda la información necesaria para mantener tu sesión y tus recetas favoritas. En esta versión de prueba, los datos se almacenan únicamente en este dispositivo.</p><p class="body c2">Puedes revisar la información de tu cuenta desde Mi cuenta, descargar una copia de tus datos y solicitar la eliminación de tu cuenta.</p><h2 class="h2">Protección de datos personales</h2><p class="body c2">El tratamiento de datos se presenta conforme a la Ley N.º 29733. No compartas información sensible en los campos de las encuestas.</p></div>${btn('sec', 'Volver a Mi cuenta', 'data-act="go" data-to="cuenta"')}</div>` });

screens.eliminada = () => ({
  html: `<div class="sec gate" style="padding-top:120px"><div class="circle" style="width:88px;height:88px;background:var(--verde-suave)">${ic('check', G, 44)}</div>
    <h1 class="h1 center">Tu cuenta fue eliminada</h1><p class="body c2 center">Borramos tu correo, tus recetas favoritas y tus preferencias, como lo indica la Ley N.º 29733. Gracias por ayudar a reducir el desperdicio de alimentos en Arequipa.</p></div>`,
  cta: btn('pri', 'Volver al inicio', 'data-act="go" data-to="buscar"'),
});

/* ---------- Encuesta SUS ---------- */
screens.encuesta = () => {
  const p = SS.get('cs_participant', {});
  return {
    html: `${topbar('Encuesta de usabilidad')}
      <div class="sec" style="gap:8px;padding-top:4px"><h1 class="h1">¿Qué te pareció ComeSano?</h1>
        <p class="body c2">Son 10 afirmaciones. Marca qué tan de acuerdo estás con cada una, del <strong>1 (Totalmente en desacuerdo)</strong> al <strong>5 (Totalmente de acuerdo)</strong>. No hay respuestas buenas ni malas.</p></div>
      <form id="susForm" class="sec" novalidate style="gap:16px">
        <div class="card" style="gap:16px">
          <div class="field"><label for="grp">Grupo evaluado</label><div class="field-box"><input id="grp" type="text" value="${esc(p.grupo ?? CFG.GRUPO ?? '')}" autocomplete="organization" maxlength="80" aria-describedby="grp-err"></div><p class="err" id="grp-err" role="alert"></p></div>
          <div class="field"><label for="part">Tu nombre o código de participante <span class="c2 b-med">(opcional)</span></label><div class="field-box"><input id="part" type="text" value="${esc(p.part ?? '')}" autocomplete="off" placeholder="Ej.: P1 o María"></div></div>
        </div>
        ${SUS_ITEMS.map((t, i) => `<fieldset class="card sus-q" id="q${i + 1}"><legend class="sr-only">Pregunta ${i + 1}</legend>
          <p class="body b-semi"><span class="qnum">${i + 1}</span>${esc(t)}</p>
          <div class="likert">${[1, 2, 3, 4, 5].map(v => `<label><input type="radio" name="p${i + 1}" value="${v}"><span>${v}</span></label>`).join('')}</div>
          <div class="likert-ends cap c2"><span>Totalmente en desacuerdo</span><span>Totalmente de acuerdo</span></div>
          <p class="err" role="alert"></p></fieldset>`).join('')}
        <div class="card"><div class="field"><label for="com">¿Algo que mejorarías? <span class="c2 b-med">(opcional)</span></label><textarea id="com" rows="3" placeholder="Cuéntanos qué te costó o qué te gustó"></textarea></div></div>
        <p class="err" id="sus-err" role="alert"></p>
        <div id="sus-progress" class="cap b-semi c2 center">0 de 10 respondidas</div>
        ${btn('pri', 'Enviar encuesta', 'type="submit"').replace('type="button" ', '')}
      </form>`,
    after() {
      const f = $('#susForm');
      $('#grp').addEventListener('input', () => { if ($('#grp').value.trim()) { $('#grp').removeAttribute('aria-invalid'); $('#grp-err').textContent = ''; } });
      f.addEventListener('change', () => {
        const n = SUS_ITEMS.filter((_, i) => f.querySelector(`input[name="p${i + 1}"]:checked`)).length;
        $('#sus-progress').textContent = `${n} de 10 respondidas`;
        $$('.sus-q').forEach(q => { if (q.querySelector('input:checked')) { q.classList.remove('missing'); q.querySelector('.err').textContent = ''; } });
      });
      f.addEventListener('submit', e => { e.preventDefault(); submitSus(); });
    },
  };
};
function susScore(ans) { return ans.reduce((s, v, i) => s + (i % 2 === 0 ? v - 1 : 5 - v), 0) * 2.5; }
function susLabel(s) { return s >= 85 ? 'Excelente' : s >= 71 ? 'Bueno' : s >= 51 ? 'Aceptable' : 'Deficiente'; }
async function submitSus() {
  const f = $('#susForm'), ans = [];
  let firstMissing = null;
  SUS_ITEMS.forEach((_, i) => {
    const v = f.querySelector(`input[name="p${i + 1}"]:checked`), box = $('#q' + (i + 1));
    if (v) ans.push(+v.value);
    else { box.classList.add('missing'); box.querySelector('.err').textContent = 'Falta responder esta pregunta.'; firstMissing ||= box; }
  });
  if (firstMissing) { $('#sus-err').textContent = `Te faltan ${10 - ans.length} pregunta${10 - ans.length === 1 ? '' : 's'} por responder.`; firstMissing.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
  const grupo = $('#grp').value.trim(), part = $('#part').value.trim();
  if (!grupo) { $('#grp-err').textContent = 'Escribe el nombre o código del grupo evaluado.'; $('#grp').setAttribute('aria-invalid', 'true'); $('#grp').focus(); return; }
  $('#grp').removeAttribute('aria-invalid'); $('#grp-err').textContent = '';
  SS.set('cs_participant', { grupo, part });
  const resp = { fecha: new Date().toISOString(), grupo, participante: part, respuestas: ans, sus: susScore(ans), comentario: $('#com').value.trim(), dispositivo: navigator.userAgent.slice(0, 140), id: Math.random().toString(36).slice(2, 10) };
  const all = LS.get('cs_sus', []); all.push(resp); LS.set('cs_sus', all);
  let sent = false;
  if (CFG.SHEETS_URL) {
    const b = $('#susForm button[type="submit"]'); b.disabled = true; b.textContent = 'Enviando…';
    try { await fetch(CFG.SHEETS_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(resp) }); sent = true; }
    catch { sent = false; }
    if (!sent) { const q = LS.get('cs_sus_queue', []); q.push(resp); LS.set('cs_sus_queue', q); }
  }
  SS.set('cs_last_sent', sent || !CFG.SHEETS_URL ? 'ok' : 'pending');
  replace('gracias');
}
async function flushQueue() {
  if (!CFG.SHEETS_URL || !navigator.onLine) return;
  const q = LS.get('cs_sus_queue', []); if (!q.length) return;
  const rest = [];
  for (const r of q) { try { await fetch(CFG.SHEETS_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(r) }); } catch { rest.push(r); } }
  LS.set('cs_sus_queue', rest);
}

screens.gracias = () => ({
  html: `<div class="sec gate" style="padding-top:100px"><div class="circle" style="width:96px;height:96px;background:var(--verde-suave)">${ic('okCircle', G, 48)}</div>
    <h1 class="h1 center">¡Gracias por tu ayuda!</h1>
    <p class="body c2 center">${SS.get('cs_last_sent') === 'pending' ? 'Guardamos tu respuesta y la enviaremos apenas vuelva la conexión.' : 'Tu respuesta fue registrada. Con tus comentarios haremos ComeSano más fácil de usar para las familias de Arequipa.'}</p></div>`,
  cta: btn('pri', 'Volver al inicio', 'data-act="go" data-to="buscar"'),
});

/* ---------- Encuestas HEART (usuario y nutricionista) ---------- */
const heartKey = k => 'cs_heart_' + k;
function heartStats(list, k) {
  const items = HEART_SURVEYS[k].items, n = list.length;
  const flat = list.flatMap(r => r.respuestas);
  const dims = Object.fromEntries(Object.keys(HEART_DIMS).map(d => {
    const idx = items.map((it, i) => it[0] === d ? i : -1).filter(i => i >= 0);
    const vals = list.flatMap(r => idx.map(i => r.respuestas[i]));
    return [d, vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0];
  }));
  const pct = f => flat.length ? Math.round(flat.filter(f).length / flat.length * 100) : 0;
  return { n, avg: flat.length ? flat.reduce((a, b) => a + b, 0) / flat.length : 0, dims, rojo: pct(v => v <= 2), amarillo: pct(v => v === 3), verde: pct(v => v >= 4),
    perItem: items.map((_, i) => n ? list.reduce((a, r) => a + r.respuestas[i], 0) / n : 0) };
}
/* Consentimiento y datos del encuestador (igual que el Google Form) */
const CONSENT = {
  intro: 'Somos un equipo de estudiantes del curso Análisis y Diseño de Software de la Universidad Continental. Te invitamos a probar ComeSano, una aplicación de recetas, y a responder una encuesta corta (unos 10 minutos).',
  puntos: ['Participar es voluntario. Puedes dejar la prueba en cualquier momento.', 'La encuesta es anónima. No pedimos tu nombre, DNI ni teléfono.', 'Tus respuestas y cualquier foto solo se usarán en la presentación del curso. No se publicarán en redes y se borrarán al terminar el ciclo.'],
  foto: ['Sí, pero sin que se vea mi rostro (solo manos o pantalla)', 'Sí, aunque se vea mi rostro', 'No, prefiero que no me tomen fotos'],
  encuestadores: ['Poul', 'Nicol', 'Kandy'], max: 15,
};
const radioGroup = (name, ops, legend) => `<fieldset class="consent-q" id="fs-${name}"><legend class="body b-semi">${legend}</legend>${ops.map((o, i) => `<label class="check-line"><input type="radio" name="${name}" value="${i}"><span class="body">${esc(o)}</span></label>`).join('')}<p class="err" role="alert"></p></fieldset>`;
function consentCard() {
  return `<div class="card consent-card" style="gap:12px"><h2 class="h2">Consentimiento</h2><p class="body">${esc(CONSENT.intro)}</p>
    <ul class="consent-list">${CONSENT.puntos.map(t => `<li class="body">${esc(t)}</li>`).join('')}</ul>
    ${radioGroup('acepta', ['Sí, acepto participar', 'No acepto'], '¿Aceptas participar en esta encuesta?')}
    <div class="consent-no" hidden><p class="body b-semi">Gracias por tu tiempo. No se guardará ninguna respuesta.</p>${btn('sec', 'Volver al inicio', 'data-act="go" data-to="buscar"')}</div>
    <div class="consent-foto">${radioGroup('foto', CONSENT.foto, '¿Nos autorizas a tomar una foto mientras usas la aplicación?')}</div></div>`;
}
function encuestadorCard() {
  const prev = LS.get('cs_encuestador', null), nx = prev ? Math.min(CONSENT.max, prev.n + 1) : '';
  return `<div class="card" style="gap:12px"><h2 class="h2">Solo para el encuestador</h2><p class="cap c2">Devuelve el celular a la persona que te aplicó la encuesta.</p>
    <div class="field"><label for="enc">Encuestador</label><select id="enc" class="sort-sel"><option value="">Elige tu nombre</option>${CONSENT.encuestadores.map(n => `<option ${prev?.enc === n ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
    <div class="field"><label for="encn">N.º de participante de este encuestador</label><select id="encn" class="sort-sel"><option value="">Elige el número</option>${Array.from({ length: CONSENT.max }, (_, i) => `<option ${nx === i + 1 ? 'selected' : ''}>${i + 1}</option>`).join('')}</select>
      <p class="cap c2">La foto se guarda con este código, por ejemplo Kandy_07.jpg.</p></div><p class="err" id="enc-err" role="alert"></p></div>`;
}
function heartScreen(k) {
  const sv = HEART_SURVEYS[k], p = SS.get('cs_participant', {});
  let q = 0, last = '';
  const blocks = sv.items.map(([d, t]) => {
    q++;
    const head = d !== last ? `<h2 class="h2 dim-head"><span class="dim-letter">${d}</span>${HEART_DIMS[d]}</h2>` : '';
    last = d;
    return `${head}<fieldset class="card sus-q" id="q${q}"><legend class="sr-only">Pregunta ${q}</legend>
      <p class="body b-semi"><span class="qnum">${q}</span>${esc(t)}</p>
      <div class="likert">${[1, 2, 3, 4, 5].map(v => `<label title="${HEART_SCALE[v - 1]}"><input type="radio" name="p${q}" value="${v}" aria-label="${v}: ${HEART_SCALE[v - 1]}"><span>${v}</span></label>`).join('')}</div>
      <div class="likert-ends cap c2"><span>Muy en desacuerdo</span><span>Neutral</span><span>Totalmente de acuerdo</span></div>
      <p class="err" role="alert"></p></fieldset>`;
  }).join('');
  return {
    html: `${topbar(sv.title)}
      <div class="sec" style="gap:8px;padding-top:4px"><span class="badge bd-valid">${esc(sv.who)}</span><h1 class="h1">${sv.title}</h1>
        <p class="body c2">${esc(sv.intro)} Son 15 afirmaciones agrupadas en 5 aspectos. Marca del <strong>1 (Muy en desacuerdo)</strong> al <strong>5 (Totalmente de acuerdo)</strong>; el 3 es neutral.</p></div>
      <form id="susForm" class="sec" novalidate style="gap:16px" data-kind="${k}">
        ${k === 'usuario' ? consentCard() : ''}
        <div class="card" style="gap:16px">
          <div class="field"><label for="grp">Grupo evaluado</label><div class="field-box"><input id="grp" type="text" value="${esc(p.grupo ?? CFG.GRUPO ?? '')}" autocomplete="organization" maxlength="80" aria-describedby="grp-err"></div><p class="err" id="grp-err" role="alert"></p></div>
          <div class="field" ${k === 'usuario' ? 'hidden' : ''}><label for="part">${k === 'nutricionista' ? 'Nombre o código del especialista' : 'Tu nombre o código de participante'} <span class="c2 b-med">(opcional)</span></label><div class="field-box"><input id="part" type="text" value="${esc(p.part ?? '')}" autocomplete="off" placeholder="${k === 'nutricionista' ? 'Ej.: N1' : 'Ej.: U1 o María'}"></div></div>
        </div>
        ${blocks}
        <div class="card"><div class="field"><label for="com">${k === 'nutricionista' ? '¿Qué cambiaría en las recetas o en la información nutricional?' : '¿Algo que mejorarías?'} <span class="c2 b-med">(opcional)</span></label><textarea id="com" rows="3" placeholder="Tus comentarios nos ayudan, sobre todo si marcaste 1, 2 o 3"></textarea></div></div>
        ${k === 'usuario' ? encuestadorCard() : ''}
        <p class="err" id="sus-err" role="alert"></p>
        <div id="sus-progress" class="cap b-semi c2 center">0 de 15 respondidas</div>
        ${btn('pri', 'Enviar encuesta', 'type="submit"').replace('type="button" ', '')}
      </form>`,
    after() {
      const f = $('#susForm');
      $('#grp').addEventListener('input', () => { if ($('#grp').value.trim()) { $('#grp').removeAttribute('aria-invalid'); $('#grp-err').textContent = ''; } });
      f.addEventListener('change', e => {
        if (e.target.name === 'acepta') { const no = e.target.value === '1'; f.classList.toggle('no-consent', no); $('.consent-no').hidden = !no; }
        if (e.target.name === 'acepta' || e.target.name === 'foto') e.target.closest('fieldset').querySelector('.err').textContent = '';
        $('#sus-progress').textContent = `${$$('.sus-q input:checked', f).length} de 15 respondidas`;
        $$('.sus-q').forEach(x => { if (x.querySelector('input:checked')) { x.classList.remove('missing'); x.querySelector('.err').textContent = ''; } });
      });
      f.addEventListener('submit', e => { e.preventDefault(); submitHeart(k); });
    },
  };
}
async function submitHeart(k) {
  const f = $('#susForm'), ans = [], N = HEART_SURVEYS[k].items.length;
  let firstMissing = null, extra = '';
  if (k === 'usuario') {
    const ac = f.querySelector('input[name="acepta"]:checked'), fo = f.querySelector('input[name="foto"]:checked');
    if (!ac || ac.value !== '0') { $('#fs-acepta .err').textContent = 'Para responder, marca si aceptas participar.'; $('#fs-acepta').scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
    if (!fo) { $('#fs-foto .err').textContent = 'Marca si autorizas una foto.'; $('#fs-foto').scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
    extra = ['sin rostro', 'con rostro', 'no'][+fo.value];
  }
  for (let i = 1; i <= N; i++) {
    const v = f.querySelector(`input[name="p${i}"]:checked`), box = $('#q' + i);
    if (v) ans.push(+v.value); else { box.classList.add('missing'); box.querySelector('.err').textContent = 'Falta responder esta pregunta.'; firstMissing ||= box; }
  }
  if (firstMissing) { const m = N - ans.length; $('#sus-err').textContent = `Te falta${m === 1 ? '' : 'n'} ${m} pregunta${m === 1 ? '' : 's'} por responder.`; firstMissing.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
  const grupo = $('#grp').value.trim();
  let part = $('#part').value.trim();
  if (!grupo) { $('#grp-err').textContent = 'Escribe el nombre o código del grupo evaluado.'; $('#grp').setAttribute('aria-invalid', 'true'); $('#grp').focus(); return; }
  $('#grp').removeAttribute('aria-invalid'); $('#grp-err').textContent = '';
  if (k === 'usuario') {
    const enc = $('#enc').value, n = +$('#encn').value;
    if (!enc || !n) { $('#enc-err').textContent = 'Elige el encuestador y el número de participante.'; (enc ? $('#encn') : $('#enc')).focus(); return; }
    LS.set('cs_encuestador', { enc, n }); part = `${enc} ${String(n).padStart(2, '0')} · foto: ${extra}`;
  }
  SS.set('cs_participant', { grupo, part: k === 'usuario' ? '' : part });
  const st = heartStats([{ respuestas: ans }], k);
  const resp = { tipo: k, fecha: new Date().toISOString(), grupo, participante: part, respuestas: ans, promedio: +st.avg.toFixed(2),
    dimensiones: Object.fromEntries(Object.entries(st.dims).map(([d, v]) => [d, +v.toFixed(2)])), comentario: $('#com').value.trim(), dispositivo: navigator.userAgent.slice(0, 140), id: Math.random().toString(36).slice(2, 10) };
  const all = LS.get(heartKey(k), []); all.push(resp); LS.set(heartKey(k), all);
  let sent = false;
  if (CFG.SHEETS_URL) {
    const b = $('#susForm button[type="submit"]'); b.disabled = true; b.textContent = 'Enviando…';
    try { await fetch(CFG.SHEETS_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(resp) }); sent = true; } catch { sent = false; }
    if (!sent) { const qq = LS.get('cs_sus_queue', []); qq.push(resp); LS.set('cs_sus_queue', qq); }
  }
  SS.set('cs_last_sent', sent || !CFG.SHEETS_URL ? 'ok' : 'pending');
  replace('gracias');
}
screens['encuesta-usuario'] = () => heartScreen('usuario');
screens['encuesta-nutricionista'] = () => heartScreen('nutricionista');
screens.encuestas = () => ({
  html: `${topbar('Encuestas de la prueba', 'buscar')}
    <div class="sec" style="gap:8px;padding-top:4px"><h1 class="h1">Elige tu encuesta</h1><p class="body c2">Responde solo la que corresponde a tu rol. Toma de 3 a 5 minutos.</p></div>
    <div class="sec list">
      ${[['encuesta-usuario', 'user', 'Soy usuario', 'Personas que cocinan en casa · 15 preguntas'], ['encuesta-nutricionista', 'award', 'Soy especialista en nutrición o salud', 'Nutrición o ciencias de la salud · 15 preguntas'], ['encuesta', 'clip', 'Encuesta SUS', 'Usabilidad general · 10 preguntas']]
        .map(([to, i, t, d]) => `<button type="button" class="card survey-pick" data-act="go" data-to="${to}"><div class="row" style="gap:14px"><span class="circle" style="width:48px;height:48px;background:var(--verde-suave)">${ic(i, G, 24)}</span><div style="flex:1"><div class="h2">${t}</div><div class="cap c2">${d}</div></div>${ic('chevR', S2)}</div></button>`).join('')}
    </div>`,
});
function heartPanel(k) {
  const list = LS.get(heartKey(k), []), st = heartStats(list, k), sv = HEART_SURVEYS[k];
  return `<div class="sec"><div class="card" style="gap:14px"><div class="row between"><h2 class="h2">${sv.title}</h2><span class="cap b-semi c2">${st.n} respuesta${st.n === 1 ? '' : 's'}</span></div>
    ${st.n ? `<div class="row" style="gap:12px"><div class="cost-tile"><div class="cap b-semi cv">Promedio general</div><div class="cost">${st.avg.toFixed(2)} / 5</div></div></div>
      ${Object.entries(HEART_DIMS).map(([d, l]) => `<div class="dim-bar"><div class="row between cap b-semi"><span>${d} · ${l.split(' · ')[1]}</span><span>${st.dims[d].toFixed(2)}</span></div><div class="bar"><span style="width:${(st.dims[d] / 5) * 100}%"></span></div></div>`).join('')}
      <div class="dist"><span class="d-r" style="flex:${st.rojo || 0.001}">${st.rojo}%</span><span class="d-a" style="flex:${st.amarillo || 0.001}">${st.amarillo}%</span><span class="d-v" style="flex:${st.verde || 0.001}">${st.verde}%</span></div>
      <p class="cap c2">Rojo: respuestas 1–2 (revisar comentarios con urgencia) · Amarillo: 3 (usuarios en riesgo) · Verde: 4–5 (patrones de éxito).</p>
      <div class="table-card"><table class="sus-table"><thead><tr><th>#</th><th>Participante</th>${sv.items.map((_, i) => `<th>P${i + 1}</th>`).join('')}<th>Prom.</th></tr></thead>
        <tbody>${list.map((r, i) => `<tr><td>${i + 1}</td><td>${esc(r.participante || '—')}</td>${r.respuestas.map(v => `<td class="${v <= 2 ? 'v-r' : v === 3 ? 'v-a' : ''}">${v}</td>`).join('')}<td><strong>${r.promedio.toFixed(2)}</strong></td></tr>`).join('')}</tbody></table></div>` : '<p class="body c2">Sin respuestas todavía en este dispositivo.</p>'}
    <div class="stack">${btn('sec', `${ic('file', G, 20)}Exportar CSV`, `data-act="csv" data-kind="${k}"` + (st.n ? '' : ' disabled'))}${btn('pel', 'Borrar estas respuestas', `data-act="clearsus" data-kind="${k}"` + (st.n ? '' : ' disabled'))}</div></div></div>`;
}

/* ---------- Panel del facilitador ---------- */
screens.panel = () => {
  if (!SS.get('cs_panel_ok')) return {
    html: `${topbar('Panel del facilitador', 'buscar')}<form id="pinForm" class="sec" style="gap:16px;padding-top:24px"><p class="body c2">Ingresa la clave del panel para ver las respuestas guardadas en este dispositivo.</p>
      <div class="field"><label for="pin">Clave</label><div class="field-box"><input id="pin" type="password" inputmode="numeric" autocomplete="off"></div><p class="err" id="pin-err" role="alert"></p></div>
      ${btn('pri', 'Entrar', 'type="submit"').replace('type="button" ', '')}</form>`,
    after() { $('#pinForm').addEventListener('submit', e => { e.preventDefault(); if ($('#pin').value === String(CFG.PANEL_PIN)) { SS.set('cs_panel_ok', true); render(); } else $('#pin-err').textContent = 'Clave incorrecta.'; }); },
  };
  const all = LS.get('cs_sus', []), avg = all.length ? all.reduce((a, b) => a + b.sus, 0) / all.length : 0;
  return {
    html: `${topbar('Panel del facilitador', 'buscar')}
      <div class="sec" style="gap:6px"><h2 class="h2">Enlaces para compartir</h2>${['encuesta-usuario', 'encuesta-nutricionista', 'encuesta'].map(r => `<code class="link-code">${esc(location.origin + location.pathname)}#/${r}</code>`).join('')}</div>
      ${heartPanel('usuario')}${heartPanel('nutricionista')}
      <div class="sec" style="gap:12px"><h2 class="h2">Encuesta SUS</h2><div class="row" style="gap:12px">
        <div class="cost-tile"><div class="cap b-semi cv">Respuestas</div><div class="cost">${all.length}</div></div>
        <div class="cost-tile"><div class="cap b-semi cv">SUS promedio</div><div class="cost">${all.length ? avg.toFixed(1) : '—'}</div></div></div>
        ${all.length ? `<p class="body">Interpretación: <strong>${susLabel(avg)}</strong>. El promedio de referencia del SUS es 68.</p>` : ''}
        <p class="cap c2">${CFG.SHEETS_URL ? 'Las respuestas también se envían a tu hoja de Google. Aquí solo ves las de este dispositivo.' : 'Aún no configuraste Google Sheets (js/config.js). Aquí ves solo las respuestas hechas en este dispositivo.'}</p></div>
      <div class="sec"><div class="card table-card"><table class="sus-table"><thead><tr><th>#</th><th>Participante</th>${SUS_ITEMS.map((_, i) => `<th>P${i + 1}</th>`).join('')}<th>SUS</th></tr></thead>
        <tbody>${all.map((r, i) => `<tr><td>${i + 1}</td><td>${esc(r.participante || '—')}<br><span class="c2">${fmtDate(r.fecha)}</span></td>${r.respuestas.map(v => `<td>${v}</td>`).join('')}<td><strong>${r.sus.toFixed(1)}</strong></td></tr>`).join('') || `<tr><td colspan="13" class="c2">Sin respuestas todavía.</td></tr>`}</tbody></table></div></div>
      <div class="sec stack">${btn('sec', `${ic('file', G, 20)}Exportar CSV`, 'data-act="csv"' + (all.length ? '' : ' disabled'))}
        ${btn('pel', 'Borrar respuestas de este dispositivo', 'data-act="clearsus"' + (all.length ? '' : ' disabled'))}
        ${btn('txt', 'Reiniciar la app para el siguiente participante', 'data-act="resetapp"')}</div>`,
  };
};

/* ---------- Recuperar contraseña con código OTP (simulado) ---------- */
const REC = { step: 1, email: '', code: '', exp: 0, tries: 0 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PW_MSG = 'La contraseña debe tener al menos 8 caracteres y un número.';
screens.recuperar = () => {
  const s = REC.step;
  const titles = { 1: 'Recupera tu contraseña', 2: 'Ingresa el código', 3: 'Crea tu nueva contraseña' };
  const subs = { 1: 'Escribe el correo de tu cuenta y te enviaremos un código de 6 dígitos.', 2: `Enviamos un código a ${esc(REC.email)}. Vence en 15 minutos.`, 3: 'Elige una contraseña nueva: mínimo 8 caracteres y un número.' };
  const inp = {
    1: `<label for="rc-em">Correo electrónico</label><div class="field-box">${ic('mail', S2, 22)}<input id="rc-em" type="email" autocomplete="email" inputmode="email" placeholder="tucorreo@ejemplo.pe"></div>`,
    2: `<label for="rc-code">Código de 6 dígitos</label><div class="field-box">${ic('lock', S2, 22)}<input id="rc-code" type="text" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="000000"></div>`,
    3: `<label for="rc-pw">Nueva contraseña</label><div class="field-box">${ic('lock', S2, 22)}<input id="rc-pw" type="password" autocomplete="new-password" placeholder="Mínimo 8 caracteres"></div>`,
  }[s];
  const label = { 1: 'Enviar código', 2: 'Verificar código', 3: 'Guardar contraseña' }[s];
  return {
    html: `${topbar('Recuperar contraseña', 'acceso?modo=login')}
      <div class="sec" style="gap:8px"><span class="logo-mark">${ic('lock', W, 24)}</span><h1 class="h1">${titles[s]}</h1><p class="body c2">${subs[s]}</p><p class="cap c2">Paso ${s} de 3</p></div>
      <form class="sec" id="recForm" novalidate style="gap:16px"><div class="field">${inp}<p class="err" id="rc-err" role="alert"></p></div>
        ${btn('pri', label, 'type="submit"').replace('type="button" ', '')}
        ${s === 2 ? '<button type="button" class="link" id="rc-resend">Reenviar código</button>' : ''}</form>`,
    after() {
      const err = m => { $('#rc-err').textContent = m; };
      const send = () => {
        REC.code = String(Math.floor(100000 + Math.random() * 900000)); REC.exp = Date.now() + 900000; REC.tries = 0;
        dialog({ icon: 'mail', title: 'Correo enviado (simulado)', body: `En el sistema real recibirías este código en tu correo. Para la demostración, tu código es <strong>${REC.code}</strong>.`, ok: 'Entendido', cancel: '' });
      };
      $('#rc-resend')?.addEventListener('click', send);
      $('#recForm').addEventListener('submit', async e => {
        e.preventDefault(); err('');
        if (REC.step === 1) {
          const em = $('#rc-em').value.trim().toLowerCase();
          if (!EMAIL_RE.test(em)) return err('Escribe un correo válido, por ejemplo: maria@ejemplo.pe');
          REC.email = em; REC.step = 2; render(); send();
        } else if (REC.step === 2) {
          const c = $('#rc-code').value.trim();
          if (!/^\d{6}$/.test(c)) return err('Escribe los 6 dígitos del código.');
          if (Date.now() > REC.exp) return err('El código venció. Toca «Reenviar código».');
          if (++REC.tries > 5) return err('Demasiados intentos. Toca «Reenviar código».');
          if (c !== REC.code) return err('El código no coincide. Revisa e inténtalo otra vez.');
          REC.step = 3; render();
        } else {
          const pw = $('#rc-pw').value;
          if (pw.length < 8 || !/\d/.test(pw)) return err(PW_MSG);
          const all = users(), u = all[REC.email];
          if (u) { u.salt = Math.random().toString(36).slice(2); u.hash = await hash(pw, u.salt); setUsers(all); }
          REC.step = 1; REC.code = '';
          replace('acceso?modo=login'); toast('Contraseña actualizada. Ya puedes iniciar sesión.');
        }
      });
    },
  };
};

/* ---------- Cambiar correo y contraseña (RF-18) ---------- */
screens.seguridad = () => {
  if (!S.session) return { redirect: 'acceso?modo=login' };
  const f = (id, lbl, type, ph, ac, icon) => `<div class="field"><label for="${id}">${lbl}</label><div class="field-box">${ic(icon, S2, 22)}<input id="${id}" type="${type}" autocomplete="${ac}" placeholder="${ph}"></div><p class="err" id="${id}-err" role="alert"></p></div>`;
  const sub = t => btn('pri', t, 'type="submit"').replace('type="button" ', '');
  return {
    nav: 'cuenta',
    html: `${topbar('Datos de acceso', 'cuenta')}
      <form class="sec" id="mailForm" novalidate><div class="card" style="gap:16px"><h2 class="h2">Cambiar correo</h2><p class="cap c2">Correo actual: ${esc(S.session)}</p>
        ${f('ne', 'Nuevo correo', 'email', 'nuevo@ejemplo.pe', 'email', 'mail')}${f('ne-pw', 'Contraseña actual', 'password', 'Tu contraseña actual', 'current-password', 'lock')}${sub('Guardar nuevo correo')}</div></form>
      <form class="sec" id="pwForm" novalidate><div class="card" style="gap:16px"><h2 class="h2">Cambiar contraseña</h2>
        ${f('cp1', 'Contraseña actual', 'password', 'Tu contraseña actual', 'current-password', 'lock')}${f('cp2', 'Nueva contraseña', 'password', 'Mínimo 8 caracteres', 'new-password', 'lock')}${sub('Guardar nueva contraseña')}</div></form>`,
    after() {
      const set = (id, m) => { $('#' + id + '-err').textContent = m; };
      $('#mailForm').addEventListener('submit', async e => {
        e.preventDefault(); set('ne', ''); set('ne-pw', '');
        const em = $('#ne').value.trim().toLowerCase(), pw = $('#ne-pw').value, all = users(), u = all[S.session];
        if (!EMAIL_RE.test(em)) return set('ne', 'Escribe un correo válido, por ejemplo: maria@ejemplo.pe');
        if (em === S.session) return set('ne', 'Ese ya es tu correo actual.');
        if (all[em]) return set('ne', 'Ya existe una cuenta con ese correo.');
        if (!pw || !u || u.hash !== await hash(pw, u.salt)) return set('ne-pw', 'La contraseña actual es incorrecta.');
        const old = S.session, fv = LS.get('cs_favs_' + old, []);
        all[em] = u; delete all[old]; setUsers(all);
        LS.set('cs_favs_' + em, fv); LS.del('cs_favs_' + old);
        LS.set('cs_menu_' + em, LS.get('cs_menu_' + old, [])); LS.del('cs_menu_' + old);
        LS.set('cs_rates_' + em, LS.get('cs_rates_' + old, {})); LS.del('cs_rates_' + old);
        S.session = em; LS.set('cs_session', em);
        replace('cuenta'); toast(`Correo actualizado. Enviamos un aviso a ${em} (simulado).`);
      });
      $('#pwForm').addEventListener('submit', async e => {
        e.preventDefault(); set('cp1', ''); set('cp2', '');
        const cur = $('#cp1').value, nw = $('#cp2').value, all = users(), u = all[S.session];
        if (!cur || !u || u.hash !== await hash(cur, u.salt)) return set('cp1', 'La contraseña actual es incorrecta.');
        if (nw.length < 8 || !/\d/.test(nw)) return set('cp2', PW_MSG);
        if (nw === cur) return set('cp2', 'La nueva contraseña debe ser distinta de la actual.');
        u.salt = Math.random().toString(36).slice(2); u.hash = await hash(nw, u.salt); setUsers(all);
        replace('cuenta'); toast('Contraseña actualizada. Se cerraría tu sesión en otros dispositivos (simulado).');
      });
    },
  };
};

/* ---------- Router ---------- */
const view = () => $('#view');
function parse() {
  const h = location.hash.replace(/^#\/?/, ''), [path, qs] = h.split('?'), [name, arg] = path.split('/');
  return { name, arg: arg ? decodeURIComponent(arg) : undefined, q: new URLSearchParams(qs || '') };
}
let lastKey = '';
function go(to) { location.hash = '#/' + to; }
function replace(to) { history.replaceState(null, '', '#/' + to); render(); }
function render() {
  const { name, arg, q } = parse();
  const key = name || (SS.get('cs_welcomed') ? 'buscar' : 'bienvenida');
  if (!name && key === 'buscar') { history.replaceState(null, '', '#/buscar'); }
  const fn = screens[key] || screens.buscar;
  const out = fn(arg, q);
  if (out.redirect) { replace(out.redirect); return; }
  const v = view(), isNew = location.hash !== lastKey;
  if (isNew) { $('#modal').innerHTML = ''; $('#toast').innerHTML = ''; clearTimeout(toastTimer); }
  v.innerHTML = out.html;
  $('#dock-cta').innerHTML = (typeof COOK !== 'undefined' && COOK.end && key !== 'cocinar' ? `<button type="button" class="timer-pill" data-act="go" data-to="cocinar/${COOK.recipe}">${ic('clock', W, 18)}<span>Temporizador: <b id="pillTime">${fmtClock(COOK.end - Date.now())}</b> · ${esc(COOK.label)}</span><span class="cap">Volver</span></button>` : '') + (out.cta ? `<div class="ctabar">${out.cta}</div>` : '');
  $('#dock-nav').innerHTML = out.nav ? bottomNav(out.nav) : '';
  if (isNew) { window.scrollTo(0, 0); v.classList.remove('enter'); void v.offsetWidth; v.classList.add('enter'); }
  lastKey = location.hash;
  out.after && out.after();
  fitDock();
  const h1 = v.querySelector('h1'); if (h1 && isNew) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
  document.title = (h1 ? h1.textContent + ' · ' : '') + 'ComeSano';
}
function fitDock() { const d = $('#dock'); view().style.paddingBottom = (d.offsetHeight + 24) + 'px'; }
window.addEventListener('hashchange', render);
window.addEventListener('resize', fitDock);
window.addEventListener('online', () => { flushQueue(); render(); });
window.addEventListener('offline', render);

/* ---------- Toasts, diálogos y avisos ---------- */
let toastTimer;
function toast(msg, action) {
  const t = $('#toast');
  t.innerHTML = `<div class="toast" role="status">${ic('okCircle', '#A9DDB9')}<div style="flex:1"><div class="body">${esc(msg)}</div>${action ? `<button type="button" class="lnk body" data-act="${action.act || 'go'}" ${action.to ? `data-to="${action.to}"` : ''}>${esc(action.label)}${action.to ? ' →' : ''}</button>` : ''}</div><button type="button" class="iconbtn sm" aria-label="Cerrar aviso" data-act="closetoast">${ic('x', W, 18)}</button></div>`;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.innerHTML = ''; fitDock(); }, 6000);
  fitDock();
}
function announce(msg) { const a = $('#sr-live'); a.textContent = ''; setTimeout(() => { a.textContent = msg; }, 50); }
function dialog({ icon, danger, title, body, ok, cancel = 'Cancelar' }) {
  return new Promise(res => {
    const m = $('#modal'), prev = document.activeElement;
    m.innerHTML = `<div class="overlay show"><div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dlgT" aria-describedby="dlgB">
      <div class="circle" style="width:56px;height:56px;background:${danger ? 'var(--peligro-suave)' : 'var(--verde-suave)'}">${ic(icon, danger ? R : G, 28)}</div>
      <h2 class="h2 center" id="dlgT">${title}</h2><div class="body c2 center" id="dlgB">${body}</div>
      <div class="stack" style="width:100%">${ok ? btn(danger ? 'pel-fill' : 'pri', ok, 'data-act="dlg-ok"') : ''}${cancel ? btn('sec', cancel, 'data-act="dlg-cancel"') : ''}</div></div></div>`;
    const close = v => { m.innerHTML = ''; document.removeEventListener('keydown', onKey); prev?.focus?.(); res(v); };
    const onKey = e => { if (e.key === 'Escape') close(false); };
    document.addEventListener('keydown', onKey);
    m.onclick = e => { if (e.target.classList.contains('overlay')) { close(false); return; } const a = e.target.closest('[data-act]'); if (!a) return; if (a.dataset.act === 'dlg-ok') close(true); if (a.dataset.act === 'dlg-cancel') close(false); };
    m.querySelector('[data-act="dlg-ok"], .dialog .btn')?.focus();
  });
}
function download(name, text, type) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

/* ---------- Acciones ---------- */
const actions = {
  go: el => go(el.dataset.to),
  back: el => { if (history.length > 1 && lastNav) history.back(); else go(el.dataset.to || 'buscar'); },
  top: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
  toguide: () => { SS.set('cs_guide_step', 0); go('guia'); },
  setstep: el => { SS.set('cs_guide_step', Number(el.dataset.step) || 0); render(); },
  nextstep: () => { SS.set('cs_guide_step', Math.min(ONBOARDING_STEPS.length - 1, (Number(SS.get('cs_guide_step', 0)) || 0) + 1)); render(); window.scrollTo(0, 0); },
  prevstep: () => { SS.set('cs_guide_step', Math.max(0, (Number(SS.get('cs_guide_step', 0)) || 0) - 1)); render(); window.scrollTo(0, 0); },
  start: () => {
    SS.del('cs_guide_step');
    // Guardar el inicio y forzar el render de la pantalla principal.
    // replace() evita depender de hashchange cuando la ruta ya es #/buscar.
    SS.set('cs_welcomed', true);
    replace('buscar');
  },
  add: el => { S.quickFilter = null; addIng(el.dataset.ing); save(); },
  remove: el => { const id = el.dataset.ing, idx = S.sel.indexOf(id); S.sel = S.sel.filter(i => i !== id); S.lastIng = { id, idx }; save(); refreshPicker(); toast(`Quitaste ${INGREDIENTS[id].n}.`, { act: 'undoing', label: 'Deshacer' }); },
  example: () => { S.quickFilter = null; S.sel = ['pollo', 'arroz', 'zanahoria']; save(); refreshPicker(); },
  quickset: el => {
    const chosen = el.dataset.set;
    S.quickFilter = chosen;
    S.sort = chosen === 'tiempo' ? 'time' : chosen === 'economico' ? 'cost' : 'coin';
    save();
    replace('resultados');
  },
  search: async () => {
    if (S.sel.length < 3) {
      const faltan = 3 - S.sel.length;
      await dialog({
        icon: 'info',
        title: 'Agrega más ingredientes',
        body: `Por favor, agrega ${faltan} ingrediente${faltan === 1 ? '' : 's'} más para buscar recetas. Necesitas seleccionar al menos 3 ingredientes.`,
        ok: 'Entendido',
        cancel: ''
      });
      return;
    }
    S.quickFilter = null; save(); go('resultados');
  },
  searchgo: () => {
    const q = $('#q'), v = (q?.value || '').trim();
    if (v) { const a = alreadyIn(v); if (a) { renderDropdown(v); toast(`Ya agregaste ${INGREDIENTS[a].n} a tus ingredientes.`); return; } const sug = suggestions(v).filter(x => !S.sel.includes(x.id)); if (sug.length) { addIng(sug[0].id); return; } renderDropdown(v); q.focus(); return; }
    if (S.sel.length >= 3) { go('resultados'); return; }
    q?.focus(); toast(`Escribe un ingrediente o toca uno de los populares. Te falta${3 - S.sel.length === 1 ? '' : 'n'} ${3 - S.sel.length} para buscar.`);
  },
  addgo: el => { addIngSilent(el.dataset.ing); render(); },
  people: el => { S.ppl = Math.min(12, Math.max(1, S.ppl + Number(el.dataset.d))); const y = window.scrollY; render(); window.scrollTo(0, y); announce(`Cantidades y costos para ${S.ppl} ${S.ppl > 1 ? 'personas' : 'persona'}`); },
  glosario: () => dialog({ icon: 'info', title: '¿Qué significa cada término?', cancel: 'Entendido', body: `<dl class="gloss in-dialog">${GLOSARIO.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>` }),
  stepdone: el => {
    const id = el.dataset.id, i = Number(el.dataset.i), all = SS.get('cs_steps', {}) || {}, cur = new Set(all[id] || []);
    const done = !cur.has(i); done ? cur.add(i) : cur.delete(i); all[id] = [...cur]; SS.set('cs_steps', all);
    el.classList.toggle('done', done); el.setAttribute('aria-pressed', String(done));
    el.querySelector('.step-n').innerHTML = done ? ic('check', W, 18, false, 3) : String(i + 1);
    el.querySelector('.sr-only').textContent = done ? ' (hecho)' : '';
    announce(done ? `Paso ${i + 1} marcado como hecho.` : `Paso ${i + 1} sin marcar.`);
  },
  copylist: async el => {
    const txt = el.dataset.txt.replace(/\*/g, '');
    let ok = false;
    try { await navigator.clipboard.writeText(txt); ok = true; } catch {
      const ta = document.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand('copy'); } catch { ok = false; } ta.remove();
    }
    toast(ok ? 'Lista copiada. Pégala en tus notas o en un mensaje.' : 'No se pudo copiar. Usa «Enviar por WhatsApp».');
  },
  sort: el => { S.sort = el.dataset.sort; save(); render(); announce(`Ordenado por ${SORTS[S.sort].l}`); },
  fav: el => {
    const id = el.dataset.id;
    if (isFav(id)) { toast('Esta receta ya está en tus Favoritos.'); return; }
    if (!S.session) { S.pendingFav = id; SS.del('cs_pending_menu'); SS.del('cs_pending_rate'); save(); go('acceso?modo=registro'); return; }
    setFavs([...favs(), id]); render(); popHeart();
    toast('Receta guardada. Podrás verla desde este dispositivo.', { label: 'Ver mis favoritos', to: 'favoritos' });
  },
  unfav: async el => {
    const r = R_BY_ID[el.dataset.id];
    if (await dialog({ icon: 'trash', danger: true, title: `¿Quitar «${esc(r.t)}» de tus favoritos?`, body: 'Ya no podrás abrirla sin conexión en este dispositivo.', ok: 'Sí, quitar' })) {
      setFavs(favs().filter(i => i !== r.id)); render(); toast('Receta quitada de favoritos.');
    }
  },
  askunfav: async el => {
    const r = R_BY_ID[el.dataset.id], before = favs();
    if (await dialog({ icon: 'trash', danger: true, title: `¿Quitar «${esc(r.t)}» de tus favoritos?`, body: 'Ya no podrás abrirla sin conexión en este dispositivo.', ok: 'Sí, quitar' })) {
      S.lastRemoved = before; setFavs(before.filter(i => i !== r.id)); render();
      toast('Receta quitada de favoritos.', { label: 'Deshacer', act: 'undo' });
    }
  },
  undo: () => { if (S.lastRemoved) { setFavs(S.lastRemoved); S.lastRemoved = null; $('#toast').innerHTML = ''; render(); } },
  offline: () => { S.offlineSim = true; save(); render(); announce('Modo sin conexión activado'); },
  online: () => { S.offlineSim = false; save(); render(); announce('Conectado'); },
  mode: el => replace(`acceso?modo=${el.dataset.mode}`),
  pwshow: el => { const i = $('#pw'), show = i.type === 'password'; i.type = show ? 'text' : 'password'; el.innerHTML = ic(show ? 'eyeOff' : 'eye', S2, 22); el.setAttribute('aria-label', show ? 'Ocultar contraseña' : 'Mostrar contraseña'); },
  policy: () => dialog({ icon: 'shield', title: 'Política de Privacidad', cancel: 'Cerrar',
    body: `<div class="policy">ComeSano trata tus datos según la <strong>Ley N.º 29733</strong> de Protección de Datos Personales del Perú.<br><br><strong>Qué guardamos:</strong> tu correo, tu contraseña cifrada, tus recetas favoritas y tus preferencias de privacidad.<br><strong>Para qué:</strong> solo para que puedas guardar y ver tus recetas. No vendemos tus datos ni enviamos spam.<br><strong>Tus derechos (ARCO):</strong> puedes acceder a tus datos, descargarlos, oponerte al uso analítico y eliminar tu cuenta desde «Mi Cuenta».<br><br><em>En esta versión de prueba, todo se guarda solo en tu dispositivo.</em></div>` }),
  optout: () => { const all = users(), u = all[S.session]; u.optOut = !u.optOut; setUsers(all); render(); toast(u.optOut ? 'Listo: no usaremos tus datos para estadísticas.' : 'Preferencia actualizada.'); },
  exportimg: () => exportImage(),
  export: () => {
    const u = me();
    const data = { app: 'ComeSano v3.13.3', exportado: new Date().toISOString(), correo: S.session, cuenta_creada: u.created, consentimiento_ley_29733: u.consent, oposicion_datos_analiticos: !!u.optOut, calificaciones: ratedList().map(x => ({ id: x.r.id, receta: x.r.t, estrellas: x.s, fecha: x.d })), menu_semana: menu().map(x => ({ id: x.id, receta: R_BY_ID[x.id]?.t, personas: x.ppl })), favoritos: favs().map(id => ({ id, receta: R_BY_ID[id]?.t })) };
    download('comesano_mis_datos.json', JSON.stringify(data, null, 2), 'application/json');
    toast('Descargamos «comesano_mis_datos.json» con tus datos.');
  },
  delete: async () => {
    if (await dialog({ icon: 'alert', danger: true, title: '¿Eliminar tu cuenta definitivamente?', body: 'Se borrarán tu correo, tus recetas favoritas y tus preferencias. Esta acción no se puede deshacer.', ok: 'Sí, eliminar mi cuenta' })) {
      const all = users(); delete all[S.session]; setUsers(all); LS.del('cs_favs_' + S.session); LS.del('cs_menu_' + S.session); LS.del('cs_rates_' + S.session); LS.del('cs_session'); S.session = null; replace('eliminada');
    }
  },
  logout: async () => { if (await dialog({ icon: 'logout', title: '¿Cerrar sesión?', body: 'Tus favoritos y tu menú seguirán guardados en este dispositivo.', ok: 'Cerrar sesión' })) { LS.del('cs_session'); S.session = null; replace('buscar'); toast('Cerraste sesión.'); } },
  closetoast: () => { $('#toast').innerHTML = ''; fitDock(); },
  csv: el => {
    const k = el.dataset.kind, q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    let head, rows, name;
    if (k) {
      const all = LS.get(heartKey(k), []), items = HEART_SURVEYS[k].items;
      head = ['Fecha', 'Grupo evaluado', 'Participante', ...items.map((it, i) => `P${i + 1} (${it[0]})`), ...Object.keys(HEART_DIMS).map(d => 'Prom. ' + d), 'Promedio general', 'Comentario'];
      rows = all.map(r => [r.fecha, r.grupo, r.participante, ...r.respuestas, ...Object.keys(HEART_DIMS).map(d => r.dimensiones[d]), r.promedio, r.comentario].map(q).join(','));
      name = `comesano_encuesta_HEART_${k}.csv`;
    } else {
      const all = LS.get('cs_sus', []);
      head = ['Fecha', 'Grupo evaluado', 'Participante', ...SUS_ITEMS.map((_, i) => 'P' + (i + 1)), 'Puntaje SUS', 'Comentario'];
      rows = all.map(r => [r.fecha, r.grupo, r.participante, ...r.respuestas, r.sus, r.comentario].map(q).join(','));
      name = 'comesano_encuesta_SUS.csv';
    }
    download(name, '\ufeff' + [head.map(q).join(','), ...rows].join('\n'), 'text/csv');
  },
  clearsus: async el => { const k = el.dataset.kind; if (await dialog({ icon: 'trash', danger: true, title: '¿Borrar las respuestas?', body: 'Se borrarán las respuestas de esta encuesta guardadas en este dispositivo. Exporta el CSV antes si las necesitas.', ok: 'Sí, borrar' })) { LS.del(k ? heartKey(k) : 'cs_sus'); render(); } },
  resetapp: async () => {
    if (await dialog({ icon: 'info', title: '¿Reiniciar para el siguiente participante?', body: 'Se cierra la sesión y se limpian los ingredientes elegidos. Las cuentas creadas y las respuestas de la encuesta se conservan.', ok: 'Reiniciar' })) {
      LS.del('cs_session'); S.session = null; S.sel = []; S.quickFilter = null; S.sort = 'coin'; S.offlineSim = false; S.pendingFav = null; save();
      ['cs_welcomed', 'cs_participant', 'cs_panel_ok', 'cs_cook', 'cs_steps', 'cs_menu_all'].forEach(k => SS.del(k)); LS.del('cs_prices'); LS.del('cs_prices_src'); SS.del('cs_open'); LS.del('cs_last'); LS.del('cs_font'); LS.del('cs_theme'); LS.del('cs_coach2'); applyFont(); applyTheme(); SS.del('cs_pending_import'); LS.del('cs_recent'); LS.del('cs_bought'); SS.del('cs_wheel'); SS.del('cs_wheel_mode'); clearInterval(COOK.timer); COOK.end = 0; SS.del('cs_pending_menu'); SS.del('cs_pending_rate'); S.fCost = 0; S.fTime = 0; save(); applyMyPrices(); replace('bienvenida');
    }
  },
};
let lastNav = false;
window.addEventListener('hashchange', () => { lastNav = true; });
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el || el.closest('#modal') || el.disabled) return;
  const fn = actions[el.dataset.act]; if (fn) { e.preventDefault(); fn(el); }
});
document.addEventListener('click', e => { const dd = $('#dd'); if (dd && !e.target.closest('.search-wrap')) dd.hidden = true; });

/* ===================== v3.10.0 · Mis precios, búsqueda de platos, modo cocina y menú de la semana ===================== */

/* ---------- Mis precios: cada persona puede poner lo que cuesta un ingrediente en su mercado ---------- */
const BASE_P = Object.fromEntries(Object.entries(INGREDIENTS).map(([k, v]) => [k, v.p]));
const myPrices = () => { const m = LS.get('cs_prices', {}); return m && typeof m === 'object' ? m : {}; };
function applyMyPrices() { const m = myPrices(); for (const k of Object.keys(BASE_P)) INGREDIENTS[k].p = m[k] > 0 ? m[k] : BASE_P[k]; }
applyMyPrices();

screens.precios = () => {
  const used = Object.keys(USE).filter(id => INGREDIENTS[id]).sort((a, b) => USE[b] - USE[a] || INGREDIENTS[a].n.localeCompare(INGREDIENTS[b].n));
  const m = myPrices(), nMine = Object.keys(m).filter(k => m[k] > 0).length;
  const capOf = id => `Referencia: ${money(BASE_P[id])}/${INGREDIENTS[id].u} · ${PRICE_SRC[id] ? esc(PRICE_SRC[id]) : 'mercados de Arequipa'}${m[id] > 0 ? ` · <b class="cv">usando tu precio${(LS.get('cs_prices_src', {}) || {})[id] ? ' (SISAP)' : ''}</b>` : ''}`;
  return {
    nav: 'cuenta',
    html: `${topbar('Mis precios', 'cuenta')}
      <div class="sec" style="gap:12px"><p class="body c2">Cada mercado y cada puesto cobra distinto. Escribe cuánto cuesta un ingrediente donde tú compras: se guarda solo en este dispositivo y las recetas, los costos y las listas de compras se recalculan con tu precio.</p>
        <div class="field-box search-box">${ic('search', S2, 22)}<input id="pq" type="search" autocomplete="off" placeholder="Busca un ingrediente, por ejemplo pollo" aria-label="Buscar ingrediente"></div>
        <p class="cap c2" id="pinfo">${nMine ? `Tienes ${nMine} precio${nMine > 1 ? 's' : ''} propio${nMine > 1 ? 's' : ''}.` : 'Aún usas los precios de referencia de mercados de Arequipa (' + esc(CFG.PRECIOS_FECHA) + ').'}</p>
        ${nMine ? btn('txt', `${ic('x', G, 18)}Volver a los precios de referencia`, 'data-act="resetprices"') : ''}</div>
      <section class="sec"><div class="card sisap-card" style="gap:10px"><h2 class="h2">${ic('chart', G, 22)} Precios oficiales del MIDAGRI (SISAP)</h2>
        <p class="body c2">Los precios de referencia de <strong>${Object.keys(SISAP_AQP).filter(k => INGREDIENTS[k]).length} productos</strong> ya vienen del SISAP del Ministerio de Desarrollo Agrario: <strong>precio promedio en mercados minoristas de Arequipa, ${esc(SISAP_FECHA)}</strong>. Para actualizarlos con un reporte más reciente, descárgalo en Excel o CSV y súbelo aquí.</p>
        <div class="stack"><a class="btn btn-sec" href="${CFG.SISAP_URL}" target="_blank" rel="noopener">${ic('chart', G, 20)}Abrir SISAP-MIDAGRI</a>
          <label class="btn btn-pri file-btn">${ic('upload', W, 20)}Subir reporte (CSV)<input type="file" id="sisapFile" accept=".csv,text/csv,.txt" hidden></label></div>
        <fieldset class="consent-q"><legend class="cap b-semi">El reporte trae precios…</legend>
          <label class="check-line"><input type="radio" name="ptype" value="min" checked><span class="body">De venta al público (minorista)</span></label>
          <label class="check-line"><input type="radio" name="ptype" value="may"><span class="body">Mayoristas: sumar 35 % para acercarlos al precio del puesto</span></label></fieldset>
        <p class="cap c2">En Excel elige «Guardar como → CSV». Solo se usan las columnas de producto y precio por kilo; los productos que no reconozca se ignoran.</p></div></section>
      <div class="sec"><ul class="price-list" id="plist">${used.map(id => { const ing = INGREDIENTS[id]; return `<li data-name="${esc(norm([ing.n, ...(ing.syn || [])].join(' ')))}">
        <div class="pl-name"><div class="body b-semi">${ing.n}</div><div class="cap c2" id="pc-${id}">${capOf(id)}</div></div>
        <label class="price-in"><span class="sr-only">Tu precio de ${esc(ing.n)} en soles por ${ing.u === 'L' ? 'litro' : 'kilo'}</span><span aria-hidden="true">S/</span><input type="text" inputmode="decimal" maxlength="7" data-pid="${id}" value="${m[id] > 0 ? m[id].toFixed(2) : ''}" placeholder="${BASE_P[id].toFixed(2)}"><span class="cap c2" aria-hidden="true">/${ing.u}</span></label></li>`; }).join('')}</ul>
        <p class="cap c2" id="pnone" hidden>No hay ingredientes con ese nombre en las recetas.</p></div>`,
    after() {
      $('#sisapFile').addEventListener('change', e => importSisap(e.target.files[0]));
      $('#pq').addEventListener('input', e => { const k = norm(e.target.value).trim(); let n = 0; $$('#plist li').forEach(li => { const show = !k || li.dataset.name.includes(k); li.hidden = !show; if (show) n++; }); $('#pnone').hidden = n > 0; });
      $$('#plist input').forEach(inp => inp.addEventListener('change', () => {
        const id = inp.dataset.pid, raw = String(inp.value).trim().replace(',', '.'), all = myPrices(), name = INGREDIENTS[id].n, u = INGREDIENTS[id].u;
        if (!raw) delete all[id];
        else { const v = parseFloat(raw); if (!(v >= 0.1 && v < 1000) || !/^\d+(\.\d{1,2})?$/.test(raw)) { toast(`Escribe un precio válido para ${name}, por ejemplo 3.50.`); inp.value = all[id] > 0 ? all[id].toFixed(2) : ''; return; } all[id] = Math.round(v * 100) / 100; inp.value = all[id].toFixed(2); }
        LS.set('cs_prices', all); applyMyPrices();
        m[id] = all[id]; if (!all[id]) delete m[id];
        $('#pc-' + id).innerHTML = capOf(id);
        const n = Object.keys(all).length; $('#pinfo').textContent = n ? `Tienes ${n} precio${n > 1 ? 's' : ''} propio${n > 1 ? 's' : ''}.` : 'Aún usas los precios de referencia.';
        toast(all[id] ? `Guardado: ${name} a ${money(all[id])} por ${u === 'L' ? 'litro' : 'kilo'}.` : `${name} vuelve al precio de referencia.`);
      }));
    },
  };
};

/* ---------- v3.13 · Importar precios desde un reporte SISAP-MIDAGRI (CSV) ---------- */
function matchIngName(txt) {
  const k = norm(txt).replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ').trim(); if (k.length < 3) return null;
  let best = null, bestLen = 0;
  for (const [id, ing] of Object.entries(INGREDIENTS)) for (const name of [ing.n, ...(ing.syn || [])]) {
    const n = norm(name).trim(); if (n.length < 3) continue;
    const score = n.length + (name === ing.n ? 0.5 : 0) + (k === n ? 0.25 : 0); // a igual largo gana el nombre principal
    if ((k === n || k.startsWith(n + ' ') || (' ' + k + ' ').includes(' ' + n + ' ')) && score > bestLen) { best = id; bestLen = score; }
  }
  return best;
}
function parseSisap(text) {
  const lines = String(text).split(/\r?\n/).filter(l => l.trim()), sep = (lines[0].match(/;/g) || []).length > (lines[0].match(/,/g) || []).length ? ';' : ',';
  const out = {};
  for (const line of lines) {
    const cells = line.split(sep).map(c => c.replace(/^"|"$/g, '').trim()); if (cells.length < 2) continue;
    const texts = cells.filter(c => /[a-záéíóúñ]{3}/i.test(c)); if (!texts.length) continue;
    const name = texts.slice(0, 2).join(' ');
    const id = matchIngName(name) || matchIngName(texts[0]) || matchIngName(texts[0] + ' blanca'); if (!id || out[id]) continue;
    const nums = cells.map(c => parseFloat(c.replace(/^S\/\s*/i, '').replace(',', '.'))).filter(v => v >= 0.1 && v < 500);
    if (nums.length) out[id] = { name, price: nums.length > 2 ? nums[nums.length - 1] : nums[0] };
  }
  return out;
}
function importSisap(file) {
  if (!file) return;
  if (file.size > 2e6) { toast('El archivo es muy grande. Sube el reporte en CSV de menos de 2 MB.'); return; }
  const rd = new FileReader();
  rd.onload = () => {
    const found = parseSisap(rd.result), ids = Object.keys(found);
    if (!ids.length) { toast('No reconocimos productos en el archivo. Revisa que sea el reporte en CSV con nombres y precios.'); return; }
    const may = document.querySelector('input[name="ptype"]:checked')?.value === 'may', all = myPrices(), src = LS.get('cs_prices_src', {}) || {};
    for (const id of ids) { all[id] = Math.round(found[id].price * (may ? 1.35 : 1) * 100) / 100; src[id] = new Date().toISOString().slice(0, 10); }
    LS.set('cs_prices', all); LS.set('cs_prices_src', src); applyMyPrices(); render();
    toast(`Actualizamos ${ids.length} precio${ids.length > 1 ? 's' : ''} con el reporte: ${ids.slice(0, 4).map(id => INGREDIENTS[id].n).join(', ')}${ids.length > 4 ? '…' : ''}.`);
  };
  rd.onerror = () => toast('No se pudo leer el archivo.');
  rd.readAsText(file, 'utf-8');
}
function exportImage() {
  const u = me(), lines = [['ComeSano · Mis datos', 'h'], [`Exportado: ${new Date().toLocaleString('es-PE')}`, 'c'], ['', ''], ['Cuenta', 's'], [`Correo: ${S.session}`, ''], [`Cuenta creada: ${u.created ? new Date(u.created).toLocaleDateString('es-PE') : '-'}`, ''], [`Consentimiento Ley 29733: ${u.consent ? 'aceptado' : 'no'}`, ''], [`Uso de datos para análisis: ${u.optOut ? 'no autorizado' : 'autorizado'}`, ''], ['', ''],
    [`Favoritos (${favs().length})`, 's'], ...favs().map(id => [`• ${R_BY_ID[id]?.t || id}`, '']), ['', ''],
    [`Calificaciones (${ratedList().length})`, 's'], ...ratedList().map(x => [`• ${x.r.t}: ${'★'.repeat(x.s)}${'☆'.repeat(5 - x.s)}`, '']), ['', ''],
    [`Menú de la semana (${menu().length})`, 's'], ...menu().map(x => [`• ${R_BY_ID[x.id]?.t} · ${x.ppl} persona${x.ppl > 1 ? 's' : ''}`, ''])];
  const W2 = 1080, pad = 64, lh = { h: 64, s: 50, c: 40, '': 42 }, H = pad * 2 + lines.reduce((a, [, t]) => a + (lh[t] || 42), 0);
  const cv = document.createElement('canvas'); cv.width = W2; cv.height = H; const g = cv.getContext('2d');
  g.fillStyle = '#F8FAF7'; g.fillRect(0, 0, W2, H); g.fillStyle = '#1B7A43'; g.fillRect(0, 0, W2, 14);
  let y = pad;
  for (const [t, k] of lines) { y += lh[k] || 42; g.font = k === 'h' ? '800 46px sans-serif' : k === 's' ? '700 32px sans-serif' : k === 'c' ? '400 26px sans-serif' : '400 30px sans-serif'; g.fillStyle = k === 'h' || k === 's' ? '#145C32' : k === 'c' ? '#526056' : '#1A211C'; g.fillText(t.length > 60 ? t.slice(0, 59) + '…' : t, pad, y); }
  cv.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'comesano_mis_datos.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); toast('Descargamos «comesano_mis_datos.png» con tus datos.'); }, 'image/png');
}

/* ---------- Búsqueda de platos por nombre (se muestran debajo de los ingredientes) ---------- */
function dishMatches(v) {
  const k = norm(v).trim(); if (k.length < 3) return [];
  const ws = k.split(/\s+/).filter(w => w.length > 1 && !['de', 'la', 'el', 'con', 'los', 'las', 'a', 'y'].includes(w));
  return RECIPES.map(r => { const t = norm(r.t); const score = t.includes(k) ? 2 : ws.length && ws.every(w => t.split(/[\s,]+/).some(tw => tw.startsWith(w))) ? 1 : 0; return { r, score }; })
    .filter(x => x.score).sort((a, b) => b.score - a.score || a.r.t.length - b.r.t.length).slice(0, 3).map(x => x.r);
}
const dishHtml = list => list.length ? `<div class="cap b-semi c2 dd-head">Platos con ese nombre</div>${list.map(r => `<button type="button" class="dd-opt dish-opt" role="option" data-act="go" data-to="receta/${r.id}"><span class="dish-thumb" style="background:${r.art.bg}" aria-hidden="true">${ic('bowl', G, 18)}</span><span style="flex:1"><span class="body b-semi d-block">${esc(r.t)}</span><span class="cap c2">${r.min} min · ${r.items.length} ingredientes</span></span><span class="cap b-semi cv">Ver receta ${ic('chevR', G, 16)}</span></button>`).join('')}` : '';

/* ---------- Lista de compras reutilizable (receta y menú) ---------- */
function buyItem(it) {
  const [step, one, many] = BUY[it.id] || [0.25, 'cuarto de kilo', 'cuartos de kilo'], n = Math.max(1, Math.ceil(it.q / step - 1e-9));
  const cost = Math.max(BUY_MIN, Math.ceil(n * step * it.ing.p * 10 - 1e-9) / 10);
  const kg = n * step, w = Math.floor(kg + 1e-9), fr = { 0.25: '¼', 0.5: '½', 0.75: '¾' }[Math.round((kg - w) * 100) / 100] || '';
  const lbl = BUY[it.id] && !/kilo/.test(one) ? `${n} ${n > 1 ? many : one}` : `${w ? w : ''}${fr} kg`;
  return { ...it, nBuy: n, buyLbl: lbl, pay: cost };
}

/* ---------- Modo cocina: un paso a la vez, letra grande, pantalla encendida y temporizador ---------- */
const NUM_WORDS = { un: 1, una: 1, uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, quince: 15, veinte: 20, treinta: 30 };
function stepMinutes(t) {
  const s = norm(t);
  if (/noche/.test(s) || (/remoj/.test(s) && /hora/.test(s))) return 0; // el remojo de una noche no lleva temporizador
  let m = s.match(/(\d+)\s*hora(?:s)?\s*y\s*media/); if (m) return +m[1] * 60 + 30;
  m = s.match(/(\d+)(?:\s*a\s*\d+)?\s*hora/); if (m) return +m[1] * 60;
  m = s.match(/(\d+)(?:\s*a\s*\d+)?\s*minuto/); if (m) return +m[1];
  m = s.match(/\b(un|una|uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|quince|veinte|treinta)\s+minuto/); if (m) return NUM_WORDS[m[1]];
  m = s.match(/(un par de|unos)\s+minutos/); if (m) return 2;
  return 0;
}
let wakeLock = null;
async function keepAwake(on) {
  try {
    if (on && 'wakeLock' in navigator && !wakeLock) { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener?.('release', () => { wakeLock = null; }); }
    if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch { wakeLock = null; }
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && parse().name === 'cocinar') keepAwake(true); });
window.addEventListener('hashchange', () => { if (parse().name !== 'cocinar') keepAwake(false); });
const COOK = { timer: null, end: 0, label: '', recipe: '' };
function beep() {
  try { const ctx = new (window.AudioContext || window.webkitAudioContext)(); [0, 0.35, 0.7].forEach(t => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 880; o.connect(g); g.connect(ctx.destination); g.gain.setValueAtTime(0.25, ctx.currentTime + t); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.3); o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.3); }); } catch { /* sin sonido */ }
  try { navigator.vibrate?.([300, 150, 300, 150, 300]); } catch { /* */ }
}
const fmtClock = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
function paintTimer() {
  const pill = $('#pillTime'); if (pill) { if (COOK.end) pill.textContent = fmtClock(COOK.end - Date.now()); else render(); }
  const el = $('#cookTimer'); if (!el) return;
  if (!COOK.end) { el.hidden = true; return; }
  el.hidden = false; el.querySelector('.ct-time').textContent = fmtClock(COOK.end - Date.now()); el.querySelector('.ct-lbl').textContent = COOK.label;
}
function startTimer(min, label, recipe) {
  clearInterval(COOK.timer); COOK.end = Date.now() + min * 60000; COOK.label = label; COOK.recipe = recipe;
  COOK.timer = setInterval(() => {
    if (Date.now() >= COOK.end) { clearInterval(COOK.timer); COOK.end = 0; paintTimer(); beep(); toast(`¡Tiempo! Terminó el temporizador: ${label}.`); announce('Terminó el temporizador.'); return; }
    paintTimer();
  }, 500);
  paintTimer();
}
screens.cocinar = (arg) => {
  const r = R_BY_ID[arg];
  if (!r) return { redirect: 'buscar' };
  const st = SS.get('cs_cook', {}) || {}, i = Math.min(r.steps.length - 1, Math.max(0, st.id === r.id ? st.i || 0 : 0)), t = r.steps[i], min = stepMinutes(t);
  const ppl = S.ppl, f = ppl / r.por, c = costOf(r);
  return {
    html: `${topbar('Modo cocina', 'receta/' + r.id)}
      <div class="sec cook" style="gap:14px">
        <div class="row between"><span class="cap b-semi cv">${esc(r.t)} · ${ppl} persona${ppl > 1 ? 's' : ''}</span><span class="cap b-semi c2">Paso ${i + 1} de ${r.steps.length}</span></div>
        <div class="progress cook-progress" aria-hidden="true">${r.steps.map((_, k) => `<span class="${k <= i ? 'on' : ''}"></span>`).join('')}</div>
        <div id="cookTimer" class="cook-timer" role="timer" aria-live="off" hidden><span>${ic('clock', W, 22)}</span><span class="ct-time">0:00</span><span class="ct-lbl"></span><button type="button" class="iconbtn sm" aria-label="Detener temporizador" data-act="stoptimer">${ic('x', W, 18)}</button></div>
        <p class="cook-step" aria-live="polite">${esc(t)}</p>${hintHtml(t).replace('step-hint', 'step-hint cook-hint')}
        ${min ? btn('sec', `${ic('clock', G, 20)}Iniciar temporizador de ${min >= 60 ? (min % 60 ? `${Math.floor(min / 60)} h ${min % 60} min` : `${min / 60} h`) : `${min} min`}`, `data-act="starttimer" data-min="${min}" data-lbl="Paso ${i + 1}"`) : ''}
        <div class="cook-nav">${btn('sec', `${ic('arrowL', G, 20)}Anterior`, `data-act="cookstep" data-d="-1" ${i === 0 ? 'disabled' : ''}`)}${i < r.steps.length - 1 ? btn('pri', `Siguiente paso${ic('chevR', W, 20)}`, 'data-act="cookstep" data-d="1"') : btn('pri', `${ic('check', W, 20)}¡Terminé!`, `data-act="cookdone" data-id="${r.id}"`)}</div>
        <details class="card cook-ings"><summary class="body b-semi">Ver ingredientes (${r.items.length})</summary><ul>${c.items.map(it => `<li><span>${it.ing.n}</span><span class="cap c2">${fmtQty(it.q * f, it.ing.u)}</span></li>`).join('')}</ul><p class="cap c2">Despensa básica: agua, sal, aceite y pimienta.</p></details>
        <p class="cap c2 center" id="awakeNote">${'wakeLock' in navigator ? 'La pantalla se mantiene encendida mientras estás en el modo cocina.' : 'Consejo: sube el tiempo de bloqueo de tu celular mientras cocinas.'}</p>
      </div>`,
    after() { keepAwake(true); paintTimer(); },
  };
};

/* ---------- Mi menú de la semana: varias recetas y una sola lista de compras ---------- */
// El menú es de cada cuenta (como Favoritos): sin sesión no se guarda.
const menu = () => { if (!S.session) return []; const m = LS.get('cs_menu_' + S.session, []); return Array.isArray(m) ? m.filter(x => x && R_BY_ID[x.id]) : []; };
const setMenu = m => { if (S.session) LS.set('cs_menu_' + S.session, m); };
LS.del('cs_menu'); // menú sin cuenta de la v3.10.0
const inMenu = id => menu().some(x => x.id === id);
function menuList(excludeMine) { return menuListOf(menu(), excludeMine); }
screens.menu = () => {
  if (!S.session) return { nav: 'favoritos', html: `${topbar('Mi menú de la semana', 'favoritos')}${gate('Arma tu menú de la semana', 'Inicia sesión o crea una cuenta gratis para juntar recetas y obtener una sola lista de compras.')}` };
  const m = menu(), excl = S.sel.length > 0 && SS.get('cs_menu_all', false) !== true, list = m.length ? menuList(excl) : [];
  const total = r2(list.reduce((a, b) => a + b.pay, 0)), use = r2(list.reduce((a, b) => a + b.c, 0)), porciones = m.reduce((a, b) => a + b.ppl, 0);
  const txt = [`*Mi menú de la semana* — ComeSano`, ...m.map(x => `• ${R_BY_ID[x.id].t} (${x.ppl} persona${x.ppl > 1 ? 's' : ''})`), '', '*Lista de compras:*', ...list.map(it => `• ${it.ing.n}: ${it.buyLbl} — ${money(it.pay)}`), `Total aprox.: ${money(total)}`].join('\n');
  return {
    nav: 'favoritos',
    html: `${topbar('Mi menú de la semana', 'favoritos')}
      <div class="sec"><p class="body c2">Junta varias recetas y obtén una sola lista de compras con todo sumado, como se compra en el mercado. Se guarda en este dispositivo.</p></div>
      ${m.length ? `<div class="sec list">${m.map(x => { const r = R_BY_ID[x.id]; return `<article class="card menu-item"><div class="row" style="gap:12px"><div class="fthumb" style="background:${r.art.bg};position:relative">${foodArt(r, { noSteam: true })}${photo(r, 200)}</div>
          <div style="flex:1;min-width:0"><h2 class="h2">${esc(r.t)}</h2><p class="cap c2">${r.min} min · ${money(r2(costOf(r).total * x.ppl / r.por))} de ingredientes</p></div>
          <button type="button" class="trash" aria-label="Quitar ${esc(r.t)} del menú" data-act="menurm" data-id="${r.id}">${ic('trash', R, 22)}</button></div>
          <div class="row between"><span class="cap b-semi c2">Personas</span><div class="stepper sm"><button type="button" class="step-btn" data-act="menuppl" data-id="${r.id}" data-d="-1" aria-label="Una persona menos en ${esc(r.t)}" ${x.ppl <= 1 ? 'disabled' : ''}>−</button><output class="step-val">${x.ppl}</output><button type="button" class="step-btn" data-act="menuppl" data-id="${r.id}" data-d="1" aria-label="Una persona más en ${esc(r.t)}" ${x.ppl >= 12 ? 'disabled' : ''}>+</button></div>${btn('txt', 'Ver receta', `data-act="go" data-to="receta/${r.id}"`)}</div></article>`; }).join('')}</div>
      <section class="sec" aria-labelledby="smenu"><div class="card buy-card">
        <div class="row between"><h2 class="h2" id="smenu">${ic('cart', G, 22)} Lista de compras del menú</h2><span class="cap b-semi cv">${list.length} productos</span></div>
        <p class="cap c2">${m.length} receta${m.length > 1 ? 's' : ''} · ${porciones} porciones en total. Por unidad, atado, lata o ¼ kg (mínimo S/ ${BUY_MIN.toFixed(2)} por producto).</p>
        ${S.sel.length ? `<label class="check-line"><input type="checkbox" id="menuAll" ${excl ? '' : 'checked'}> Incluir lo que ya tengo (${S.sel.map(id => INGREDIENTS[id].n).join(', ')})</label>` : ''}
        ${list.length ? `${bProg('menu:' + S.session, list.map(it => it.id))}<ul class="buy-list checkable">${list.map(it => `<li ${bLi('menu:' + S.session, it.id)}>${bBox('menu:' + S.session, it)}<span class="body">${it.ing.n} <span class="cap c2 d-block">Compra ${it.buyLbl} · el menú usa ${fmtQty(it.q, it.ing.u)}</span></span><span class="body b-semi">${money(it.pay)}</span></li>`).join('')}
          <li class="buy-total"><span class="body b-semi">Pagarías aprox.</span><span class="body b-bold">${money(total)}</span></li></ul>
        <p class="cap c2">De eso, el menú usa ${money(use)}; lo demás te queda para otras comidas.</p>
        <div class="buy-actions"><button type="button" class="btn btn-sec" data-act="copylist" data-txt="${esc(txt)}">${ic('copy', G, 20)}Copiar lista</button><a class="btn btn-wa" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">${ic('share', '#fff', 20)}Enviar por WhatsApp</a></div>` : '<p class="body c2">Ya tienes todo lo necesario para estas recetas.</p>'}
        ${btn('sec', `${ic('share', G, 20)}Compartir mi menú (enlace)`, `data-act="menushare" data-code="${esc(menuCode(m))}"`)}
        ${btn('txt', `${ic('trash', G, 18)}Vaciar el menú`, 'data-act="menuclear"')}</div></section>`
      : `<div class="empty">${ic('clip', S2, 40)}<p class="body c2 center">Tu menú está vacío. Abre una receta y toca «Agregar a mi menú».</p>${btn('pri', 'Buscar recetas', 'data-act="go" data-to="buscar"')}</div>`}`,
    after() { $('#menuAll')?.addEventListener('change', e => { SS.set('cs_menu_all', e.target.checked); render(); }); },
  };
};

Object.assign(actions, {
  resetprices: async () => {
    if (await dialog({ icon: 'info', title: '¿Volver a los precios de referencia?', body: 'Se borran los precios que escribiste y se usan otra vez los de mercados de Arequipa.', ok: 'Sí, volver', cancel: 'Cancelar' })) { LS.del('cs_prices'); LS.del('cs_prices_src'); applyMyPrices(); render(); toast('Listo: se usan los precios de referencia.'); }
  },
  starttimer: el => { startTimer(Number(el.dataset.min), el.dataset.lbl, parse().arg); announce(`Temporizador de ${el.dataset.min} minutos iniciado.`); },
  stoptimer: () => { clearInterval(COOK.timer); COOK.end = 0; paintTimer(); announce('Temporizador detenido.'); },
  cookstep: el => { const id = parse().arg, r = R_BY_ID[id], st = SS.get('cs_cook', {}) || {}; const i = Math.min(r.steps.length - 1, Math.max(0, (st.id === id ? st.i || 0 : 0) + Number(el.dataset.d))); SS.set('cs_cook', { id, i }); const all = SS.get('cs_steps', {}) || {}; if (Number(el.dataset.d) > 0) { all[id] = [...new Set([...(all[id] || []), i - 1])]; SS.set('cs_steps', all); } render(); window.scrollTo(0, 0); },
  cookdone: el => { const id = el.dataset.id, r = R_BY_ID[id], all = SS.get('cs_steps', {}) || {}; all[id] = r.steps.map((_, k) => k); SS.set('cs_steps', all); SS.del('cs_cook'); keepAwake(false); go('receta/' + id); setTimeout(() => { toast('¡Buen provecho! Marcamos todos los pasos como hechos. ¿Qué tal te quedó? Califícala al final de la receta.'); $('#srate')?.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 120); },
  menuadd: el => {
    const id = el.dataset.id;
    if (!S.session) { S.pendingFav = null; SS.del('cs_pending_rate'); SS.set('cs_pending_menu', { id, ppl: S.ppl }); save(); go('acceso?modo=registro'); return; }
    const m = menu(); if (m.some(x => x.id === id)) { setMenu(m.filter(x => x.id !== id)); render(); toast('Quitada de tu menú.'); return; } m.push({ id, ppl: S.ppl }); setMenu(m); render(); toast(soakStep(R_BY_ID[id]) ? 'Agregada a tu menú. Ojo: necesita remojo desde la noche anterior; en tu menú elige qué día la cocinarás y te avisamos.' : `Agregada a tu menú para ${S.ppl} persona${S.ppl > 1 ? 's' : ''}.`, { label: 'Ver mi menú', to: 'menu' }); },
  menurm: el => { setMenu(menu().filter(x => x.id !== el.dataset.id)); render(); },
  menuppl: el => { const m = menu(), it = m.find(x => x.id === el.dataset.id); if (it) { it.ppl = Math.min(12, Math.max(1, it.ppl + Number(el.dataset.d))); setMenu(m); const y = window.scrollY; render(); window.scrollTo(0, y); } },
  menuclear: async () => { if (await dialog({ icon: 'trash', danger: true, title: '¿Vaciar el menú?', body: 'Se quitan todas las recetas de tu menú de la semana.', ok: 'Sí, vaciar', cancel: 'Cancelar' })) { setMenu([]); render(); } },
});

/* ===================== v3.10 · Sustitutos, calificaciones, filtros, letra grande y repetir búsqueda ===================== */

/* ---------- Sustitutos: si falta un ingrediente, qué se puede usar; si ya tienes uno, se destaca ---------- */
function subOf(id) {
  const opts = (SUBS[id] || []).filter(k => INGREDIENTS[k]);
  const mine = opts.find(k => S.sel.includes(k));
  if (mine) return { mine: INGREDIENTS[mine].n.toLowerCase(), txt: '' };
  if (opts.length) return { mine: null, txt: opts.map(k => INGREDIENTS[k].n.toLowerCase()).join(' o ') };
  return SUBS_TXT[id] ? { mine: null, txt: SUBS_TXT[id] } : null;
}

/* ---------- Calificaciones: «¿La cocinaste?» (de cada cuenta, como Favoritos) ---------- */
const rates = () => { if (!S.session) return {}; const m = LS.get('cs_rates_' + S.session, {}); return m && typeof m === 'object' ? m : {}; };
const setRates = m => { if (S.session) LS.set('cs_rates_' + S.session, m); };
const starsTxt = n => '★'.repeat(n) + '☆'.repeat(5 - n);
const RATE_LBL = ['', 'No me gustó', 'Regular', 'Buena', 'Muy buena', '¡Excelente!'];
const STAR_SVG = '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false"><path d="M12 2.6l2.85 5.9 6.45.88-4.7 4.5 1.15 6.42L12 17.2l-5.75 3.1 1.15-6.42-4.7-4.5 6.45-.88z" stroke-linejoin="round"/></svg>';
function rateCard(r) {
  const cur = rates()[r.id];
  return `<section class="sec" aria-labelledby="srate"><div class="card rate-card">
    <h2 class="h2" id="srate">${cur ? '¿Qué tal te quedó?' : '¿La cocinaste?'}</h2>
    <p class="cap c2">${cur ? `La calificaste el ${fmtDate(cur.d)} · ${RATE_LBL[cur.s]}. Puedes cambiarla.` : S.session ? 'Califícala para recordar qué recetas te gustaron. Las verás en Favoritos.' : 'Inicia sesión para calificarla y recordar qué recetas te gustaron.'}</p>
    <div class="stars" role="radiogroup" aria-label="Calificación de ${esc(r.t)}">${[1, 2, 3, 4, 5].map(n => `<button type="button" class="star ${cur && n <= cur.s ? 'on' : ''}" role="radio" aria-checked="${!!cur && cur.s === n}" aria-label="${n} estrella${n > 1 ? 's' : ''}: ${RATE_LBL[n]}" data-act="rate" data-id="${r.id}" data-s="${n}" style="--i:${n - 1}">${STAR_SVG}</button>`).join('')}</div>
    <p class="cap b-semi rate-lbl" aria-hidden="true">${cur ? RATE_LBL[cur.s] : '&nbsp;'}</p>
    ${cur ? `<button type="button" class="link" data-act="unrate" data-id="${r.id}">Quitar calificación</button>` : ''}
  </div></section>`;
}
function ratedList() {
  const m = rates();
  return Object.entries(m).filter(([id]) => R_BY_ID[id]).sort((a, b) => b[1].s - a[1].s || (b[1].d > a[1].d ? 1 : -1)).map(([id, v]) => ({ r: R_BY_ID[id], ...v }));
}

/* ---------- Letra grande (preferencia de este dispositivo) ---------- */
const bigText = () => LS.get('cs_font', '') === 'big';
const applyFont = () => document.documentElement.classList.toggle('big-text', bigText());
applyFont();

Object.assign(actions, {
  clearfilters: () => { S.fCost = 0; S.fTime = 0; save(); render(); announce('Filtros quitados.'); },
  repeatlast: () => { const last = (LS.get('cs_last', []) || []).filter(id => INGREDIENTS[id]).slice(0, 5); if (last.length < 3) return; S.sel = last; S.quickFilter = null; save(); go('resultados'); },
  rate: el => {
    const id = el.dataset.id, s = Number(el.dataset.s);
    if (!S.session) { S.pendingFav = null; SS.del('cs_pending_menu'); SS.set('cs_pending_rate', { id, s }); save(); go('acceso?modo=registro'); return; }
    const m = rates(); m[id] = { s, d: new Date().toISOString() }; setRates(m);
    const y = window.scrollY; render(); window.scrollTo(0, y);
    const st = $('.stars'); if (st && !matchMedia('(prefers-reduced-motion: reduce)').matches) { st.classList.add('just-rated'); setTimeout(() => st.classList.remove('just-rated'), 1200); }
    toast(`Calificaste «${R_BY_ID[id].t}» con ${s} estrella${s > 1 ? 's' : ''}.`, { label: 'Ver en Favoritos', to: 'favoritos' });
  },
  unrate: el => { const m = rates(); delete m[el.dataset.id]; setRates(m); const y = window.scrollY; render(); window.scrollTo(0, y); announce('Calificación quitada.'); },
  bigtext: () => { LS.set('cs_font', bigText() ? '' : 'big'); applyFont(); render(); announce(bigText() ? 'Letra grande activada.' : 'Letra normal.'); },
});

/* ===================== v3.11 · Tema oscuro, ayuda inicial, deshacer, temporizador visible, económicas de la semana y menú compartido ===================== */

/* ---------- Tema oscuro (preferencia de este dispositivo) ---------- */
const darkOn = () => LS.get('cs_theme', '') === 'dark';
function applyTheme() {
  document.documentElement.classList.toggle('dark', darkOn());
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', darkOn() ? '#121614' : '#28734B');
}
applyTheme();

/* ---------- Ayuda en la primera visita: globos sobre el buscador ---------- */
const COACH = [
  { sel: '#q', txt: 'Escribe aquí un ingrediente que tengas, por ejemplo «papa», y toca «Agregar».' },
  { sel: '#popbox', txt: 'O toca uno de los ingredientes populares para agregarlo al instante.' },
  { sel: '#ctaslot', txt: 'Cuando tengas de 3 a 5 ingredientes, toca aquí para ver tus recetas.' },
];
function coach(step = 0) {
  $('#coach')?.remove();
  if (step >= COACH.length || parse().name !== 'buscar' && parse().name) { LS.set('cs_coach2', 1); return; }
  const c = COACH[step], t = $(c.sel); if (!t) { LS.set('cs_coach2', 1); return; }
  t.scrollIntoView({ block: 'center' });
  const b = document.createElement('div'); b.id = 'coach'; b.className = 'coach'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-live', 'polite'); b.setAttribute('aria-label', 'Ayuda');
  b.innerHTML = `<p class="body">${c.txt}</p><div class="row between"><span class="cap c2">${step + 1} de ${COACH.length}</span><div class="row" style="gap:8px"><button type="button" class="link" data-coach="skip">Saltar</button><button type="button" class="btn btn-pri coach-next" data-coach="next">${step < COACH.length - 1 ? 'Siguiente' : 'Entendido'}</button></div></div>`;
  document.body.appendChild(b);
  const place = () => { const r = t.getBoundingClientRect(), bh = b.offsetHeight, below = r.bottom + 12 + bh < innerHeight - 90; b.style.top = `${Math.max(8, below ? r.bottom + 12 : r.top - bh - 12) + window.scrollY}px`; b.classList.toggle('up', !below); };
  place();
  t.classList.add('coach-target');
  const end = (next) => { t.classList.remove('coach-target'); b.remove(); window.removeEventListener('resize', place); if (next) coach(step + 1); else LS.set('cs_coach2', 1); };
  b.addEventListener('click', e => { const k = e.target.closest('[data-coach]')?.dataset.coach; if (k) end(k === 'next'); });
  window.addEventListener('resize', place);
  // Si empieza a escribir, se oculta el globo y la ayuda sigue cuando agregue el ingrediente.
  $('#q')?.addEventListener('input', () => {
    if (!$('#coach')) return; t.classList.remove('coach-target'); $('#coach').remove(); window.removeEventListener('resize', place);
    if (step + 1 >= COACH.length) { LS.set('cs_coach2', 1); return; }
    const n0 = S.sel.length, t0 = Date.now(), iv = setInterval(() => {
      if (parse().name && parse().name !== 'buscar' || Date.now() - t0 > 120000) { clearInterval(iv); return; }
      if (S.sel.length > n0 && !$('#q')?.value) { clearInterval(iv); setTimeout(() => coach(step + 1), 400); }
    }, 400);
  }, { once: true });
  setTimeout(() => b.querySelector('.coach-next')?.focus({ preventScroll: true }), 50);
}
window.addEventListener('hashchange', () => { if ($('#coach')) { $('.coach-target')?.classList.remove('coach-target'); $('#coach').remove(); } });

/* ---------- Temporizador visible fuera del modo cocina ---------- */
window.addEventListener('beforeunload', e => { if (COOK.end) { e.preventDefault(); e.returnValue = ''; } });

/* ---------- Económicas de la semana: las recetas con menor costo por porción con los precios actuales ---------- */
function cheapWeek() {
  return RECIPES.filter(r => !(r.tags || []).includes('bebida') && r.id !== 'chicha-morada').map(r => ({ r, per: costOf(r).per })).sort((a, b) => a.per - b.per).slice(0, 6);
}

/* ---------- Menú compartido: enlace de solo lectura ---------- */
const menuCode = m => m.map(x => `${x.id}:${x.ppl}`).join(',');
const parseMenuCode = s => String(s || '').split(',').map(p => { const [id, n] = p.split(':'); return { id, ppl: Math.min(12, Math.max(1, parseInt(n, 10) || 1)) }; }).filter(x => R_BY_ID[x.id]).slice(0, 20);
screens['menu-compartido'] = (arg, q) => {
  const m = parseMenuCode(q.get('m'));
  if (!m.length) return { nav: 'favoritos', html: `${topbar('Menú compartido', 'favoritos')}<div class="empty">${ic('alert', TT, 40)}<p class="body center">Este enlace de menú no es válido o está vacío.</p></div>` };
  const list = menuListOf(m, false), total = r2(list.reduce((a, b) => a + b.pay, 0));
  return {
    nav: 'favoritos',
    html: `${topbar('Menú compartido', 'favoritos')}
      <div class="sec"><p class="body c2">Alguien te compartió su menú de la semana: ${m.length} receta${m.length > 1 ? 's' : ''}. Puedes ver cada receta y la lista de compras.</p></div>
      <div class="sec list">${m.map(x => { const r = R_BY_ID[x.id]; return `<button type="button" class="card shared-item" data-act="go" data-to="receta/${r.id}"><div class="fthumb" style="background:${r.art.bg};position:relative">${foodArt(r, { noSteam: true })}${photo(r, 200)}</div><span style="flex:1;text-align:left"><span class="body b-semi d-block">${esc(r.t)}</span><span class="cap c2">${x.ppl} persona${x.ppl > 1 ? 's' : ''} · ${r.min} min</span></span>${ic('chevR', S2, 18)}</button>`; }).join('')}</div>
      <section class="sec"><div class="card buy-card"><h2 class="h2">${ic('cart', G, 22)} Lista de compras</h2>
        <ul class="buy-list">${list.map(it => `<li><span class="body">${it.ing.n} <span class="cap c2 d-block">Compra ${it.buyLbl}</span></span><span class="body b-semi">${money(it.pay)}</span></li>`).join('')}
          <li class="buy-total"><span class="body b-semi">Pagarías aprox.</span><span class="body b-bold">${money(total)}</span></li></ul>
        ${btn('pri', `${ic('clip', W, 20)}Guardar este menú en mi cuenta`, `data-act="menuimport" data-code="${esc(menuCode(m))}"`)}</div></section>`,
  };
};
function menuListOf(items, excludeMine) {
  const acc = {};
  for (const { id, ppl } of items) { const r = R_BY_ID[id]; if (!r) continue; for (const [ing, q] of r.items) { if (excludeMine && hasIng(ing)) continue; acc[ing] = (acc[ing] || 0) + q * ppl / r.por; } }
  return Object.entries(acc).map(([id, q]) => buyItem({ id, q, ing: INGREDIENTS[id], c: r2(q * INGREDIENTS[id].p) })).sort((a, b) => b.pay - a.pay);
}

Object.assign(actions, {
  darktheme: () => { LS.set('cs_theme', darkOn() ? '' : 'dark'); applyTheme(); render(); announce(darkOn() ? 'Tema oscuro activado.' : 'Tema claro activado.'); },
  coachagain: () => { LS.del('cs_coach2'); go('buscar'); setTimeout(() => coach(0), 350); },
  undoing: () => { const u = S.lastIng; if (!u || S.sel.includes(u.id) || S.sel.length >= 5) return; S.sel.splice(Math.min(u.idx, S.sel.length), 0, u.id); S.lastIng = null; save(); $('#toast').innerHTML = ''; if (parse().name === 'buscar') refreshPicker(); else render(); announce(`${INGREDIENTS[u.id].n} agregado otra vez.`); },
  menushare: async el => {
    const url = `${location.origin}${location.pathname}#/menu-compartido?m=${encodeURIComponent(el.dataset.code)}`;
    try { if (navigator.share) { await navigator.share({ title: 'Mi menú de la semana · ComeSano', url }); return; } } catch { /* cancelado */ }
    let ok = false; try { await navigator.clipboard.writeText(url); ok = true; } catch { /* */ }
    toast(ok ? 'Enlace del menú copiado. Pégalo en WhatsApp o donde quieras.' : 'No se pudo copiar el enlace.');
  },
  menuimport: el => {
    const m = parseMenuCode(el.dataset.code);
    if (!S.session) { SS.set('cs_pending_import', el.dataset.code); go('acceso?modo=registro'); return; }
    const cur = menu(); for (const x of m) if (!cur.some(y => y.id === x.id)) cur.push(x); setMenu(cur); go('menu'); setTimeout(() => toast('Menú guardado en tu cuenta.'), 80);
  },
});

/* ===================== v3.12 · Ruleta «¿Qué cocino hoy?», lista de compras marcable, aviso de remojo y recetas recientes ===================== */

/* ---------- Recetas recientes (las últimas 5 abiertas en este dispositivo) ---------- */
const recents = () => (LS.get('cs_recent', []) || []).filter(id => R_BY_ID[id]);
const _recetaScreen = screens.receta;
screens.receta = (arg, q) => { if (R_BY_ID[arg]) LS.set('cs_recent', [arg, ...recents().filter(x => x !== arg)].slice(0, 5)); return _recetaScreen(arg, q); };
const recentRow = () => { const l = recents(); return l.length ? `<section class="sec cheap-week" aria-labelledby="recTitle"><div class="row between"><h2 class="h2" id="recTitle">Vistas recientemente</h2><button type="button" class="link cap" data-act="recentclear">Borrar</button></div>
  <div class="cheap-row" role="list">${l.map(id => { const r = R_BY_ID[id]; return `<button type="button" role="listitem" class="cheap-card" data-act="go" data-to="receta/${r.id}"><span class="cheap-img" style="background:${r.art.bg}">${foodArt(r, { noSteam: true })}${photo(r, 300)}</span><span class="body b-semi cheap-name">${esc(r.t)}</span><span class="cap c2">${r.min} min</span></button>`; }).join('')}</div></section>` : ''; };
const _favScreen = screens.favoritos;
screens.favoritos = (arg, q) => { const out = _favScreen(arg, q); out.html += recentRow(); return out; };

/* ---------- Lista de compras marcable (se guarda en este dispositivo) ---------- */
const boughtAll = () => LS.get('cs_bought', {}) || {};
const bought = s => boughtAll()[s] || [];
const bLi = (s, id) => `class="${bought(s).includes(id) ? 'bought' : ''}" data-bs="${esc(s)}" data-bi="${id}"`;
const bBox = (s, it) => { const on = bought(s).includes(it.id); return `<button type="button" class="buy-check" role="checkbox" aria-checked="${on}" aria-label="${esc(it.ing.n)}: ya lo compré" data-act="buycheck" data-s="${esc(s)}" data-ing="${it.id}">${ic('check', '#fff', 16, false, 3)}</button>`; };
const bProg = (s, ids) => { const n = bought(s).filter(i => ids.includes(i)).length; return `<div class="buy-prog" data-bp="${esc(s)}" data-n="${ids.length}"><span class="cap b-semi ${n ? 'cv' : 'c2'}" aria-live="polite">${n ? `Ya compraste ${n} de ${ids.length}${n === ids.length ? ' · ¡Lista completa!' : ''}` : 'Toca el casillero cuando lo compres en el mercado.'}</span>${n ? '<button type="button" class="link cap" data-act="buyclear" data-s="' + esc(s) + '">Desmarcar todo</button>' : ''}</div>`; };
function paintBought(s) {
  const set = bought(s);
  document.querySelectorAll(`li[data-bs="${CSS.escape(s)}"]`).forEach(li => { const on = set.includes(li.dataset.bi); li.classList.toggle('bought', on); li.querySelector('.buy-check')?.setAttribute('aria-checked', on); });
  const p = document.querySelector(`.buy-prog[data-bp="${CSS.escape(s)}"]`);
  if (p) { const ids = [...document.querySelectorAll(`li[data-bs="${CSS.escape(s)}"]`)].map(li => li.dataset.bi); p.outerHTML = bProg(s, ids); }
}

/* ---------- Aviso de remojo: recetas que se preparan desde la noche anterior ---------- */
const soakStep = r => r.steps.find(t => /noche anterior/i.test(t));
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dayAdd = n => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d; };
const dayName = d => { const t = ymd(dayAdd(0)), m = ymd(dayAdd(1)), k = ymd(d); return k === t ? 'hoy' : k === m ? 'mañana' : `el ${DIAS[d.getDay()]} ${d.getDate()}`; };
function calUrl(r, cookDay) {
  const ev = new Date(cookDay); ev.setDate(ev.getDate() - 1); const f = d => ymd(d).replace(/-/g, '');
  const p = new URLSearchParams({ action: 'TEMPLATE', text: `Poner en remojo · ${r.t}`, dates: `${f(ev)}T200000/${f(ev)}T201500`, ctz: 'America/Lima', details: `${soakStep(r)}\n\nReceta en ComeSano: ${location.origin}${location.pathname}#/receta/${r.id}` });
  return `https://calendar.google.com/calendar/render?${p}`;
}
function soakBlock(x, r) {
  if (!soakStep(r)) return '';
  const opts = Array.from({ length: 8 }, (_, i) => dayAdd(i + 1)).map(d => `<option value="${ymd(d)}" ${x.day === ymd(d) ? 'selected' : ''}>${dayName(d).replace(/^el /, '').replace(/^./, c => c.toUpperCase())}</option>`).join('');
  const d = x.day ? new Date(`${x.day}T12:00:00`) : null, past = d && x.day < ymd(dayAdd(1));
  const eve = d && !past ? new Date(d.getTime() - 864e5) : null;
  return `<div class="soak-box"><div class="row" style="gap:8px;align-items:flex-start">${ic('clock', TT, 20)}<span class="cap" style="flex:1"><b>Necesita remojo desde la noche anterior.</b> ${esc(soakStep(r))}</span></div>
    <label class="cap b-semi soak-day">¿Qué día la cocinarás? <select class="sort-sel" data-soakday="${r.id}"><option value="">Elige un día</option>${opts}</select></label>
    ${eve ? `<p class="cap b-semi cv">Haz el remojo ${dayName(eve)} por la noche.</p><a class="btn btn-sec soak-cal" href="${calUrl(r, d)}" target="_blank" rel="noopener">${ic('clock', G, 18)}Recordármelo en Google Calendar</a>` : ''}</div>`;
}
function soakAlert(m) {
  const tom = ymd(dayAdd(1)), tod = ymd(dayAdd(0));
  const due = m.filter(x => R_BY_ID[x.id] && soakStep(R_BY_ID[x.id]) && x.day === tom).map(x => R_BY_ID[x.id].t);
  const late = m.filter(x => R_BY_ID[x.id] && soakStep(R_BY_ID[x.id]) && x.day === tod).map(x => R_BY_ID[x.id].t);
  return (due.length ? `<div class="sec"><div class="card soak-alert" role="status">${ic('alert', W, 22)}<span class="body"><b>Esta noche pon en remojo</b> lo de ${due.map(esc).join(' y ')}, porque la cocinas mañana.</span></div></div>` : '')
    + (late.length ? `<div class="sec"><div class="card soak-alert late" role="status">${ic('info', W, 22)}<span class="body">Hoy cocinas ${late.map(esc).join(' y ')}. Si no remojaste anoche, deja el remojo ahora y cocínala más tarde o mañana.</span></div></div>` : '');
}
const _menuScreen = screens.menu;
screens.menu = (arg, q) => {
  const out = _menuScreen(arg, q); if (!S.session) return out;
  const m = menu();
  out.html = out.html.replace(/(<\/h2><p class="cap c2">[^<]*<\/p><\/div>\s*<button type="button" class="trash"[^>]*data-id="([^"]+)"[^>]*>[\s\S]*?<\/button><\/div>)/g, (all, _a, id) => { const x = m.find(y => y.id === id); return x ? all + soakBlock(x, R_BY_ID[id]) : all; });
  out.html = out.html.replace(/(<\/div>)(\s*)(<div class="sec list">)/, `$1${soakAlert(m)}$2$3`);
  const prevAfter = out.after;
  out.after = () => { prevAfter?.(); document.querySelectorAll('[data-soakday]').forEach(s => s.addEventListener('change', e => { const mm = menu(), it = mm.find(y => y.id === e.target.dataset.soakday); if (it) { it.day = e.target.value || undefined; setMenu(mm); const y = window.scrollY; render(); window.scrollTo(0, y); } })); };
  return out;
};

/* ---------- Ruleta «¿Qué cocino hoy?» ---------- */
const WHEEL_COL = ['#F7C6C7', '#FBDDB8', '#FFF0AE', '#CDEBC4', '#BDE3DF', '#C7D8F3', '#DCCCF1', '#F5CBE2'];
function wheelPool(mode) {
  let base = RECIPES.filter(r => !(r.tags || []).includes('bebida') && r.id !== 'chicha-morada');
  if (mode === 'mios' && S.sel.length) base = base.map(r => ({ r, h: matchOf(r).have.length })).filter(x => x.h > 0).sort((a, b) => b.h - a.h).slice(0, 14).map(x => x.r);
  if (mode === 'rapidas') base = base.filter(r => r.min <= 30);
  if (mode === 'baratas') base = cheapWeek().concat(base.map(r => ({ r, per: costOf(r).per })).sort((a, b) => a.per - b.per).slice(6, 14)).map(x => x.r);
  const a = [...base]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a.slice(0, 8).map(r => r.id);
}
function wheelSvg(ids) {
  const n = ids.length, A = 360 / n, C = 150, R = 146, pt = (a, rr = R) => [C + rr * Math.sin(a * Math.PI / 180), C - rr * Math.cos(a * Math.PI / 180)].map(v => v.toFixed(2)).join(' ');
    return `<svg viewBox="0 0 300 300" class="wheel-svg" role="img" aria-label="Ruleta con ${n} recetas sorpresa">
    ${ids.map((id, i) => `<path d="M${C} ${C} L${pt(i * A)} A${R} ${R} 0 0 1 ${pt((i + 1) * A)} Z" fill="${WHEEL_COL[i % WHEEL_COL.length]}" stroke="#fff" stroke-width="3"/><circle cx="${pt((i + 0.5) * A, R - 26).split(' ')[0]}" cy="${pt((i + 0.5) * A, R - 26).split(' ')[1]}" r="5" fill="#fff" opacity=".8"/>
`).join('')}
    <circle cx="${C}" cy="${C}" r="26" fill="#fff" stroke="#E2E8E2" stroke-width="2"/></svg>`;
}
screens.ruleta = () => {
  const mode = SS.get('cs_wheel_mode', S.sel.length ? 'mios' : 'todas');
  let st = SS.get('cs_wheel', null);
  if (!st || st.mode !== mode || !st.ids?.length || st.ids.some(id => !R_BY_ID[id])) { st = { mode, ids: wheelPool(mode) }; SS.set('cs_wheel', st); }
  const modes = [['mios', `Con mis ingredientes${S.sel.length ? ` (${S.sel.length})` : ''}`], ['todas', 'Cualquier receta'], ['rapidas', 'Rápidas (≤ 30 min)'], ['baratas', 'Económicas']];
  return {
    nav: 'buscar',
    html: `${topbar('¿Qué cocino hoy?', 'buscar')}
      <div class="sec"><p class="body c2">¿No sabes qué preparar? Hay 8 recetas sorpresa escondidas en la ruleta: gírala y deja que ComeSano elija por ti.</p>
        <div class="chips wheel-modes" role="radiogroup" aria-label="Qué recetas entran en la ruleta">${modes.map(([k, l]) => `<button type="button" role="radio" aria-checked="${k === mode}" class="chip ${k === mode ? 'on' : ''}" data-act="wheelmode" data-m="${k}" ${k === 'mios' && !S.sel.length ? 'disabled' : ''}>${l}</button>`).join('')}</div>
        ${!S.sel.length ? '<p class="cap c2">Agrega ingredientes en el buscador para girar solo con recetas que puedes hacer.</p>' : ''}</div>
      <div class="sec wheel-wrap"><div class="wheel-pointer" aria-hidden="true"></div><div class="wheel" id="wheel" style="transform:rotate(${st.rot || 0}deg)">${wheelSvg(st.ids)}</div>
        <button type="button" class="wheel-hub" id="spinBtn" aria-label="Girar la ruleta">GIRAR</button></div>
      <button type="button" class="wheel-sound" data-act="wheelsound" aria-pressed="${soundOn()}">${soundOn() ? '🔊 Sonido activado' : '🔇 Sonido apagado'}</button>
      <div class="sec" id="wheelRes" aria-live="polite">${st.win && R_BY_ID[st.win] ? wheelResult(R_BY_ID[st.win]) : ''}</div>
      <div class="sec"><button type="button" class="btn btn-txt" data-act="wheelnew">${ic('leaf', G, 18)}Cambiar las recetas de la ruleta</button></div>`,
    cta: `<button type="button" class="btn btn-pri" id="spinCta">${ic('flame', W, 20)}Girar la ruleta</button>`,
    after() { $('#spinBtn').addEventListener('click', spinWheel); $('#spinCta').addEventListener('click', spinWheel); },
  };
};
function wheelResult(r) {
  const c = costOf(r), m = S.sel.length ? matchOf(r) : null;
  return `<article class="card wheel-win"><div class="row" style="gap:12px"><div class="fthumb" style="background:${r.art.bg};position:relative">${foodArt(r, { noSteam: true })}${photo(r, 200)}</div>
    <div style="flex:1;min-width:0"><span class="eyebrow">HOY COCINAS</span><h2 class="h2">${esc(r.t)}</h2><p class="cap c2">${r.min} min · ${money(c.per)} por porción${m ? ` · tienes ${m.have.length} de ${r.items.length} ingredientes` : ''}</p></div></div>
    <div class="row" style="gap:10px">${btn('pri', 'Ver la receta', `data-act="go" data-to="receta/${r.id}"`)}</div></article>`;
}
let spinning = false, actx = null;
const soundOn = () => LS.get('cs_sound', 1) !== 0;
function audio() { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); } catch { actx = null; } return actx; }
function tone(freq, dur, vol, type = 'sine', delay = 0) {
  const c = audio(); if (!c) return;
  const t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.value = freq; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.02);
}
function spinWheel() {
  if (spinning) return; const st = SS.get('cs_wheel', null), w = $('#wheel'); if (!st || !w) return;
  spinning = true; $('#spinCta').disabled = true; $('#wheelRes').innerHTML = '';
  const n = st.ids.length, A = 360 / n, i = Math.floor(Math.random() * n), cur = st.rot || 0;
  const jitter = (Math.random() - 0.5) * A * 0.6, target = Math.ceil(cur / 360) * 360 + 360 * 5 + (360 - (i + 0.5) * A) + jitter;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, ms = reduce ? 600 : 4200;
  w.style.transition = `transform ${ms}ms cubic-bezier(.17,.67,.21,1)`; requestAnimationFrame(() => { w.style.transform = `rotate(${target}deg)`; });
  if (soundOn()) { audio(); let last = null; const tick = () => { if (!spinning) return; const mtx = getComputedStyle(w).transform; if (mtx && mtx !== 'none') { const [a, b] = mtx.slice(7, -1).split(',').map(Number), deg = (Math.atan2(b, a) * 180 / Math.PI + 360) % 360, seg = Math.floor(deg / A); if (last !== null && seg !== last) tone(1500, 0.03, 0.12, 'square'); last = seg; } requestAnimationFrame(tick); }; requestAnimationFrame(tick); }
  try { navigator.vibrate?.(30); } catch { /* */ }
  setTimeout(() => {
    spinning = false; st.rot = target % 360; st.win = st.ids[i]; SS.set('cs_wheel', st);
    w.style.transition = 'none'; w.style.transform = `rotate(${st.rot}deg)`;
    const res = $('#wheelRes'); if (!res) return; res.innerHTML = wheelResult(R_BY_ID[st.win]); $('#spinCta').disabled = false; $('#spinCta').lastChild.textContent = 'Girar otra vez';
    try { navigator.vibrate?.([40, 60, 40]); } catch { /* */ }
    if (soundOn()) [[523, 0], [659, 0.12], [784, 0.24], [1047, 0.38]].forEach(([f, t]) => tone(f, 0.35, 0.18, 'sine', t));
    res.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
  }, ms + 80);
}

Object.assign(actions, {
  recentclear: () => { LS.del('cs_recent'); render(); },
  buycheck: el => { const s = el.dataset.s, id = el.dataset.ing, all = boughtAll(), l = new Set(all[s] || []); if (l.has(id)) l.delete(id); else l.add(id); all[s] = [...l]; LS.set('cs_bought', all); paintBought(s); },
  buyclear: el => { const all = boughtAll(); delete all[el.dataset.s]; LS.set('cs_bought', all); paintBought(el.dataset.s); },
  wheelmode: el => { SS.set('cs_wheel_mode', el.dataset.m); SS.del('cs_wheel'); render(); },
  wheelnew: () => { SS.del('cs_wheel'); render(); },
  wheelsound: el => { LS.set('cs_sound', soundOn() ? 0 : 1); el.setAttribute('aria-pressed', soundOn()); el.textContent = soundOn() ? '🔊 Sonido activado' : '🔇 Sonido apagado'; if (soundOn()) tone(880, 0.12, 0.15); },
});

/* ---------- Inicio ---------- */
if (S.session && !users()[S.session]) { S.session = null; LS.del('cs_session'); }
render();
flushQueue();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
