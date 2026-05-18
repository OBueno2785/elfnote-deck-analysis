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
  'Línea 1': {
    sub: 'Board final going first — Fortuna + Regina + Return Zero',
    m:   [null, 'Elfnote Fortuna', 'Elfnote Regina', null, 'Arms of Genex Return Zero'],
    s:   ['Elfnotes: Welcome Home', 'Elfnotes: Rhapsodia of Madness', null, null, null],
    gy:  ['The Bystial Aluber', 'Elfnote Lucina'],
    ban: [],
    hand:['Ash Blossom & Joyous Spring', 'Hop Ear Squadron'],
    note:'Return Zero (Lv10): Aluber (Lv4, DARK Tuner) + Lucina (Lv6) = 10 ✓ · Regina en CMMZ indestructible (Welcome Home) · Rhapsodia: solo ataques al CMMZ · Fortuna: retorna S/T rival · 3 monstruos en campo'
  },
  'Línea 2': {
    sub: 'Board final — Librarian (Lv5) + Tinia + Regina',
    m:   ['T.G. Hyper Librarian', 'Elfnote Tinia', 'Elfnote Regina', null, null],
    s:   ['Elfnotes: Welcome Home', null, null, null, null],
    gy:  ['Elfnote Power Patron', 'Medius the Pure'],
    ban: [],
    hand:['Hop Ear Squadron', 'Ghost Belle & Haunted Mansion'],
    note:'Librarian (Lv5): NS Medius (Lv4) → Medius SS Power Patron (Lv1 FIRE Tuner) → Power Patron + Medius = Lv5 ✓ · Tinia y Regina SS independientes · 3 monstruos en campo · Librarian: draw por Synchro futuro'
  },
  'Línea 3': {
    sub: 'Board final — Strelitzia + Dark Dragon Ecclesia + Fortuna',
    m:   ['Ecclesia and the Dark Dragon', null, 'Elfnote Seraphim Strelitzia', null, 'Elfnote Fortuna'],
    s:   ['Elfnotes: Welcome Home', null, null, null, null],
    gy:  ['Elfnote Power Patron', 'Elfnote Tinia', 'Fallen of the White Dragon', 'Incredible Ecclesia, the Virtuous'],
    ban: ['Medius the Pure'],
    hand:[],
    note:'Strelitzia (Lv7): Power Patron (Lv1 FIRE Tuner) + Tinia (Lv6) = 7 ✓ · Dark Dragon Ecclesia (Lv8): Ecclesia (Lv4 LIGHT Tuner) + White Dragon (Lv4) = 8 ✓ · Strelitzia 3000 ATK (CMMZ, indestructible) · Fortuna: retorna S/T rival · 3 monstruos en campo'
  },
  'Línea 4': {
    sub: 'Board final — Librarian + Tinia + PSY-Omega (3 Synchros)',
    m:   ['T.G. Hyper Librarian', 'Elfnote Tinia', 'PSY-Framelord Omega', null, null],
    s:   [null, null, null, null, null],
    gy:  ['Elfnote Power Patron', 'Medius the Pure', 'Fallen of the White Dragon', 'Mirrorjade the Iceblade Dragon'],
    ban: [],
    hand:['Incredible Ecclesia, the Virtuous'],
    note:'Librarian (Lv5): NS Medius → Medius SS Power Patron → Power Patron (Lv1) + Medius (Lv4) = 5 ✓ · PSY-Omega (Lv8): Ecclesia (Lv4 LIGHT Tuner, SS via White Dragon) + White Dragon (Lv4) = 8 ✓ · Librarian dibuja 1 por Omega · Mirrorjade GY banishea End Phase · Ecclesia recuperada a mano'
  },
  'Línea 5': {
    sub: 'Board final — Librarian + Tinia + Accel Stardust (3 Synchros)',
    m:   ['T.G. Hyper Librarian', 'Elfnote Tinia', 'Accel Synchro Stardust Dragon', null, null],
    s:   ['Elfnotes: Welcome Home', 'Elfnotes: Rhapsodia of Madness', null, null, null],
    gy:  ['Elfnote Power Patron', 'Medius the Pure', 'Hop Ear Squadron', 'Elfnote Regina'],
    ban: [],
    hand:[],
    note:'Librarian (Lv5): Power Patron (Lv1) + Medius (Lv4) = 5 ✓ · Accel Stardust (Lv8): Hop Ear (Lv2 WIND Tuner) + Regina (Lv6) = 8 ✓ [genérico: 1 Tuner + 1+ no-Tuner] · Tinia SS independiente · QE opcional de Accel Stardust: SS Hop Ear del GY'
  },
  'Línea 6': {
    sub: 'Board final — Crystal Wing + Librarian (2 Synchros)',
    m:   [null, 'Crystal Wing Synchro Dragon', 'T.G. Hyper Librarian', null, null],
    s:   [null, null, null, null, null],
    gy:  ['Elfnote Seraphim Strelitzia', 'Elfnote Power Patron', 'Hop Ear Squadron', 'Elfnote Regina'],
    ban: [],
    hand:['Ghost Belle & Haunted Mansion'],
    note:'Librarian (Lv5): turno rival — Strelitzia QE → SS Regina del GY → reduce niveles → Hop Ear (Lv2) + Regina (Lv3 reducida) = Lv5 ✓ · Crystal Wing (Lv8): Power Patron (Lv1 Tuner) + Strelitzia (Lv7 Synchro no-Tuner) = 8 ✓ · Crystal Wing niega efecto monstruo/turno'
  },
  'Línea 7': {
    sub: 'Board final — Librarian + Satellite Warrior (Lv10)',
    m:   ['T.G. Hyper Librarian', null, 'Satellite Warrior', null, null],
    s:   [null, null, null, null, null],
    gy:  ['Elfnote Power Patron', 'Medius the Pure', 'Accel Synchro Stardust Dragon', 'Stardust Dragon', 'Hop Ear Squadron'],
    ban: [],
    hand:[],
    note:'Librarian (Lv5): Power Patron (Lv1) + Medius (Lv4) = 5 ✓ · Satellite Warrior (Lv10): Accel Stardust tributa → SS Stardust Dragon (Lv8 Synchro) → Hop Ear (Lv2 Tuner) + Stardust Dragon (Lv8 Synchro no-Tuner) = 10 ✓ · Satellite SS destruye cartas rival = N.° Synchros en GY'
  },
  'Línea 8': {
    sub: 'Board final — Librarian + Crystal Wing (2 Synchros)',
    m:   ['T.G. Hyper Librarian', null, 'Crystal Wing Synchro Dragon', null, null],
    s:   [null, null, null, null, null],
    gy:  ['Elfnote Power Patron', 'Elfnote Tinia', 'Elfnote Seraphim Strelitzia'],
    ban: [],
    hand:['Elfnote Regina'],
    note:'Strelitzia (Lv7): Power Patron #1 (Lv1) + Tinia (Lv6) = 7 ✓ · Crystal Wing (Lv8): Power Patron #2 (Lv1 Tuner) + Strelitzia (Lv7 Synchro no-Tuner) = 8 ✓ · Librarian (Lv5): Power Patron #3 + Medius (Lv4) = 5 ✓ · Usa 3 copias Power Patron · Crystal Wing niega efecto monstruo/turno'
  },
  'Línea 9': {
    sub: 'Board final — Tinia + Strelitzia + Return Zero (3 monstruos)',
    m:   ['Elfnote Tinia', null, 'Elfnote Seraphim Strelitzia', null, 'Arms of Genex Return Zero'],
    s:   ['Elfnotes: Welcome Home', null, null, null, null],
    gy:  ['The Bystial Aluber', 'Elfnote Lucina', 'Elfnote Power Patron', 'Elfnote Regina'],
    ban: [],
    hand:[],
    note:'Return Zero (Lv10): Aluber (Lv4, DARK Tuner) + Lucina (Lv6) = 10 ✓ · Strelitzia (Lv7): Power Patron (Lv1 FIRE Tuner) + Regina (Lv6) = 7 ✓ · Strelitzia 3000 ATK (CMMZ, indestructible) · Return Zero niega efectos banisheando mismo Atributo GY · Tinia banishea mano rival'
  },
  'Línea 10': {
    sub: 'Board final — Librarian + Tinia + Shooting Riser Lv7→Lv3',
    m:   ['T.G. Hyper Librarian', 'Elfnote Tinia', 'Shooting Riser Dragon', null, null],
    s:   [null, null, null, null, null],
    gy:  ['Elfnote Power Patron', 'Medius the Pure', 'Elfnote Lucina'],
    ban: [],
    hand:['Elfnote Power Patron'],
    note:'Librarian (Lv5): Power Patron #1 (Lv1) + Medius (Lv4) = 5 ✓ · Shooting Riser (Lv7): Power Patron #2 (Lv1) + Lucina (Lv6) = 7 ✓ → Riser envía carta al GY → reduce su nivel a Lv3 (LIGHT Synchro Tuner) · QE turno rival: Riser (Lv3) + Elfnote (Lv6) = VW Kyubi (Lv9) · Power Patron #3 en mano'
  },
  'Board Final Ideal': {
    sub: 'Board ideal going first — 3 Synchros + 5 disrupciones activas',
    m:   ['PSY-Framelord Omega', null, 'Elfnote Seraphim Strelitzia', null, 'Arms of Genex Return Zero'],
    s:   ['Elfnotes: Welcome Home', 'Elfnotes: Rhapsodia of Madness', null, null, null],
    gy:  ['Incredible Ecclesia, the Virtuous', 'Fallen of the White Dragon', 'Mirrorjade the Iceblade Dragon', 'Elfnote Power Patron', 'Elfnote Lucina'],
    ban: [],
    hand:['Hop Ear Squadron', 'Ash Blossom & Joyous Spring'],
    note:'PSY-Omega (Lv8): Ecclesia (Lv4 Tuner) + White Dragon (Lv4) = 8 ✓ · Strelitzia (Lv7): Power Patron (Lv1) + Tinia (Lv6) = 7 ✓ · Return Zero (Lv10): Aluber (Lv4 DARK Tuner) + Lucina (Lv6) = 10 ✓ · Mirrorjade GY banishea End Phase · Hop Ear: Synchro adicional turno rival · Welcome Home + Rhapsodia activos'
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
  return parts.map(part => {
    for (const [key, board] of Object.entries(BOARDS)) {
      // Escape special regex chars in key
      const safeKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      // Match h3 containing the key but not followed by an extra digit (Línea 1 ≠ Línea 10)
      if (new RegExp(`<h3>[^<]*${safeKey}(?!\\d)`, 'i').test(part)) {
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
<title>Elfnote Branded — Análisis Completo de Mazo</title>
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
