'use strict';

const puppeteer = require('puppeteer');
const { marked } = require('marked');
const fs = require('fs');
const https = require('https');
const path = require('path');

// ─── Config ───────────────────────────────────────────────────────────────────

const CARD_BACK = 'https://images.ygoprodeck.com/images/cards_small/back.jpg';
const API_URL   = 'https://db.ygoprodeck.com/api/v7/cardinfo.php';

// ─── End board definitions ────────────────────────────────────────────────────
// m: [M1, M2, CMMZ, M4, M5]   s: [S1, S2, S3, S4, S5]

const BOARDS = {
  'Combo A': {
    sub: 'Board estándar (3 cartas) — Strelitzia + Lucina revivida via QE',
    m:   ['Elfnote Tinia', null, 'Elfnote Seraphim Strelitzia', 'Elfnote Fortuna', 'Elfnote Lucina'],
    s:   ['Elfnotes: Welcome Home', 'Elfnotes: Rhapsodia of Madness', null, null, null],
    gy:  ['Elfnote Regina', 'Elfnote Tinia', 'Elfnote Power Patron'],
    ban: [],
    hand:['Ash Blossom & Joyous Spring', 'Elfnote Lucina'],
    note:'Strelitzia (Lv7) = Power Patron (Lv1 FIRE Tuner) + Tinia (Lv6) = 7 ✓ · Strelitzia QE: SS Lucina (Lv6 Elfnote) del GY a M5 (skip reducir Lvl) · Power Patron mat trigger: add Lucina 2nd · 3 disrupciones board: Lucina QE (bounce Lv6-), Tinia QE (banish hand), Fortuna QE (bounce S/T) + Welcome Home protect.'
  },
  'Combo B': {
    sub: 'Combo A + Hop Ear en mano para Quick Synchro turno rival',
    m:   ['Elfnote Tinia', null, 'Elfnote Seraphim Strelitzia', 'Elfnote Fortuna', 'Elfnote Lucina'],
    s:   ['Elfnotes: Welcome Home', 'Elfnotes: Rhapsodia of Madness', null, null, null],
    gy:  ['Elfnote Regina', 'Elfnote Tinia', 'Elfnote Power Patron'],
    ban: [],
    hand:['Hop Ear Squadron', 'Ash Blossom & Joyous Spring', 'Elfnote Lucina'],
    note:'Mismo end board que Combo A + Hop Ear en mano · Hop Ear QE turno rival: target Strelitzia (Lv7 Synchro) → Synchro Lv9 = Shenshen (banish-instead-of-GY) · Alt: target Lucina/Tinia/Fortuna (Lv6) → Lv8 (Stardust/PSY-Omega) · Si Stardust ya en GY: Hop Ear + Stardust (8 Synchro) = 10 → Satellite Warrior. Total: 6-7 interacciones.'
  },
  'Combo C': {
    sub: 'Ruta α — Máxima disrupción (7 interacciones)',
    m:   ['Elfnote Tinia', null, 'Elfnote Seraphim Strelitzia', 'Elfnote Fortuna', 'Elfnote Lucina'],
    s:   ['Elfnotes: Welcome Home', 'Elfnotes: Rhapsodia of Madness', null, null, null],
    gy:  ['Elfnote Regina', 'Elfnote Tinia', 'Elfnote Power Patron'],
    ban: [],
    hand:['Hop Ear Squadron', 'Effect Veiler'],
    note:'Idéntico a Combo A pero con Hop Ear + Effect Veiler en mano · 3 Elfnote QE board (Lucina + Tinia + Fortuna) + Hop Ear Synchro + Effect Veiler (negate monstro) + Welcome Home protect = 7 interacciones · ALTERNATIVA Ruta γ: Strelitzia QE → SS Power Patron del GY → Synchro Accel Synchro Stardust → Shenshen (anti-revival rival).'
  },
  'Combo D': {
    sub: 'Branded reactivo — Going 2nd Mirrorjade (Albaz + rival mat)',
    m:   ['Fallen of the White Dragon', null, 'Mirrorjade the Iceblade Dragon', null, null],
    s:   ['Elfnotes: Welcome Home', null, null, null, null],
    gy:  ['The Dragon that Devours the Dogma', 'Fallen of Albaz', 'Incredible Ecclesia, the Virtuous'],
    ban: [],
    hand:['Elfnote Tinia', 'Elfnote Power Patron', 'Hop Ear Squadron'],
    note:'⚠ Albaz NS/SS Fusion: NO puede usar otros monstros tuyos como material, solo rival + Albaz mismo. Going 2nd: White Dragon (mano) → send Dogma → SS White Dragon (restricción Lv8 only) · White Dragon trigger SS Ecclesia · Ecclesia QE: tribute → SS Albaz del Deck · Albaz Fusion: Mirrorjade = Albaz + rival Synchro/Fusion/Xyz/Link consumido como material.'
  },
  'Combo E': {
    sub: 'Going 2nd — Illusion Gate + Mirrorjade hijack',
    m:   [null, null, 'Mirrorjade the Iceblade Dragon', null, 'Fallen of Albaz'],
    s:   [null, null, null, null, null],
    gy:  ['Fallen of Albaz', 'Elfnote Seraphim Strelitzia'],
    ban: ['Illusion Gate'],
    hand:['Nibiru, the Primal Being', 'Called by the Grave'],
    note:'Illusion Gate: paga half LP → destruye monstros rival, luego SS 1 monstro de su GY (cualquier condición) · Si Strelitzia ya en campo (Synchro) o monstro Synchro robado, Fusion Summon Mirrorjade con Albaz + Synchro · Nibiru reservado para próximo combo si vuelve a sobre-combear · Going 2nd: respuesta al board rival.'
  },
  'Combo F': {
    sub: 'Medius engine — Strelitzia + Librarian sin Power Patron en mano',
    m:   [null, null, 'Elfnote Seraphim Strelitzia', 'Elfnote Fortuna', 'T.G. Hyper Librarian'],
    s:   ['Elfnotes: Welcome Home', 'Elfnotes: Rhapsodia of Madness', null, null, null],
    gy:  ['Elfnote Tinia', 'Elfnote Lucina', 'Elfnote Regina', 'Medius the Pure', 'Elfnote Power Patron'],
    ban: [],
    hand:['Hop Ear Squadron', 'Elfnote Lucina'],
    note:'NS Medius (Lv4 DARK Fairy) → SS Power Patron del Deck · Sub-secuencia base (SS Regina, Tinia trigger, Welcome Home, Fortuna trigger Rhapsodia) · Synchro Strelitzia (Power Patron + Tinia = 7) · Strelitzia QE: SS Power Patron del GY · Synchro Librarian (Power Patron revivido + Medius = 5) · Librarian +1 draw por cada Synchro futuro (mío o rival).'
  },
  'Combo G': {
    sub: 'Theorealize 1.5-carta EXTENDIDO — Strelitzia + Librarian + 95% consistencia',
    m:   [null, null, 'Elfnote Seraphim Strelitzia', 'Elfnote Fortuna', 'Elfnote Lucina'],
    s:   ['Elfnotes: Welcome Home', 'Elfnotes: Rhapsodia of Madness', null, null, null],
    gy:  ['Elfnote Tinia', 'Elfnote Tinia', 'Elfnote Power Patron', 'T.G. Hyper Librarian'],
    ban: ['Theorealize', 'Medius the Pure'],
    hand:['Hop Ear Squadron'],
    note:'1) Theorealize: send Medius del Deck al GY · 2) Medius GY: shuffle Ash al Deck → SS Medius (banished cuando deja) · 3) Medius SS Power Patron del Deck · 4) Synchro Librarian (Lv5) · 5) Power Patron search add Tinia 2nd · 6) SS Tinia 1st al CENTER + place Welcome Home · 7) Welcome Home: send Lucina → SS Fortuna DEF + Rhapsodia placed · 8) Rhapsodia: send Tinia 2nd → SS Power Patron del GY · 9) Synchro Strelitzia (Power Patron + Tinia center = 7) · 10) Strelitzia QE: SS Lucina del GY. Total 2 cartas iniciales relevantes (Theorealize + 1 monstro = 95% prob).'
  },
  'Combo H': {
    sub: 'Going 2nd — Accel chain + Satellite Warrior (5 Synchros, mass destroy)',
    m:   ['Elfnote Tinia', null, 'Virtual World Kyubi - Shenshen', 'Elfnote Fortuna', 'Satellite Warrior'],
    s:   ['Elfnotes: Welcome Home', 'Elfnotes: Rhapsodia of Madness', null, null, null],
    gy:  ['Elfnote Seraphim Strelitzia', 'Stardust Dragon', 'Accel Synchro Stardust Dragon', 'Elfnote Power Patron', 'Hop Ear Squadron'],
    ban: [],
    hand:[],
    note:'Sub-secuencia base Strelitzia → Strelitzia QE SS Power Patron GY → Synchro Accel (Power Patron + Strelitzia = 8) → Accel SS revive Power Patron 2nd · Accel QE: tribute → SS Stardust + inmediato Synchro Shenshen (Power Patron + Stardust = 9) · OPP TURN: Hop Ear target Stardust en GY... no, Stardust en GY no callable. ALT: Hop Ear QE turno rival target monstro en campo → Synchro Satellite Warrior (Hop Ear + Stardust restantes = 10) destruye 3 opp cards + ATK 5500. Total 5 Synchros.'
  }
};

// ─── API ─────────────────────────────────────────────────────────────────────

const cardCache = new Map();

function fetchCard(name) {
  if (!name || cardCache.has(name)) return Promise.resolve(cardCache.get(name) ?? null);
  return new Promise(resolve => {
    const url = `${API_URL}?name=${encodeURIComponent(name)}`;
    const req = https.get(url, res => {
      let body = '';
      res.on('data', c => body += c);
      res.on('end', () => {
        try { const c = JSON.parse(body).data?.[0] ?? null; cardCache.set(name, c); resolve(c); }
        catch { cardCache.set(name, null); resolve(null); }
      });
    });
    req.on('error', () => { cardCache.set(name, null); resolve(null); });
    req.setTimeout(9000, () => { req.destroy(); cardCache.set(name, null); resolve(null); });
  });
}

async function fetchAllCards() {
  const names = new Set();
  const skip = n => !n || n.startsWith('(') || n.startsWith('+') || n.startsWith('Normal') || n.startsWith('Handtrap') || n.startsWith('Elfnote carta');
  for (const b of Object.values(BOARDS))
    [...b.m, ...b.s, ...b.gy, ...b.ban, ...b.hand].filter(n => !skip(n)).forEach(n => names.add(n));

  const arr = [...names];
  for (let i = 0; i < arr.length; i += 5) {
    process.stdout.write(`  [${i+1}-${Math.min(i+5,arr.length)}/${arr.length}] ${arr.slice(i,i+5).join(', ')}\n`);
    await Promise.all(arr.slice(i, i + 5).map(fetchCard));
    if (i + 5 < arr.length) await new Promise(r => setTimeout(r, 300));
  }
  const found = [...cardCache.values()].filter(Boolean).length;
  console.log(`  OK: ${found}/${cardCache.size} cartas con imagen`);
}

function imgUrl(name) {
  const c = cardCache.get(name);
  return c ? `https://images.ygoprodeck.com/images/cards_small/${c.id}.jpg` : CARD_BACK;
}

// ─── HTML builders ────────────────────────────────────────────────────────────

function zoneHTML(name, label, isCMMZ) {
  const cls = ['fz', isCMMZ ? 'cmmz' : null, !name ? 'empty' : null].filter(Boolean).join(' ');
  const img = name
    ? `<img src="${imgUrl(name)}" alt="${name}" title="${name}" class="card-img">`
    : '';
  return `<div class="${cls}">${img}<span class="zlbl">${label}</span></div>`;
}

const SKIP_MINI = ['(', '+', 'Normal Summon', 'Handtrap', 'Elfnote carta'];
function miniHTML(name) {
  if (!name || SKIP_MINI.some(p => name.startsWith(p)))
    return `<div class="mini ph"><span>${name || ''}</span></div>`;
  const short = name
    .replace(/^(Elfnotes?: |The Dragon that Devours |Incredible |Fallen of the |The Fallen & |Mulcharmy |Ghost Belle & |Ash Blossom & )/, '')
    .replace(/^(Elfnote |The Bystial |Fallen of )/, '');
  return `<div class="mini" title="${name}">
    <img src="${imgUrl(name)}" alt="${name}" class="mimg">
    <span class="mlbl">${short}</span>
  </div>`;
}

function buildBoardHTML(key, b) {
  const [m1,m2,cm,m4,m5] = b.m;
  const [s1,s2,s3,s4,s5] = b.s;
  const hasSupport = b.gy.length || b.ban.length || b.hand.length;
  return `
<div class="board">
  <div class="bhdr">
    <div class="bttl">${key}</div>
    <div class="bsub">${b.sub}</div>
  </div>
  <div class="field">
    <div class="frow">
      <div class="rlbl">Monstruos</div>
      <div class="zones">
        ${zoneHTML(m1,'M1',false)}${zoneHTML(m2,'M2',false)}${zoneHTML(cm,'CMMZ',true)}${zoneHTML(m4,'M4',false)}${zoneHTML(m5,'M5',false)}
      </div>
    </div>
    <div class="frow">
      <div class="rlbl">S / T</div>
      <div class="zones">
        ${zoneHTML(s1,'S1',false)}${zoneHTML(s2,'S2',false)}${zoneHTML(s3,'S3',false)}${zoneHTML(s4,'S4',false)}${zoneHTML(s5,'S5',false)}
      </div>
    </div>
  </div>
  ${hasSupport ? `<div class="srow">
    ${b.gy.length  ? `<div class="sg"><div class="sglbl">⚰ GY</div><div class="sgc">${b.gy.map(miniHTML).join('')}</div></div>` : ''}
    ${b.ban.length ? `<div class="sg"><div class="sglbl">☠ Banisheado</div><div class="sgc">${b.ban.map(miniHTML).join('')}</div></div>` : ''}
    ${b.hand.length? `<div class="sg"><div class="sglbl">✋ Mano</div><div class="sgc">${b.hand.map(miniHTML).join('')}</div></div>` : ''}
  </div>` : ''}
  <div class="bnote">${b.note}</div>
</div>`;
}

// ─── CSS ─────────────────────────────────────────────────────────────────────

const CSS = `
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: 'Segoe UI', Arial, sans-serif;
  max-width: 960px; margin: 0 auto;
  padding: 2rem 2.5rem;
  color: #1a1a1a; font-size: 13px; line-height: 1.6;
}
h1 { font-size: 22px; color: #1a2744; border-bottom: 3px solid #2e6da4; padding-bottom: .6rem; margin-bottom: 1.2rem; }
h2 { font-size: 17px; color: #1a2744; border-bottom: 1px solid #b0bec5; padding-bottom: .3rem; margin-top: 2.2rem; margin-bottom: .8rem; }
h3 { font-size: 14px; color: #2e4a6a; margin-top: 1.4rem; margin-bottom: .5rem; }
h4 { font-size: 13px; color: #455a70; margin-top: 1rem; margin-bottom: .4rem; }
p  { margin-bottom: .7rem; }
ul, ol { margin: .5rem 0 .7rem 1.6rem; }
li { margin-bottom: .25rem; }
table { border-collapse: collapse; width: 100%; margin: .8rem 0 1.2rem; font-size: 12px; }
th { background: #1a2744; color: #fff; padding: 7px 10px; text-align: left; font-weight: 600; }
td { padding: 5px 10px; border: 1px solid #d0d7de; vertical-align: top; }
tr:nth-child(even) td { background: #f4f7fb; }
code { background: #eef1f5; padding: 1px 5px; border-radius: 3px; font-family: Consolas, monospace; font-size: 11.5px; color: #c0392b; }
pre  { background: #1e2a3a; color: #cdd7e4; padding: 1rem 1.2rem; border-radius: 5px; margin: .8rem 0; overflow-x: auto; font-size: 11.5px; line-height: 1.55; }
pre code { background: none; color: inherit; padding: 0; }
blockquote { border-left: 4px solid #2e6da4; margin: .8rem 0; padding: .5rem 1rem; background: #eaf3fb; color: #1a3a5c; border-radius: 0 4px 4px 0; }
blockquote p { margin-bottom: 0; }
strong { color: #1a2744; }
em     { color: #555; }
hr     { border: none; border-top: 1px solid #d0d7de; margin: 1.8rem 0; }
a      { color: #2e6da4; text-decoration: none; }

/* ── Board section ──────────────────────────────────── */
.board {
  border: 2px solid #2e6da4;
  border-radius: 8px;
  margin: 1.5rem 0 0.5rem;
  overflow: hidden;
  page-break-inside: avoid;
  break-inside: avoid;
}
.bhdr {
  background: #1a2744;
  padding: .55rem 1rem;
  display: flex;
  align-items: baseline;
  gap: .8rem;
}
.bttl { color: #f0c040; font-weight: 700; font-size: 13px; white-space: nowrap; }
.bsub { color: #8ab0d0; font-size: 11px; }

/* Field */
.field {
  background: #0e2318;
  padding: .6rem .8rem .4rem;
  display: flex;
  flex-direction: column;
  gap: .35rem;
}
.frow  { display: flex; align-items: center; gap: .5rem; }
.rlbl  { width: 62px; font-size: 9px; color: #4a7a5a; text-align: right; flex-shrink: 0; letter-spacing: .02em; }
.zones { display: flex; gap: 5px; }

/* Zone */
.fz {
  width: 68px; height: 98px;
  border: 1px solid #1e4a2e;
  border-radius: 4px;
  background: #071a10;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  overflow: hidden;
  position: relative;
}
.fz.empty {
  background: rgba(255,255,255,.04);
  border: 1px dashed #1e4a2e;
}
.fz.cmmz {
  border: 2px solid #f0c040;
  background: #0e2010;
  box-shadow: 0 0 8px rgba(240,192,64,.3);
}
.card-img {
  width: 100%;
  height: 90px;
  object-fit: cover;
  object-position: top center;
  display: block;
}
.zlbl {
  font-size: 8px;
  font-weight: 600;
  color: #3a6a4a;
  background: rgba(0,0,0,.6);
  width: 100%;
  text-align: center;
  padding: 1px 0;
  letter-spacing: .05em;
  flex-shrink: 0;
}
.fz.cmmz .zlbl { color: #f0c040; }

/* Support row */
.srow {
  display: flex;
  gap: 1.5rem;
  padding: .55rem 1rem;
  background: #f7f9fc;
  border-top: 1px solid #dde3ea;
  flex-wrap: wrap;
  align-items: flex-start;
}
.sg     { display: flex; flex-direction: column; gap: .25rem; }
.sglbl  { font-size: 10px; font-weight: 700; color: #1a2744; }
.sgc    { display: flex; gap: 4px; flex-wrap: wrap; }
.mini   { display: flex; flex-direction: column; align-items: center; width: 48px; }
.mimg   { width: 48px; height: 70px; object-fit: cover; object-position: top; border-radius: 3px; border: 1px solid #c8d0da; display: block; }
.mlbl   { font-size: 7px; text-align: center; color: #3a4e64; margin-top: 2px; word-break: break-word; line-height: 1.1; max-width: 48px; }
.mini.ph {
  width: 48px; height: 70px;
  background: #e8eef5;
  border: 1px dashed #b0bec5;
  border-radius: 3px;
  display: flex; align-items: center; justify-content: center;
}
.mini.ph span { font-size: 7px; color: #7a8ea0; text-align: center; padding: 3px; }

/* Board note */
.bnote {
  background: #eaf3fb;
  border-top: 1px solid #d0dcea;
  padding: .4rem 1rem;
  font-size: 11px;
  color: #1a3a5c;
  font-style: italic;
  line-height: 1.5;
}

/* Print */
@page { margin: 15mm 12mm; }
@media print {
  body { max-width: 100%; padding: 0; font-size: 12px; }
  h2   { page-break-before: auto; }
  pre, table, blockquote, .board { page-break-inside: avoid; }
}
`;

// ─── Inject boards into HTML ──────────────────────────────────────────────────

function injectBoards(reportHTML) {
  // Split by <hr> — each combo section is separated by one
  const parts = reportHTML.split('<hr>');
  const injected = new Set();
  return parts.map(part => {
    for (const [key, board] of Object.entries(BOARDS)) {
      if (injected.has(key)) continue;
      // Escape special regex chars in key
      const safeKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      // Match h3 containing the key with word boundary (Combo A ≠ Combo AB)
      if (new RegExp(`<h3>[^<]*${safeKey}\\b`, 'i').test(part)) {
        injected.add(key);
        return part + buildBoardHTML(key, board);
      }
    }
    return part;
  }).join('<hr>');
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  if (!fs.existsSync('reporte.md')) { console.error('Error: reporte.md no encontrado'); process.exit(1); }

  console.log('Cargando imágenes de cartas via YGOPRODeck API...');
  await fetchAllCards();

  const md   = fs.readFileSync('reporte.md', 'utf8');
  const body = injectBoards(marked.parse(md));

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Elfnote — Análisis Completo del Mazo</title>
<style>${CSS}</style>
</head>
<body>
${body}
</body>
</html>`;

  fs.writeFileSync('reporte-visual.html', html, 'utf8');
  console.log('HTML intermedio: reporte-visual.html');

  console.log('Iniciando Puppeteer...');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();

  await page.setContent(html, { waitUntil: 'networkidle2', timeout: 90000 });

  console.log('Exportando PDF...');
  await page.pdf({
    path: 'reporte.pdf',
    format: 'A4',
    printBackground: true,
    margin: { top: '15mm', bottom: '15mm', left: '12mm', right: '12mm' }
  });

  await browser.close();
  console.log('✓ reporte.pdf generado');
}

main().catch(err => { console.error(err); process.exit(1); });
