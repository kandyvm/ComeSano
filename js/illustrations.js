/* Ilustraciones vectoriales de cada plato (vista cenital), generadas a partir
   de los parámetros "art" de cada receta. Son deterministas: el mismo plato
   siempre se dibuja igual. */
(function () {
  function rng(seed) {
    let s = 2166136261;
    for (const c of seed) s = Math.imul(s ^ c.charCodeAt(0), 16777619) >>> 0;
    return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  }
  const f = n => Math.round(n * 10) / 10;

  function blob(cx, cy, r, rand, fill, extra = '') {
    const n = 11, pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, rr = r * (0.9 + rand() * 0.14);
      pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
    }
    let d = '';
    for (let i = 0; i < n; i++) {
      const p = pts[i], q = pts[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
      d += (i === 0 ? `M${f((pts[n - 1][0] + p[0]) / 2)},${f((pts[n - 1][1] + p[1]) / 2)}` : '') + `Q${f(p[0])},${f(p[1])} ${f(m[0])},${f(m[1])}`;
    }
    return `<path d="${d}Z" fill="${fill}" ${extra}/>`;
  }
  function scatter(rand, cx, cy, rad, n, avoid) {
    const out = [];
    let guard = 0;
    while (out.length < n && guard++ < 600) {
      const a = rand() * Math.PI * 2, d = Math.sqrt(rand()) * rad;
      const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d;
      if (avoid && Math.hypot(x - avoid[0], y - avoid[1]) < avoid[2]) continue;
      out.push([f(x), f(y), Math.round(rand() * 360)]);
    }
    return out;
  }
  function grains(rand, cx, cy, rad, n, color, avoid) {
    return scatter(rand, cx, cy, rad, n, avoid).map(([x, y, r]) =>
      `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="1.1" fill="${color}" transform="rotate(${r} ${x} ${y})"/>`).join('');
  }
  const T = (x, y, r, s = 1) => `transform="translate(${x} ${y}) rotate(${r}) scale(${s})"`;

  const ITEM = {
    chicken: (x, y, r) => `<g ${T(x, y, r)}><path d="M-15,-5C-11,-14 9,-15 15,-6C19,3 10,12 0,11C-11,12-19,3-15,-5Z" fill="#D88B4C" stroke="#A65F2C" stroke-width="1.4"/><path d="M-8,-5C-3,-10 5,-10 9,-5" stroke="#F4C38F" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-6,3C-2,5 3,5 7,2" stroke="#B9703A" stroke-width="1.2" fill="none" stroke-linecap="round"/></g>`,
    pea: (x, y) => `<circle cx="${x}" cy="${y}" r="4.2" fill="#62AE36"/><circle cx="${x - 1.3}" cy="${y - 1.4}" r="1.3" fill="#B7E38C"/>`,
    carrot: (x, y, r) => `<g ${T(x, y, r)}><rect x="-4.6" y="-4.6" width="9.2" height="9.2" rx="2.6" fill="#F2861F"/><rect x="-2.6" y="-2.8" width="3.2" height="3" rx="1" fill="#FABB70"/></g>`,
    carrotSlice: (x, y) => `<circle cx="${x}" cy="${y}" r="6.8" fill="#F2861F"/><circle cx="${x}" cy="${y}" r="3.4" fill="#FAB766"/><circle cx="${x}" cy="${y}" r="1.1" fill="#F2861F"/>`,
    potato: (x, y, r) => `<g ${T(x, y, r)}><rect x="-8.5" y="-7" width="17" height="14" rx="5.5" fill="#F4D47C" stroke="#D5AE4E" stroke-width="1.2"/><circle cx="-3" cy="-2" r="1.2" fill="#E2BC5C"/><circle cx="3" cy="3" r="0.9" fill="#E2BC5C"/></g>`,
    potatoSlice: (x, y, r) => `<g ${T(x, y, r)}><ellipse rx="13" ry="10.5" fill="#F7DE90" stroke="#D8B356" stroke-width="1.3"/><ellipse cx="-3" cy="-3" rx="4" ry="2" fill="#FBEBB8"/></g>`,
    onion: (x, y, r) => `<g ${T(x, y, r)}><path d="M-9,2C-6,-6 6,-6 9,2" fill="none" stroke="#A3478A" stroke-width="2.6" stroke-linecap="round"/><path d="M-6,3C-4,-2 4,-2 6,3" fill="none" stroke="#D88CC2" stroke-width="1.6" stroke-linecap="round"/></g>`,
    egg: (x, y, r) => `<g ${T(x, y, r)}><ellipse rx="13" ry="9.5" fill="#FFFDF6" stroke="#E6DDC4" stroke-width="1.2"/><circle cx="1" r="5.4" fill="#F5B21E"/><circle cx="-0.6" cy="-1.6" r="1.5" fill="#FAD36E"/></g>`,
    olive: (x, y, r) => `<g ${T(x, y, r)}><ellipse rx="5.8" ry="4.2" fill="#3C2843"/><ellipse cx="-1.8" cy="-1.3" rx="1.7" ry="1" fill="#80628C"/></g>`,
    herb: (x, y, r) => `<g ${T(x, y, r)}><path d="M0,0C-3,-7 2,-13 9,-13C9,-6 5,-1 0,0Z" fill="#3E9B4F"/><path d="M0,0C3,-4 5,-8 7.5,-11" stroke="#25713A" stroke-width="0.9" fill="none"/></g>`,
    cheese: (x, y, r) => `<g ${T(x, y, r)}><rect x="-5.5" y="-5.5" width="11" height="11" rx="2.4" fill="#FFF6D2" stroke="#E2C873" stroke-width="1.1"/><circle cx="-1.5" cy="1.2" r="1" fill="#F1DF9F"/></g>`,
    corn: (x, y, r) => `<g ${T(x, y, r)}><rect x="-2.6" y="-3.2" width="5.2" height="6.4" rx="2" fill="#F5C527"/><rect x="-1.4" y="-2" width="1.6" height="2.6" rx=".8" fill="#FBE38A"/></g>`,
    tomato: (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="#E0412F"/><circle cx="${x}" cy="${y}" r="3.6" fill="#F58A73"/><circle cx="${x - 1.4}" cy="${y - .6}" r=".9" fill="#FDE6C9"/><circle cx="${x + 1.2}" cy="${y + .8}" r=".9" fill="#FDE6C9"/>`,
    haba: (x, y, r) => `<g ${T(x, y, r)}><ellipse rx="7" ry="5" fill="#A2CF5E" stroke="#76A83A" stroke-width="1.1"/><path d="M-3,-1C-1,1 1,1 3,-1" stroke="#76A83A" stroke-width="1" fill="none"/></g>`,
    celery: (x, y, r) => `<g ${T(x, y, r)}><rect x="-6.5" y="-3.2" width="13" height="6.4" rx="2.4" fill="#BEDC84" stroke="#90BB54" stroke-width="1.1"/></g>`,
    pumpkin: (x, y, r) => `<g ${T(x, y, r)}><rect x="-7" y="-7" width="14" height="14" rx="4" fill="#F2962A" stroke="#D2760F" stroke-width="1.1"/><rect x="-4" y="-4.5" width="4" height="3" rx="1.2" fill="#F8BF6E"/></g>`,
    apple: (x, y, r) => `<g ${T(x, y, r)}><path d="M0,-7C5,-9 9,-5 8,1C7,7 3,9 0,8C-3,9 -7,7 -8,1C-9,-5 -5,-9 0,-7Z" fill="#E4483B" stroke="#B83228" stroke-width="1"/><path d="M0,-7C0,-10 1,-12 3,-13" stroke="#6B4A2B" stroke-width="1.4" fill="none" stroke-linecap="round"/><ellipse cx="-3" cy="-3" rx="2" ry="1.3" fill="#F7A296"/></g>`,
    banana: (x, y, r) => `<g ${T(x, y, r)}><circle r="6.5" fill="#FBE7A1" stroke="#E5C55A" stroke-width="1.2"/><circle r="2.2" fill="#E9D27C"/><circle cx="2.6" cy="-1" r=".7" fill="#B59A3E"/><circle cx="-2.4" cy="1.2" r=".7" fill="#B59A3E"/></g>`,
    eggbit: (x, y, r) => `<g ${T(x, y, r)}><path d="M-5,-2.5L3,-4.5L6,1.5L-1,4.5Z" fill="#F7D04A" stroke="#E3B52C" stroke-width=".8" stroke-linejoin="round"/></g>`,
  };

  const BEDS = {
    rice: ['#FBF7EC', '#FFFFFF'], greenRice: ['#86B94C', '#BCDD8C'], friedRice: ['#E3AC5F', '#F5D399'],
    stew: ['#C86A30', '#E59358'], yellowSauce: ['#EEBB34', '#F7D66E'], orangeStew: ['#F1A23A', '#F8C374'],
    broth: ['#F3C35E', '#F9DE95'], porridge: ['#EAD9B8', '#F5EBD5'], omelet: ['#F6C944', '#FBE07F'], lentils: ['#8E5F37', '#B88656'],
    noodles: ['#D24A2C', '#E8775A'], ocopa: ['#BFB84A', '#DCD67B'], quinoa: ['#EBDDB6', '#F6EDD3'], salad: ['#BFDC95', '#DDEFC2'],
  };

  window.foodArt = function (recipe, opts = {}) {
    const a = recipe.art, rand = rng(recipe.id);
    const cx = 100, cy = 104, side = a.side ? [128, 82, 27] : null;
    let s = `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustración de ${recipe.t}" ${opts.cls ? `class="${opts.cls}"` : ''}>`;
    s += `<rect width="200" height="200" fill="${a.bg}"/>`;
    // confeti suave de fondo
    for (let i = 0; i < 14; i++) s += `<circle cx="${f(rand() * 200)}" cy="${f(rand() * 200)}" r="${f(2 + rand() * 4)}" fill="#FFFFFF" opacity=".45"/>`;
    // sombra + plato o bowl
    s += `<ellipse cx="${cx + 4}" cy="${cy + 8}" rx="86" ry="84" fill="#1A211C" opacity=".08"/>`;
    if (a.bowl) {
      s += `<circle cx="${cx}" cy="${cy}" r="84" fill="#FFFFFF"/><circle cx="${cx}" cy="${cy}" r="80" fill="none" stroke="#F0B44B" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="70" fill="#E9EEE9"/>`;
    } else {
      s += `<circle cx="${cx}" cy="${cy}" r="84" fill="#FFFFFF"/><circle cx="${cx}" cy="${cy}" r="72" fill="#F6F7F2"/><circle cx="${cx}" cy="${cy}" r="78" fill="none" stroke="#E7ECE6" stroke-width="1.5"/>`;
    }
    const bed = BEDS[a.bed];
    if (bed) {
      const r = a.bowl ? 64 : 58;
      s += blob(cx, cy, r, rand, bed[0]);
      s += blob(cx - 8, cy - 10, r * 0.55, rand, bed[1], 'opacity=".55"');
      if (a.bed === 'greenRice' || a.bed === 'friedRice' || a.bed === 'rice') s += grains(rand, cx, cy, r - 6, 90, bed[1], side);
      if (a.bed === 'salad') s += scatter(rand, cx, cy, 50, 14).map(([x, y, r]) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0,0C-5,-8 4,-15 12,-12C10,-4 5,1 0,0Z" fill="${rand() > .5 ? '#7FB24A' : '#A5CC6B'}" opacity=".9"/>`).join('');
      if (a.bed === 'quinoa') s += scatter(rand, cx, cy, 52, 140).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4" fill="#D9C38E"/>`).join('');
      if (a.bed === 'lentils') s += scatter(rand, cx, cy, 52, 130, side).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="${rand() > .5 ? '#6E4526' : '#B88656'}"/>`).join('');
      if (a.bed === 'broth') s += scatter(rand, cx, cy, 52, 12).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${f(1.5 + rand() * 3)}" fill="#FCEBB8" opacity=".9"/>`).join('');
      if (a.bed === 'omelet') s += scatter(rand, cx, cy, 50, 10).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${f(2 + rand() * 3)}" fill="#E0A42A" opacity=".55"/>`).join('');
      if (a.bed === 'noodles') {
        for (let i = 0; i < 16; i++) {
          const [x, y] = scatter(rand, cx, cy, 40, 1)[0];
          s += `<path d="M${x - 18},${y}C${x - 10},${y - 12} ${x},${y + 12} ${x + 8},${y}S${x + 20},${y - 8} ${x + 24},${y + 2}" stroke="#F5D57E" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;
        }
      }
    }
    if (side) {
      s += blob(side[0], side[1], side[2], rand, '#FFFFFF', 'stroke="#ECE6D3" stroke-width="1.2"');
      s += grains(rand, side[0], side[1], side[2] - 4, 34, '#EFE7D0');
    }
    for (const [k, n] of Object.entries(a.items)) {
      for (const [x, y, r] of scatter(rand, cx, cy, a.bowl ? 46 : 41, n, side ? [side[0], side[1], side[2] + 6] : null)) s += (ITEM[k] ? ITEM[k](x, y, r) : '');
    }
    // vapor
    if (!opts.noSteam && a.bed !== 'salad') {
      s += `<g fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" opacity=".85"><path d="M150,40c-6,-6 6,-10 0,-17"/><path d="M162,46c-6,-6 6,-10 0,-17"/><path d="M174,40c-6,-6 6,-10 0,-17"/></g>`;
    }
    return s + '</svg>';
  };

  window.appIconSvg = `<svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><rect width="512" height="512" rx="112" fill="#1B7A43"/><circle cx="256" cy="268" r="168" fill="#FFFFFF" opacity=".12"/><g transform="translate(116 116) scale(11.6)" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></g></svg>`;
})();
