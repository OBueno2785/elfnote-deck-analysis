'use strict';
const https = require('https');
const fs    = require('fs');

const CARD_NAMES = [
  // Main Deck
  'Elfnote Lucina',
  'Elfnote Tinia',
  'Elfnote Fortuna',
  'Elfnote Regina',
  'Medius the Pure',
  'The Golden Swordsoul',
  'The Bystial Aluber',
  'Fallen of Albaz',
  'Fallen of the White Dragon',
  'Incredible Ecclesia, the Virtuous',
  'Mulcharmy Fuwalos',
  'Ash Blossom & Joyous Spring',
  'Ghost Belle & Haunted Mansion',
  'Hop Ear Squadron',
  'Elfnote Power Patron',
  'Effect Veiler',
  'Theorealize',
  'The Fallen & The Virtuous',
  'Elfnotes: Welcome Home',
  'Elfnotes: Rhapsodia of Madness',
  // Extra Deck
  'Mirrorjade the Iceblade Dragon',
  'The Dragon that Devours the Dogma',
  'Chaos Angel',
  'Arms of Genex Return Zero',
  'Satellite Warrior',
  'Virtual World Kyubi - Shenshen',
  'Crystal Wing Synchro Dragon',
  'PSY-Framelord Omega',
  'Ecclesia and the Dark Dragon',
  'Accel Synchro Stardust Dragon',
  'Stardust Dragon',
  'Shooting Riser Dragon',
  'F.A. Dawn Dragster',
  'Elfnote Seraphim Strelitzia',
  'T.G. Hyper Librarian',
  // Side Deck
  'Vidolium the Unstable Power Patron of Unity',
  'Nibiru, the Primal Being',
  'Junoldo the Shadespirit Power Patron',
  'Chaos Archfiend',
  'Black Rose Dragon',
  'Prohibited Power Patron Portal - Terminus',
  'Illusion Gate',
  'Called by the Grave',
  'Solemn Judgment'
];

function fetchCard(name, useFuzzy = false) {
  return new Promise(resolve => {
    const param = useFuzzy ? 'fname' : 'name';
    const url = `https://db.ygoprodeck.com/api/v7/cardinfo.php?${param}=${encodeURIComponent(name)}`;
    const req = https.get(url, res => {
      let b = '';
      res.on('data', c => b += c);
      res.on('end', () => {
        try {
          const d = JSON.parse(b).data?.[0];
          if (d) resolve({
            queriedName: name,
            name: d.name, type: d.type, frameType: d.frameType,
            level: d.level, attribute: d.attribute, race: d.race,
            atk: d.atk, def: d.def, desc: d.desc, id: d.id,
            archetype: d.archetype,
            imgUrl: `https://images.ygoprodeck.com/images/cards_small/${d.id}.jpg`
          });
          else resolve({ name, error: 'not found' });
        } catch { resolve({ name, error: 'parse' }); }
      });
    });
    req.on('error', () => resolve({ name, error: 'net' }));
    req.setTimeout(9000, () => { req.destroy(); resolve({ name, error: 'timeout' }); });
  });
}

(async () => {
  const results = {};
  for (let i = 0; i < CARD_NAMES.length; i += 5) {
    const batch = CARD_NAMES.slice(i, i + 5);
    process.stdout.write(`  [${i+1}-${Math.min(i+5, CARD_NAMES.length)}/${CARD_NAMES.length}] ${batch.join(', ')}\n`);
    const data = await Promise.all(batch.map(n => fetchCard(n, false)));
    data.forEach(d => results[d.queriedName || d.name] = d);
    if (i + 5 < CARD_NAMES.length) await new Promise(r => setTimeout(r, 350));
  }

  // Retry no encontradas con fuzzy
  const missing = Object.entries(results).filter(([k,v]) => v.error).map(([k]) => k);
  if (missing.length) {
    console.log(`\nRetry fuzzy para: ${missing.join(', ')}`);
    for (const m of missing) {
      const d = await fetchCard(m, true);
      results[m] = d;
      await new Promise(r => setTimeout(r, 350));
    }
  }

  const found  = Object.values(results).filter(d => !d.error).length;
  const missed = Object.values(results).filter(d =>  d.error).map(d => d.queriedName || d.name);
  fs.writeFileSync('card-data.json', JSON.stringify(results, null, 2));
  console.log(`\nEncontradas: ${found}/${CARD_NAMES.length}`);
  if (missed.length) console.log(`No encontradas: ${missed.join(', ')}`);
})();
