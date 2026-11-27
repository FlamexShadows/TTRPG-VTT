import fs from 'node:fs';
import path from 'node:path';

const VAULT_MONSTERS = 'C:\\New Vault\\Monsters';
const OUT_JS = path.resolve('data/monsters-data.js');
const OUT_JSON = path.resolve('data/monsters.json');
const OUT_REPORT = path.resolve('monsters-report.txt');
const TOKENS_DIR = path.resolve('assets/tokens');

const tokenFiles = new Set(fs.existsSync(TOKENS_DIR) ? fs.readdirSync(TOKENS_DIR) : []);

function parseFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!m) return { fm: {}, body: text };
  const fm = {};
  let currentKey = null;
  for (const rawLine of m[1].split(/\r?\n/)) {
    const line = rawLine.trimEnd();
    if (!line.trim()) continue;
    const listM = line.match(/^\s*-\s+(.+)$/);
    if (listM && currentKey) {
      if (!Array.isArray(fm[currentKey])) fm[currentKey] = [];
      fm[currentKey].push(listM[1].trim());
      continue;
    }
    const kv = line.match(/^([A-Za-z0-9_]+)\s*:\s*(.*)$/);
    if (kv) {
      currentKey = kv[1];
      const val = kv[2].trim();
      fm[currentKey] = val === '' ? [] : val;
    }
  }
  return { fm, body: text.slice(m[0].length) };
}

function num(s, fallback = 0) {
  const m = String(s || '').match(/-?\d+/);
  return m ? parseInt(m[0], 10) : fallback;
}

function modOf(score) {
  return Math.max(-4, Math.floor((score - 8) / 2));
}

function parseKvSegments(lines) {
  const map = {};
  for (const ln of lines) {
    const clean = ln.replace(/\*\*/g, '').trim();
    if (!clean || clean.startsWith('|') || clean.startsWith('#') || clean.startsWith('!') || clean.startsWith('-')) continue;
    for (const part of clean.split(/\s*·\s*/)) {
      const m = part.match(/^([A-Za-z ]+?):\s*(.+)$/);
      if (m) map[m[1].trim().toLowerCase()] = m[2].trim();
    }
  }
  return map;
}

function parseSpeeds(raw) {
  const speeds = { walk: 5 };
  if (!raw) return speeds;
  const s = String(raw).trim();
  if (/^\d+$/.test(s)) {
    speeds.walk = parseInt(s, 10);
    return speeds;
  }
  const matches = [...s.matchAll(/(\d+)\s*(?:m|meters?)?\s*(Walk|Fly|Swim|Climb|Burrow)/gi)];
  if (matches.length) {
    speeds.walk = 0;
    for (const m of matches) speeds[m[2].toLowerCase()] = parseInt(m[1], 10);
    if (!speeds.walk) speeds.walk = speeds.fly || speeds.swim || 5;
  } else {
    speeds.walk = num(s, 5);
  }
  return speeds;
}

function parseResistList(raw) {
  if (!raw || /^none$/i.test(raw.trim())) return {};
  const out = {};
  for (const part of raw.split(',')) {
    const m1 = part.trim().match(/^([A-Za-z]+)\s+(\d+)$/);
    const m2 = part.trim().match(/^(\d+)\s+([A-Za-z]+)$/);
    if (m1) out[m1[1]] = parseInt(m1[2], 10);
    else if (m2) out[m2[2]] = parseInt(m2[1], 10);
  }
  return out;
}

function parseWordList(raw) {
  if (!raw || /^none$/i.test(raw.trim())) return [];
  return raw.split(',').map(x => x.trim()).filter(x => x && !/^none$/i.test(x));
}

function parseStats(body) {
  const stats = { str: 8, fin: 8, fort: 8, int: 8, wits: 8, cha: 8 };
  const keys = ['str', 'fin', 'fort', 'int', 'wits', 'cha'];
  const lines = body.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    if (/\|\s*Strength\s*\|\s*Finesse\s*\|/i.test(lines[i])) {
      for (let j = i + 1; j < Math.min(i + 5, lines.length); j++) {
        const row = lines[j].trim();
        if (!row.startsWith('|') || /^\|[\s-|]+\|$/.test(row)) continue;
        const cells = row.split('|').slice(1, -1).map(c => c.trim());
        if (cells.length >= 6 && /\d/.test(cells[0]) && !/^[+-]\d+$/.test(cells[0])) {
          keys.forEach((k, idx) => { stats[k] = num(cells[idx], 8); });
          return stats;
        }
      }
    }
  }
  return stats;
}

function parseActions(sectionLines) {
  const attacks = [];
  const actions = [];
  let cur = null;

  const flush = () => {
    if (!cur) return;
    const text = cur.lines.join('\n').trim();
    const atkM = text.match(/(?:Spell\s+)?Attack Modifier:\s*(?:1d20\s*)?([+-]\s*\d+)/i);
    const dmgM = text.match(/Attack Damage:\s*([^\n·]+)/i);
    const traitsM = text.match(/Traits:\s*([^\n]+)/i);
    const rangeM = text.match(/Range:\s*([^\n·]+)/i);
    const dcM = text.match(/DC\s+(\d+)\s+(Evasion|Resistance\s*\((?:Body|Mind)\)|Overpower)/i);

    if (atkM && dmgM) {
      let dmgExpr = dmgM[1].trim();
      let extra = [];
      const plusExtra = dmgExpr.split(/\s+plus\s+/i);
      const mainPart = plusExtra[0].trim();
      const dm = mainPart.match(/^(\d+d\d+(?:\s*[+-]\s*\d+)?|\d+)\s*([A-Za-z]+)?(.*)$/);
      const dice = dm ? dm[1].replace(/\s+/g, '') : mainPart;
      const dmgType = dm && dm[2] ? dm[2].trim() : 'Bludgeoning';
      for (let k = 1; k < plusExtra.length; k++) {
        const em = plusExtra[k].trim().match(/^(\d+d\d+(?:\s*[+-]\s*\d+)?)\s*([A-Za-z]+)?/);
        if (em) extra.push({ dice: em[1].replace(/\s+/g, ''), type: em[2] || dmgType });
      }
      let traitsRaw = traitsM ? traitsM[1].trim() : '';
      let magicBonus = 0;
      let magicTraits = [];
      const mgM = traitsRaw.match(/Magic\s*\+(\d+)\s*:\s*([^.]+)/i);
      if (mgM) {
        magicBonus = parseInt(mgM[1], 10);
        magicTraits = mgM[2].split(',').map(x => x.trim()).filter(Boolean);
        traitsRaw = traitsRaw.replace(mgM[0], '').replace(/\.\s*$/, '').trim();
      }
      const weaponTraits = traitsRaw.replace(/\.$/, '').split(',').map(x => x.trim()).filter(Boolean);
      const rangedTrait = weaponTraits.find(t => /^Ranged/i.test(t));
      const rangeFromTrait = rangedTrait && rangedTrait.match(/\((\d+)\)/);
      const rangeMeters = rangeM ? num(rangeM[1], 15) : rangeFromTrait ? parseInt(rangeFromTrait[1], 10) : (cur.headerRange || 1);
      const reachTrait = weaponTraits.find(t => /^Reach/i.test(t));
      let reach = 0;
      if (reachTrait) {
        if (/III/i.test(reachTrait)) reach = 3;
        else if (/II/i.test(reachTrait)) reach = 2;
        else reach = 1;
      }
      attacks.push({
        name: cur.name,
        ap: cur.ap,
        isSpell: /Spell Attack Modifier/i.test(text),
        atkMod: parseInt(atkM[1].replace(/\s+/g, ''), 10),
        dice,
        dmgType,
        extra,
        range: rangeMeters,
        ranged: !!(rangedTrait || rangeM || /Spell Attack/i.test(text) || rangeMeters > 5),
        reach,
        traits: weaponTraits,
        magicBonus,
        magicTraits,
        note: cur.note || ''
      });
    } else {
      actions.push({
        name: cur.name,
        ap: cur.ap,
        oncePerRound: /1\/round|once per round/i.test(cur.rawHeader + ' ' + text),
        dc: dcM ? parseInt(dcM[1], 10) : null,
        save: dcM ? dcM[2] : null,
        text: text.replace(/\n+/g, ' ').trim()
      });
    }
    cur = null;
  };

  for (const raw of sectionLines) {
    const ln = raw.trim();
    if (!ln || ln.startsWith('![')) continue;
    const h4 = ln.match(/^####\s+(.+)$/);
    const boldStart = ln.match(/^\*\*([^*]+)\*\*(.*)$/);
    if (h4 || (boldStart && !/^(Saves|Skills|Max Turns):/i.test(boldStart[1]))) {
      flush();
      const hdr = h4 ? h4[1] : (boldStart[1] + ' ' + boldStart[2]);
      const name = h4 ? h4[1].replace(/\s*\d+\s*AP.*$/i, '').replace(/\s*\([^)]*\)\s*/g, ' ').trim() : boldStart[1].trim();
      const apM = hdr.match(/(\d+)\s*AP/i);
      const rngM = hdr.match(/\((\d+)\s*m\)/i);
      cur = {
        name,
        ap: apM ? parseInt(apM[1], 10) : 3,
        headerRange: rngM ? parseInt(rngM[1], 10) : 1,
        rawHeader: hdr,
        lines: []
      };
      if (boldStart && boldStart[2]) {
        const rest = boldStart[2].replace(/^\s*(?:\([^)]*\))?\s*(?:\d+\s*AP)?\s*(?:\([^)]*\))?\s*[.:]?\s*/i, '').trim();
        if (rest) cur.lines.push(rest);
      }
    } else if (cur) {
      cur.lines.push(ln);
    }
  }
  flush();
  return { attacks, actions };
}

function parseAbilities(sectionLines) {
  const out = [];
  let cur = null;
  for (const raw of sectionLines) {
    const ln = raw.trim();
    if (!ln || ln.startsWith('![')) continue;
    const m = ln.match(/^\*\*([^*]+)\*\*\.?\s*(.*)$/);
    if (m) {
      if (cur) out.push(cur);
      const title = m[1].replace(/\.$/, '').trim();
      cur = {
        name: title.replace(/\s*\(reaction\)/i, '').trim(),
        isReaction: /\(reaction\)/i.test(title),
        text: m[2].trim()
      };
    } else if (cur) {
      cur.text = (cur.text + ' ' + ln).trim();
    }
  }
  if (cur) out.push(cur);
  return out;
}

const files = fs.readdirSync(VAULT_MONSTERS).filter(f => f.endsWith('.md') && !f.startsWith('AAA-') && !f.startsWith('Bestiary') && f !== 'Abilities.md');
const monsters = [];
const report = [];

for (const file of files.sort()) {
  const full = path.join(VAULT_MONSTERS, file);
  const raw = fs.readFileSync(full, 'utf8');
  const { fm, body } = parseFrontmatter(raw);
  if (fm.tags && Array.isArray(fm.tags) && !fm.tags.includes('monster')) continue;

  const lines = body.split(/\r?\n/);
  const h1 = lines.find(l => /^#\s+/.test(l));
  const rawName = h1 ? h1.replace(/^#\s+/, '').replace(/\s*\(TR\s*\d+\)\s*$/i, '').trim() : file.replace(/\.md$/, '');
  const kv = parseKvSegments(lines);

  const tier = String(fm.tier || 'elite').toLowerCase();
  const tr = num(fm.threat_rating || kv['threat rating'], 1);
  const size = fm.size || kv['size'] || 'Medium';
  const type = fm.creature_type || kv['creature type'] || 'Beast';
  const alignment = fm.alignment || kv['alignment'] || 'True Neutral';

  const stats = parseStats(body);
  const av = num(kv['armor value'], Math.max(modOf(stats.fort), modOf(stats.int), 0) * 10);
  const ac = num(kv['armor class'], 10 + modOf(stats.fort) + modOf(stats.fin) + Math.floor(tr / 2));
  const hpRaw = kv['health'] || '10';
  const hp = num(hpRaw, 10);
  const hpDiceM = String(hpRaw).match(/\(([^)]+)\)/);
  const speeds = parseSpeeds(kv['speed']);
  const senses = kv['senses'] || 'Normal Vision';
  const languages = kv['languages'] || 'None';
  const resistances = parseResistList(kv['resistances']);
  const vulnerabilities = parseWordList(kv['vulnerabilities']);
  const immunities = parseWordList(kv['immunities']);
  const condImmunities = parseWordList(kv['condition immunity']);

  // Saves
  const saves = {
    mind: modOf(stats.wits) + Math.floor(tr / 2),
    body: modOf(stats.fort) + Math.floor(tr / 2),
    evasion: modOf(stats.fin) + Math.floor(tr / 2)
  };
  const svM = body.match(/Resistance \(Mind\)\s*:?\s*([+-]?\d+)/i);
  const svB = body.match(/Resistance \(Body\)\s*:?\s*([+-]?\d+)/i);
  const svE = body.match(/Evasion\s*:?\s*([+-]?\d+)/i);
  if (svM) saves.mind = parseInt(svM[1], 10);
  if (svB) saves.body = parseInt(svB[1], 10);
  if (svE) saves.evasion = parseInt(svE[1], 10);

  // Max Turns
  const mtM = body.match(/\*\*Max Turns:\*\*\s*(\d+)/i);
  const maxTurns = mtM ? parseInt(mtM[1], 10) : (tier === 'solo' ? 2 : 1);

  // Skills
  const skills = {};
  const skSec = body.match(/\*\*Skills:\*\*\s*([^\n]+(?:\n\s*-\s+[^\n]+)*)/i);
  if (skSec) {
    for (const sm of skSec[1].matchAll(/([A-Za-z][A-Za-z ()]+?)\s+([+-]\d+)/g)) {
      skills[sm[1].trim()] = parseInt(sm[2], 10);
    }
  }

  // Sections
  const sections = {};
  let curSec = 'header';
  sections[curSec] = [];
  for (const ln of lines) {
    const hm = ln.match(/^#{2,3}\s+(.+)$/);
    if (hm) {
      curSec = hm[1].trim().toLowerCase();
      sections[curSec] = sections[curSec] || [];
    } else {
      sections[curSec].push(ln);
    }
  }

  const { attacks, actions } = parseActions(sections['actions'] || []);
  const abilities = parseAbilities(sections['abilities'] || []);
  const lore = (sections['monster lore'] || sections['lore'] || []).filter(l => !l.trim().startsWith('![')).join(' ').trim();

  // Spellcasting & Maneuvers
  const spLines = (sections['spellcasting'] || []).join('\n');
  let spells = null;
  if (spLines.trim()) {
    const manaM = spLines.match(/Mana:\s*(\d+)/i);
    const satkM = spLines.match(/Spell Attack Modifier:\s*([+-]?\d+)/i);
    const sdcM = spLines.match(/Spell Save DC:\s*(\d+)/i);
    const list = [];
    for (const ln of (sections['spellcasting'] || [])) {
      const lm = ln.match(/^(?:Minor|Adept|Major|Grand|-)\s*:?\s*(.+)$/i);
      if (lm && !/Mana:|Spell Attack|Spell Save/i.test(ln)) {
        list.push(...lm[1].split(',').map(x => x.trim()).filter(Boolean));
      }
    }
    spells = {
      mana: manaM ? parseInt(manaM[1], 10) : tr * 2 + Math.max(stats.int, stats.wits, stats.cha),
      atk: satkM ? parseInt(satkM[1], 10) : tr + Math.max(modOf(stats.int), modOf(stats.wits), modOf(stats.cha)),
      dc: sdcM ? parseInt(sdcM[1], 10) : 10 + Math.max(modOf(stats.int), modOf(stats.wits), modOf(stats.cha)) + Math.floor(tr / 2),
      list
    };
  }

  const mnLines = (sections['maneuvers'] || []).join('\n');
  let maneuvers = null;
  if (mnLines.trim()) {
    const staM = mnLines.match(/Stamina:\s*(\d+)/i);
    const matkM = mnLines.match(/Maneuver Attack Modifier:\s*([+-]?\d+)/i);
    const mdcM = mnLines.match(/Maneuver Save DC:\s*(\d+)/i);
    const list = [];
    for (const ln of (sections['maneuvers'] || [])) {
      const lm = ln.match(/^\s*-\s+(.+)$/);
      if (lm) list.push(...lm[1].split(',').map(x => x.trim()).filter(Boolean));
    }
    maneuvers = {
      stamina: staM ? parseInt(staM[1], 10) : tr * 2 + Math.max(stats.str, stats.fin, stats.fort),
      atk: matkM ? parseInt(matkM[1], 10) : tr + Math.max(modOf(stats.str), modOf(stats.fin), modOf(stats.fort)),
      dc: mdcM ? parseInt(mdcM[1], 10) : 10 + Math.max(modOf(stats.str), modOf(stats.fin), modOf(stats.fort)) + Math.floor(tr / 2),
      list
    };
  }

  const spriteName = `${rawName} 8x.png`;
  const sprite = tokenFiles.has(spriteName) ? `assets/tokens/${spriteName}` : null;
  if (!sprite) report.push(`MISSING SPRITE: ${rawName} (expected ${spriteName})`);
  if (!attacks.length && !actions.length) report.push(`NO PARSED ACTIONS: ${rawName}`);

  // Template audit
  const expAc = 10 + modOf(stats.fort) + modOf(stats.fin) + Math.floor(tr / 2);
  if (Math.abs(ac - expAc) > 2) report.push(`AC DIFF: ${rawName} has ${ac}, formula ${expAc}`);
  if (tier === 'solo' && maxTurns !== 2) report.push(`SOLO TURNS: ${rawName} has Max Turns ${maxTurns}`);

  monsters.push({
    id: rawName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    name: rawName,
    tier,
    tr,
    budget: tier === 'minion' ? tr * 0.5 : tier === 'solo' ? tr * 2 : tr,
    size,
    type,
    alignment,
    av,
    ac,
    hp,
    hpDice: hpDiceM ? hpDiceM[1] : null,
    speeds,
    senses,
    languages,
    stats,
    saves,
    skills,
    maxTurns,
    resistances,
    vulnerabilities,
    immunities,
    condImmunities,
    attacks,
    actions,
    abilities,
    spells,
    maneuvers,
    lore,
    sprite
  });
}

fs.writeFileSync(OUT_JS, `/* Generated from C:\\New Vault\\Monsters by tools/build_monsters.mjs */\nwindow.SPARKS_MONSTERS = ${JSON.stringify(monsters, null, 1)};\n`, 'utf8');
fs.writeFileSync(OUT_JSON, JSON.stringify(monsters, null, 1), 'utf8');
fs.writeFileSync(OUT_REPORT, `Sparks Monster Build Report\nMonsters parsed: ${monsters.length}\nIssues (${report.length}):\n` + report.join('\n') + '\n', 'utf8');
console.log(`Built ${monsters.length} monsters -> ${OUT_JS} (${report.length} audit notes)`);
