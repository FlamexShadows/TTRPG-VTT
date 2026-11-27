/* Sparks of Dynasty — Shared Pure Rules Engine
   Used by both the VTT and tests (and compatible with character-sheet.js).
   Zero DOM dependencies; works in Browser (window.SPARKS_RULES) and Node (module.exports). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(
      typeof window !== 'undefined' && window.SPARKS_DATA ? window.SPARKS_DATA : null,
      typeof window !== 'undefined' && window.SPARKS_SHOPS ? window.SPARKS_SHOPS : null
    );
  } else {
    root.SPARKS_RULES = factory(root.SPARKS_DATA, root.SPARKS_SHOPS);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (GLOBAL_DATA, GLOBAL_SHOPS) {
  'use strict';

  function createEngine(D, SHOPS) {
    if (!D) throw new Error('SPARKS_DATA is required to initialize sparks-rules.js');

    const STAT_KEYS = D.stats.map(s => s.key);
    const STAT = Object.fromEntries(D.stats.map(s => [s.key, s]));
    const CLASS_NAMES = Object.keys(D.classes);
    const RACE = Object.fromEntries(D.races.map(r => [r.name, r]));
    const WEAPON = Object.fromEntries(D.weapons.map(w => [w.name, w]));
    const ARMOR = Object.fromEntries(D.armor.map(a => [a.name, a]));
    const SHIELD = Object.fromEntries(D.shields.map(s => [s.name, s]));
    const SIZE = Object.fromEntries(D.sizes.map(s => [s.name, s]));
    const SKILL = Object.fromEntries(D.skills.map(s => [s.name, s]));
    const COND_DATA = Object.fromEntries(D.conditions.map(c => [c.name, c]));
    const SPELL_BY_NAME = {};
    D.spells.forEach(s => { SPELL_BY_NAME[s[0].toLowerCase()] = s; });
    const MAN_BY_NAME = {};
    D.maneuvers.forEach(m => { MAN_BY_NAME[m[0].toLowerCase()] = m; });
    const FEAT_BY_NAME = {};
    D.feats.forEach(f => { FEAT_BY_NAME[f[0].toLowerCase()] = f; });

    const SAVE_STAT = { mind: 'wits', body: 'fort', evasion: 'fin' };
    const SAVE_NAME = { mind: 'Resistance (Mind)', body: 'Resistance (Body)', evasion: 'Evasion' };
    const FRACTION = { Good: [1, 1], Average: [1, 2], Poor: [1, 3] };
    const STAT_WORD = { strength: 'str', finesse: 'fin', fortitude: 'fort', charisma: 'cha', wits: 'wits', intelligence: 'int', memory: 'mem' };
    const STAT_ALIAS = {
      strength: 'str', str: 'str', finesse: 'fin', fin: 'fin', fortitude: 'fort', fort: 'fort',
      intelligence: 'int', int: 'int', wits: 'wits', charisma: 'cha', cha: 'cha', memory: 'mem', mem: 'mem'
    };
    const SLOT_ALIAS = { Belt: 'Waist', Hand: 'Hands', Rings: 'Ring' };
    const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
    const ENCH_RES = 5;
    const NOUN_TRAITS = new Set(['Accuracy', 'Prowess', 'Harmony', 'Gravity', 'Tempo', 'Wild Magic', 'Timewarp', 'Mist', 'Elemental Resistance', 'Displacement', 'Aegis']);
    const DMG_TYPES = [].concat(D.damageTypes.physical, D.damageTypes.magical, D.damageTypes.alignment);

    const n = v => { const x = parseInt(v, 10); return isNaN(x) ? 0 : x; };
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const sign = v => (v >= 0 ? '+' : '−') + Math.abs(v);
    const roman = v => ROMAN[v] || String(v);
    const clone = o => JSON.parse(JSON.stringify(o));
    const normSlot = sl => SLOT_ALIAS[sl] || sl || 'Misc';

    function modOf(score) { return Math.max(-4, Math.floor((score - 8) / 2)); }
    function alignAxis(al) {
      const s = String(al || '').toLowerCase();
      if (s.includes('good')) return 'Good';
      if (s.includes('evil')) return 'Evil';
      return 'Neutral';
    }

    // ---- Magic & Shop Effects
    const SHOP_FX = {};
    ((SHOPS && SHOPS.shops) || []).forEach(sh => (sh.items || []).forEach(it => {
      if (it.effects && it.effects.length) SHOP_FX[String(it.name).toLowerCase()] = it.effects;
    }));
    const MTRAIT = {};
    (D.magicTraits || []).forEach(t => { MTRAIT[t.for + '|' + t.name] = t; });

    function magicOf(mg, kind) {
      if (!mg || !(n(mg.bonus) > 0)) return null;
      const bonus = clamp(n(mg.bonus), 1, 10);
      const list = (mg.traits || []).map(x => {
        const t = x && MTRAIT[kind + '|' + x.name];
        if (!t) return null;
        return { t, level: t.perLevel ? clamp(n(x.level) || 1, 1, t.maxLevel || 10) : 1, pick: String(x.pick || '').trim() };
      }).filter(Boolean);
      return { bonus, list, spent: list.reduce((a, x) => a + x.t.cost * x.level, 0), name: String(mg.name || '').trim() };
    }

    const traitLabel = x => x.t.name + (x.t.perLevel && x.level > 1 ? ' ' + roman(x.level) : '');
    function magicTitle(mg, baseName) {
      if (!mg) return baseName;
      if (mg.name) return mg.name;
      const pre = mg.list.filter(x => !NOUN_TRAITS.has(x.t.name)).map(traitLabel);
      const post = mg.list.filter(x => NOUN_TRAITS.has(x.t.name)).map(traitLabel);
      return `+${mg.bonus} ${pre.concat(baseName).join(' ')}${post.length ? ' of ' + post.join(' and ') : ''}`;
    }

    const fillNote = (s, mg, x) => String(s || '')
      .replace(/\{bonus\}/g, mg ? mg.bonus : 'the magical bonus')
      .replace(/\{half\}/g, mg ? Math.floor(mg.bonus / 2) : 'half the magical bonus')
      .replace(/\{pick\}/g, (x && x.pick) || 'the chosen creature type');

    const fxLines = v => (Array.isArray(v) ? v : String(v || '').split('\n')).map(x => String(x).trim()).filter(Boolean);
    const traitFxLines = x => fxLines(x.t.fx).map(ln => {
      const m = ln.match(/\{([^}]*)\}/);
      return m && x.pick && m[1].split('|').map(o => o.trim()).includes(x.pick) ? ln.replace(m[0], x.pick) : ln;
    });

    const FX_NAMES = (() => {
      const m = {};
      const put = (keys, ...names) => names.forEach(nm => { m[nm.toLowerCase()] = [].concat(keys); });
      D.stats.forEach(st => put('stat_' + st.key, st.name, st.key));
      put(D.stats.map(st => 'stat_' + st.key), 'All Stats', 'All Statistics');
      put('ac', 'AC', 'Armor Class');
      put('health', 'Health', 'Max Health', 'Maximum Health', 'Hit Points');
      put('mana', 'Mana', 'Max Mana', 'Maximum Mana');
      put('stamina', 'Stamina', 'Max Stamina', 'Maximum Stamina');
      put('pa', 'Physical Armor'); put('ma', 'Magical Armor', 'Magic Armor'); put('ta', 'True Armor');
      put('save_evasion', 'Evasion');
      put('save_body', 'Resistance (Body)', 'Body Save', 'Resistance (Physical)');
      put('save_mind', 'Resistance (Mind)', 'Mind Save');
      put(['save_evasion', 'save_body', 'save_mind'], 'All Saves', 'Saves');
      put('init', 'Initiative'); put('crit', 'Critical Chance', 'Crit Chance');
      put('speed', 'Speed', 'Walk Speed', 'Movement Speed');
      ['fly', 'swim', 'climb', 'burrow'].forEach(t => put('speed_' + t, t + ' Speed', t));
      put('spellDC', 'Spell DC', 'Spell Save DC'); put('manDC', 'Maneuver DC', 'Maneuver Save DC');
      put('spellAtk', 'Spell Attack'); put('manAtk', 'Maneuver Attack');
      put('atkAll', 'Attack', 'Attack Rolls', 'Weapon Attack'); put('dmgAll', 'Damage', 'Weapon Damage');
      put('atkMelee', 'Melee Attack'); put('atkRanged', 'Ranged Attack');
      put('dmgMelee', 'Melee Damage'); put('dmgRanged', 'Ranged Damage');
      put('skillRanks', 'Skill Ranks'); put('feats', 'Feats'); put('carry', 'Carrying Capacity', 'Carry');
      put('finMax', 'Armor Finesse Max'); put('armorPen', 'Armor Penalty Reduction');
      put('chosen_atk', 'Chosen Weapon Attack'); put('chosen_dmg', 'Chosen Weapon Damage');
      put('chosen_crit', 'Chosen Weapon Critical Chance', 'Chosen Weapon Crit Chance');
      put('chosen_deadly', 'Chosen Weapon Deadly'); put('chosen_ench', 'Chosen Weapon Enchanted');
      put('chosen_dec', 'Chosen Weapon Decisive Dice');
      put('w_deadly', 'All Weapons Deadly', 'Weapon Deadly'); put('w_ench', 'All Weapons Enchanted', 'Weapon Enchanted');
      put(D.skills.map(sk => 'skill_' + sk.name), 'All Skills');
      put(D.skills.filter(sk => /^Knowledge/.test(sk.name)).map(sk => 'skill_' + sk.name), 'All Knowledge', 'All Knowledge Skills', 'Knowledge');
      put(['skill_Intimidate (Cha)', 'skill_Intimidate (Str)'].filter(k => SKILL[k.slice(6)]), 'Intimidate');
      put(['skill_Traverse (Fin)', 'skill_Traverse (Str)'].filter(k => SKILL[k.slice(6)]), 'Traverse');
      D.skills.forEach(sk => put('skill_' + sk.name, sk.name));
      if (SKILL['Animal Handling']) put('skill_Animal Handling', 'Animal Handle');
      if (SKILL.Sneak) put('skill_Sneak', 'Stealth');
      DMG_TYPES.concat(['True']).forEach(t => put('res_' + t, 'Resist ' + t, t + ' Resistance'));
      put(D.damageTypes.physical.map(t => 'res_' + t), 'Resist Physical', 'Physical Resistance');
      put(D.damageTypes.magical.map(t => 'res_' + t), 'Resist Magical', 'Magical Resistance');
      put(DMG_TYPES.map(t => 'res_' + t), 'Resist All', 'Resist All Damage');
      return m;
    })();

    function compileFx(src) {
      let t = ' ' + String(src).toLowerCase().replace(/[−–]/g, '-') + ' ';
      t = t.replace(/half (?:your |their |its )?class level/g, ' (cl/2) ').replace(/half (?:your |their |its )?level/g, ' (lv/2) ')
        .replace(/(?:your |their |its )?class level/g, ' cl ').replace(/(?:your |their |its )?(?:character )?level/g, ' lv ')
        .replace(/(?:your |their |its )?(strength|finesse|fortitude|intelligence|wits|charisma|memory) score/g, (a, w) => ` sc_${STAT_ALIAS[w]} `)
        .replace(/(?:your |their |its )?(strength|finesse|fortitude|intelligence|wits|charisma|memory)(?: modifier)?/g, (a, w) => ` md_${STAT_ALIAS[w]} `)
        .replace(/(?:your |their |its )?(?:maximum )?physical armor/g, ' pa ').replace(/(?:your |their |its )?(?:maximum )?magic(?:al)? armor/g, ' ma ')
        .replace(/(?:your |their |its )?walk(?:ing)? speed/g, ' walk ');
      const toks = t.match(/\d+(?:\.\d+)?|[a-z_]+|[-+*/(),]/g) || [];
      if (t.replace(/\d+(?:\.\d+)?|[a-z_]+|[-+*/(),]|\s/g, '')) throw new Error('has characters it cannot read');
      let i = 0;
      const VARS = { lv: x => x.lv, cl: x => x.cl, pa: x => x.pa, ma: x => x.ma, walk: x => x.walk };
      STAT_KEYS.forEach(k => { VARS['md_' + k] = x => x.mod(k); VARS['sc_' + k] = x => x.score(k); VARS[k] = x => x.mod(k); });
      const FN = { floor: Math.floor, min: Math.min, max: Math.max, ceil: Math.ceil };
      const peek = () => toks[i], take = () => toks[i++];
      function expr() { let f = term(); while (peek() === '+' || peek() === '-') { const op = take(), a = f, b = term(); f = op === '+' ? x => a(x) + b(x) : x => a(x) - b(x); } return f; }
      function term() { let f = unary(); while (peek() === '*' || peek() === '/') { const op = take(), a = f, b = unary(); f = op === '*' ? x => a(x) * b(x) : x => (b(x) ? a(x) / b(x) : 0); } return f; }
      function unary() { if (peek() === '-') { take(); const a = unary(); return x => -a(x); } if (peek() === '+') { take(); return unary(); } return atom(); }
      function atom() {
        const tk = take();
        if (tk == null) throw new Error('ends too early');
        if (/^\d/.test(tk)) { const v = parseFloat(tk); return () => v; }
        if (tk === '(') { const f = expr(); if (take() !== ')') throw new Error('is missing a )'); return f; }
        if (FN[tk]) {
          if (take() !== '(') throw new Error(`needs ( after ${tk}`);
          const args = [expr()]; while (peek() === ',') { take(); args.push(expr()); }
          if (take() !== ')') throw new Error('is missing a )');
          return x => FN[tk](...args.map(a => a(x)));
        }
        if (VARS[tk]) return VARS[tk];
        throw new Error(`does not know "${tk}"`);
      }
      const f = expr();
      if (i < toks.length) throw new Error(`does not know "${toks[i]}"`);
      return x => Math.floor(f(x) + 1e-9);
    }

    const FX_CACHE = {};
    function parseFx(line) {
      const raw = String(line || '').trim();
      if (FX_CACHE[raw]) return FX_CACHE[raw];
      let t = raw, when = '', r, m;
      const isNote = /^note\b/i.test(t);
      if (!isNote && (m = t.match(/^(.*?)\s+(?:when|while)\s+(.+)$/i))) { t = m[1].trim(); when = m[2].trim(); }
      if (isNote) r = { info: raw.replace(/^note\b[:\s]*/i, '') };
      else if ((m = t.match(/^(immune|immunity|vulnerable|vulnerability)(?:\s+to)?\s+(.+)$/i))) r = { list: /^imm/i.test(m[1]) ? 'immune' : 'vuln', what: m[2].trim() };
      else if (!(m = t.match(/^(.+?)\s+([+\-=−])\s*(.+)$/))) r = { err: 'needs a target, then +, - or =, then an amount' };
      else {
        const tgt = m[1].trim(), op = m[2] === '−' ? '-' : m[2];
        r = { tgt, op };
        const ch = tgt.match(/^(.*)\{([^}]+)\}(.*)$/);
        if (ch) {
          r.choice = ch[2].split('|').map(o => o.trim()).filter(Boolean).map(o => ({ label: o, keys: FX_NAMES[(ch[1] + o + ch[3]).replace(/\s+/g, ' ').trim().toLowerCase()] }));
          const bad = r.choice.find(o => !o.keys);
          if (bad) r = { err: `does not know the choice "${bad.label}"` };
        } else if (/^any stat$/i.test(tgt)) r.choice = D.stats.map(st => ({ label: st.name, keys: ['stat_' + st.key] }));
        else if (!(r.keys = FX_NAMES[tgt.replace(/\s+/g, ' ').toLowerCase()])) r = { err: `does not know the target "${tgt}"` };
        if (!r.err) { try { r.amount = m[3].trim(); r.expr = compileFx(r.amount); } catch (e) { r = { err: `amount "${m[3].trim()}" ${e.message}` }; } }
      }
      r.raw = raw; r.when = when;
      return (FX_CACHE[raw] = r);
    }

    const fxId = (...parts) => parts.join('|').replace(/[^A-Za-z0-9|]+/g, '_');
    const itemFx = e => SHOP_FX[String((e && e.name) || '').toLowerCase()] || null;

    function equippedItems(c) {
      const out = [];
      D.itemSlots.forEach(sl => { const e = (c.items || {})[sl]; if (e && e.name) out.push(Object.assign({ path: 'items.' + sl, label: sl }, e)); });
      (c.rings || []).forEach((e, i) => { if (e && e.name) out.push(Object.assign({ path: 'rings.' + i, label: 'Ring ' + (i + 1) }, e)); });
      (c.misc || []).forEach((e, i) => { if (e && e.name) out.push(Object.assign({ path: 'misc.' + i, label: 'Attuned ' + (i + 1) }, e)); });
      return out;
    }

    const AUTO_WHEN = [
      [/^wielding (?:your |their |the )?chosen weapon$/i, c => (c.weapons || []).some(w => w.chosen && w.inHand !== false && weaponData(w))],
      [/^wearing (?:light armor or no armor|no armor or light armor)$/i, c => !ARMOR[c.armor] || ARMOR[c.armor].type === 'Light'],
      [/^wearing no armor$/i, c => !ARMOR[c.armor]],
      [/^wearing (light|medium|heavy) armor$/i, (c, m) => !!ARMOR[c.armor] && ARMOR[c.armor].type.toLowerCase() === m[1].toLowerCase()],
      [/^wearing (?:any )?armor$/i, c => !!ARMOR[c.armor]],
      [/^wielding a shield$/i, c => !!SHIELD[c.shield]],
      [/^not wielding a shield$/i, c => !SHIELD[c.shield]],
    ];
    const WEAPON_WHEN = [
      [/^attacking unarmed$/i, () => wc => wc.data.name === 'Unarmed Strike' || !!wc.data.natural],
      [/^attacking with (?:your |the |a |an )?chosen weapon$/i, () => wc => wc.chosen],
      [/^attacking with (?:a |an )?(melee|ranged) weapon$/i, m => wc => (m[1].toLowerCase() === 'ranged') === wc.ranged],
      [/^attacking with (?:your |the |a |an )?(.+)$/i, m => wc => [wc.title, wc.data.name, wc.src && wc.src.notes].some(t => String(t || '').toLowerCase().includes(m[1].toLowerCase()))],
    ];
    const WEAPON_KEYS = new Set(['atkAll', 'dmgAll', 'atkMelee', 'atkRanged', 'dmgMelee', 'dmgRanged', 'crit']);

    function traitText(t) {
      const tt = D.traits;
      if (tt[t]) return [t, tt[t]];
      let base = String(t).replace(/\s*\(\d+\)\s*$/, '').trim();
      if (tt[base]) return [base, tt[base]];
      base = base.replace(/\s+(I|II|III|IV|V)$/, '').trim();
      const key = Object.keys(tt).find(k => k.toLowerCase() === base.toLowerCase());
      return key ? [key, tt[key]] : [t, ''];
    }
    function hasTrait(w, name) {
      return (w.traits || []).some(t => traitText(t)[0].toLowerCase() === name.toLowerCase());
    }
    function traitLevel(data, name) {
      let lv = 0;
      (data.traits || []).forEach(t => {
        const m = String(t).trim().match(new RegExp(`^${name}(?:\\s+([IVX]+|\\d+))?(?:\\s*\\((\\d+)\\))?$`, 'i'));
        if (m) lv += m[1] ? (/^\d+$/.test(m[1]) ? +m[1] : Math.max(1, ROMAN.indexOf(m[1].toUpperCase()))) : m[2] ? +m[2] : 1;
      });
      return lv;
    }

    function weaponData(w) {
      if (!w) return null;
      if (w.item === '__custom') {
        return {
          name: w.name || 'Custom weapon', die: w.die || '1d4',
          traits: String(w.traits || '').split(',').map(s => s.trim()).filter(Boolean),
          range: w.range || 1, type: w.type || 'Slashing', price: null, custom: true
        };
      }
      const base = WEAPON[w.item];
      if (!base) return null;
      return Object.assign({}, base, { type: w.type || base.type, name: w.name || base.name });
    }

    function collectFx(c, d) {
      const out = [];
      const add = (line, id, label, src, cl, extra) => out.push(Object.assign({ p: parseFx(line), id, label, src, cl }, extra || {}));
      equippedItems(c).forEach(e => {
        fxLines(itemFx(e)).forEach((ln, i) => add(ln, fxId('item', e.path, e.name, i), e.name, 'Item', d.level, { path: e.path }));
        fxLines(e.fx).forEach((ln, i) => add(ln, fxId('itemfx', e.path, i), e.name, 'Item', d.level, { path: e.path, custom: true }));
      });
      d.cls.forEach(kc => {
        const list = kc.cls.features.map(f => [f, kc.name]).concat(kc.sub && kc.cls.subclasses[kc.sub] ? kc.cls.subclasses[kc.sub].map(f => [f, kc.sub]) : []);
        list.forEach(([f, src]) => { if (f.level <= kc.level) fxLines(f.effects).forEach((ln, i) => add(ln, fxId('cls', kc.name, src, f.name, f.level, i), f.name, `${src} ${f.level}`, kc.level)); });
      });
      (c.features || []).forEach((f, j) => fxLines(f.fx == null ? itemFx(f) : f.fx).forEach((ln, i) => add(ln, fxId('feat', j, i), f.name || 'Other feature', 'Feature', d.level)));
      (c.weapons || []).forEach((w, i) => {
        const mg = w.inHand !== false && w.magic && w.magic.base === w.item && w.magic.attuned !== false ? magicOf(w.magic, 'weapon') : null;
        if (!mg) return;
        const nm = magicTitle(mg, (weaponData(w) || {}).name || 'Weapon');
        mg.list.forEach(x => traitFxLines(x).forEach((ln, j) => add(ln, fxId('mw', i, x.t.name, j), nm, 'Magic weapon', d.level, { path: 'weapons.' + i })));
      });
      [['armor', 'armorMagic', ARMOR, 'Magic armor'], ['shield', 'shieldMagic', SHIELD, 'Magic shield']].forEach(([slot, key, TABLE, src]) => {
        const mg = TABLE[c[slot]] && c[key] && c[key].base === c[slot] && c[key].attuned !== false ? magicOf(c[key], 'armor') : null;
        if (!mg) return;
        const nm = magicTitle(mg, c[slot]);
        mg.list.forEach(x => traitFxLines(x).forEach((ln, j) => add(ln, fxId('mg', slot, x.t.name, j), nm, src, d.level, { path: key })));
      });
      const picks = c.fxPick || {}, ons = c.fxOn || {};
      out.forEach(x => {
        x.pick = x.p.choice ? (picks[x.id] || '') : null;
        const wh = x.p.when;
        if (!wh) { x.on = true; return; }
        const a = AUTO_WHEN.find(([re]) => re.test(wh));
        if (a) { x.auto = true; x.on = !!a[1](c, wh.match(a[0])); return; }
        const ws = (x.p.keys || []).length && x.p.keys.every(k => WEAPON_KEYS.has(k)) && WEAPON_WHEN.find(([re]) => re.test(wh));
        if (ws) { x.auto = true; x.on = true; x.scope = ws[1](wh.match(ws[0])); return; }
        x.on = !!ons[x.id];
      });
      return out;
    }

    function levelFromXp(xp) {
      let lv = 1;
      D.levels.forEach(r => { if (xp >= r.xp) lv = r.level; });
      return lv;
    }
    function activeClasses(c) {
      return (c.classes || []).map((k, i) => ({ i, name: k.name, level: clamp(n(k.level), 0, 25), sub: k.sub, cls: D.classes[k.name] }))
        .filter(k => k.cls && k.level > 0);
    }
    function raceInfo(c) {
      const r = RACE[c.race];
      if (!r) return { r: null, statSrc: null, speedSrc: null };
      if (r.previousRace) {
        const p = RACE[c.prevRace];
        return { r, statSrc: p && !p.previousRace ? p : null, speedSrc: p && !p.previousRace ? p : null };
      }
      return { r, statSrc: r, speedSrc: r };
    }
    function adaptations(c) {
      const r = RACE[c.race];
      if (!r || !r.auto.adaptations) return [];
      return (c.adaptations || []).map(a => r.auto.adaptations.find(x => x.name === a)).filter(Boolean);
    }

    function defaultRules() {
      return { armorMult: 5, unarmored: 'ten', initStat: 'wits', survivalStat: 'wits', critBase: 'score', raceStats: true, weaponStat: 'best', manAtkLevel: false };
    }
    function newWeapon(item) {
      return { item: item || '', name: '', die: '', traits: '', range: '', type: '', prof: true, stat: 'auto', atk: 0, dmg: 0, notes: '', inHand: true, chosen: false, magic: null };
    }
    function blankChar() {
      const stats = {};
      STAT_KEYS.forEach(k => { stats[k] = { base: 8, lvl: 0, perm: 0, temp: 0, drain: 0 }; });
      return {
        v: 2, id: 'c_' + Math.random().toString(36).slice(2, 9), example: false,
        name: '', player: '', race: '', prevRace: '', raceChoice: {}, raceResist: '', adaptations: ['', ''],
        size: '', classes: [{ name: '', level: 1, sub: '' }, { name: '', level: 0, sub: '' }],
        xp: 0, alignment: '', deity: '', gold: 0, stats,
        cur: { hp: null, pa: null, ma: null, ta: null, mana: null, stamina: null },
        dying: { fails: 0, rounds: 0, dead: false }, hunt: false, conditions: [],
        armor: '', shield: '', defensiveWielded: 0,
        weapons: [newWeapon('Unarmed Strike'), newWeapon('')],
        skills: {}, tools: [], languages: '', spells: [], maneuvers: [],
        items: {}, rings: [{}, {}], misc: [{}, {}, {}], inventory: [],
        feats: [], features: [], prof: '', resist: [], immune: '', vuln: '',
        notes: { appearance: '', backstory: '', allies: '', notes: '' }, art: '',
        bonus: {}, purchases: [], fxPick: {}, fxOn: {}, armorMagic: null, shieldMagic: null,
        rules: defaultRules(), updated: Date.now()
      };
    }

    function exampleChar() {
      const c = blankChar();
      Object.assign(c, {
        example: true, name: 'Brannoc Ashvale', player: 'Example', race: 'Orc', alignment: 'Chaotic Neutral',
        deity: 'Marissa', xp: 2600, gold: 120,
        classes: [{ name: 'Warrior', level: 5, sub: 'Twin Blades' }, { name: '', level: 0, sub: '' }],
        armor: 'Chainmail', shield: '', languages: 'Universal, Orcish'
      });
      Object.assign(c.stats.str, { base: 12, lvl: 2 });
      Object.assign(c.stats.fin, { base: 11, lvl: 1 });
      Object.assign(c.stats.fort, { base: 12, lvl: 2 });
      Object.assign(c.stats.wits, { base: 10, lvl: 1 });
      Object.assign(c.stats.cha, { base: 8 });
      Object.assign(c.stats.int, { base: 9 });
      Object.assign(c.stats.mem, { base: 10 });
      c.weapons = [Object.assign(newWeapon('War Axe'), { notes: "Grandfather's axe" }), newWeapon('Throwing Axe'), newWeapon('Unarmed Strike')];
      c.skills = { Overpower: 2, Endurance: 2, 'Intimidate (Str)': 1, Survival: 1 };
      c.tools = [{ name: 'Blacksmith Set', rank: 1 }];
      c.maneuvers = ['Impale', 'Overwhelm'].map(nm => MAN_BY_NAME[nm.toLowerCase()]).filter(Boolean).map(m => ({ name: m[0], tier: m[1], href: m[2], notes: '' }));
      c.items = { Waist: { name: 'Belt of the Ox', power: 'Faint', notes: '+5 kg carrying capacity' } };
      c.bonus = { carry: 5 };
      const ft = FEAT_BY_NAME.endurance;
      c.feats = ft ? [{ name: ft[0], href: ft[1], notes: '' }] : [];
      return c;
    }

    function weaponCalc(c, d, w, cursed, auto, race) {
      const data = weaponData(w);
      if (!data) return null;
      let stat = w.stat || 'auto';
      if (stat === 'auto') {
        if ((c.rules || defaultRules()).weaponStat === 'traits') stat = (hasTrait(data, 'Light') || hasTrait(data, 'Ranged (Finesse)')) ? 'fin' : 'str';
        else stat = d.stat.fin.mod > d.stat.str.mod ? 'fin' : 'str';
      }
      const BPx = k => (d._BP ? d._BP(k) : []);
      const tot = ps => ps.reduce((a, p) => a + p[1], 0);
      const stored = w.magic && w.magic.base === w.item ? magicOf(w.magic, 'weapon') : null;
      const mg = stored && w.magic.attuned !== false ? stored : null;
      const chosen = !!w.chosen;
      const isRanged = (data.traits || []).some(t => /^Ranged/i.test(t));
      const title = magicTitle(stored, data.name);
      const self = { data, title, chosen, ranged: isRanged, src: w };
      const scoped = k => (d.wScoped || []).filter(x => x.key === k && x.test(self)).map(x => [x.label, x.f()]).filter(p => p[1]);
      const lbl = x => x.t.name + (x.t.perLevel ? ' ' + roman(x.level) : '');
      const simple = hasTrait(data, 'Simple') || data.name === 'Unarmed Strike' || data.natural;
      const atk = [[`${STAT[stat].name} modifier`, d.stat[stat].mod]];
      if (w.prof || simple) atk.push([simple && !w.prof ? 'Level (simple weapon)' : 'Level (proficient)', d.level]);
      if (c.hunt && auto.hunt) atk.push(['The Hunt', d.level]);
      if (cursed) atk.push(['Cursed', -1]);
      if (n(w.atk)) atk.push(['Bonus', n(w.atk)]);
      if (mg) { atk.push([`Magic +${mg.bonus}`, mg.bonus]); mg.list.forEach(x => { if (x.t.atk) atk.push([lbl(x), x.t.atk * x.level]); }); }
      atk.push(...BPx('atkAll'), ...BPx(isRanged ? 'atkRanged' : 'atkMelee'), ...scoped('atkAll'), ...scoped(isRanged ? 'atkRanged' : 'atkMelee'));
      if (chosen) atk.push(...BPx('chosen_atk'));
      const dmg = [[`${STAT[stat].name} modifier`, d.stat[stat].mod]];
      if (auto.damageHalfLevel) dmg.push([`${race.name}: ½ level`, Math.floor(d.level / 2)]);
      if (n(w.dmg)) dmg.push(['Bonus', n(w.dmg)]);
      if (mg) dmg.push([`Magic +${mg.bonus}`, mg.bonus]);
      dmg.push(...BPx('dmgAll'), ...BPx(isRanged ? 'dmgRanged' : 'dmgMelee'), ...scoped('dmgAll'), ...scoped(isRanged ? 'dmgRanged' : 'dmgMelee'));
      if (chosen) dmg.push(...BPx('chosen_dmg'));
      const deadly = [];
      const baseDeadly = traitLevel(data, 'Deadly');
      if (baseDeadly) deadly.push([`Deadly ${roman(baseDeadly)} (weapon)`, baseDeadly]);
      deadly.push(...BPx('w_deadly'));
      if (chosen) deadly.push(...BPx('chosen_deadly'));
      const ench = [];
      const baseEnch = traitLevel(data, 'Enchanted');
      if (baseEnch) ench.push([`Enchanted ${roman(baseEnch)} (weapon)`, baseEnch]);
      if (mg) mg.list.forEach(x => { if (x.t.ench) ench.push([lbl(x), x.t.ench * x.level]); });
      ench.push(...BPx('w_ench'));
      if (chosen) ench.push(...BPx('chosen_ench'));
      const crit = [['Critical Chance', d.crit.total], ...scoped('crit')];
      if (chosen) crit.push(...BPx('chosen_crit'));
      let critTot = tot(crit);
      if (chosen && d._atLeast) critTot = d._atLeast('chosen_crit', crit, critTot);
      const dec = [['Decisive Strike', 3]];
      if (chosen) dec.push(...BPx('chosen_dec'));
      let decTot = tot(dec);
      if (chosen && d._atLeast) decTot = d._atLeast('chosen_dec', dec, decTot);
      const extra = [], vs = [], ignore = [];
      if (mg) mg.list.forEach(x => {
        (x.t.extra || []).forEach(e => extra.push({ dice: e.dice, type: e.type, src: x.t.name }));
        (x.t.vs || []).forEach(e => vs.push({ dice: e.dice, type: e.type || '', vs: fillNote(e.vs, mg, x), src: x.t.name }));
        if (x.t.ignore && !ignore.includes(x.t.ignore)) ignore.push(x.t.ignore);
      });
      const deadlyTot = tot(deadly), enchTot = Math.max(0, tot(ench));
      const rgM = (data.traits || []).map(t => String(t).match(/^Ranged(?: \(Finesse\))? \((\d+)\)/i)).find(Boolean);
      const thM = (data.traits || []).map(t => String(t).match(/^Thrown \((\d+)\)/i)).find(Boolean);
      const reachLv = traitLevel(data, 'Reach');
      return {
        data, title, stat, chosen, magic: mg, stored, attuned: !!mg, inHand: w.inHand !== false,
        atk: { total: tot(atk), parts: atk }, dmg: { total: tot(dmg), parts: dmg },
        needsSkilled: hasTrait(data, 'Skilled'), ranged: isRanged,
        range: rgM ? +rgM[1] : thM ? +thM[1] : (n(data.range) || 1),
        reach: reachLv,
        tempo: !!(mg && mg.list.some(x => x.t.name === 'Tempo')),
        vorpal: !!(mg && mg.list.some(x => x.t.name === 'Vorpal' || x.t.name === 'Piercing')),
        homing: !!(mg && mg.list.some(x => x.t.name === 'Homing')),
        phasing: !!(mg && mg.list.some(x => x.t.name === 'Phasing')),
        deadly: { total: deadlyTot, parts: deadly.length ? deadly : [['No Deadly levels', 0]] },
        ench: { total: enchTot, parts: ench.length ? ench : [['No Enchanted levels', 0]] },
        critW: { total: critTot, parts: crit }, decisive: { total: decTot, parts: dec },
        decFrom: Math.max(2, 20 - Math.max(0, deadlyTot)), extra, vs, ignore
      };
    }

    function compute(c) {
      const d = { warnings: [] };
      const itemB = {}, minB = {};
      const addB = (map, key, label, v) => (map[key] = map[key] || []).push([label, v]);
      equippedItems(c).forEach(e => {
        const fromData = !!itemFx(e);
        (e.bonuses || []).forEach(b => {
          if (!b || !b.key || !n(b.value)) return;
          if (fromData && !b.manual) return;
          if (b.key.startsWith('statMin_')) addB(minB, 'stat_' + b.key.slice(8), e.name, n(b.value));
          else if (b.key === 'acMin') addB(minB, 'ac', e.name, n(b.value));
          else addB(itemB, b.key, e.name, n(b.value));
        });
      });
      d.itemB = itemB;
      const val = v => (typeof v === 'function' ? v() : v);
      const BP = k => { const o = []; if (n((c.bonus || {})[k])) o.push(['Bonus', n(c.bonus[k])]); (itemB[k] || []).forEach(x => { const v = val(x[1]); if (v) o.push([x[0], v]); }); return o; };
      const B = k => BP(k).reduce((a, x) => a + x[1], 0);
      const atLeast = (key, parts, total) => { (minB[key] || []).forEach(([nm, v]) => { const x = val(v); if (total < x) { parts.push([`${nm} sets it to ${x}`, x - total]); total = x; } }); return total; };
      const sum = ps => ps.reduce((a, p) => a + p[1], 0);
      const R = Object.assign(defaultRules(), c.rules || {});
      d.level = levelFromXp(n(c.xp));
      const nextRow = D.levels.find(r => r.level === d.level + 1);
      d.xpNext = nextRow ? nextRow.xp : null;
      d.xpPrev = D.levels[d.level - 1].xp;
      d.cls = activeClasses(c);
      const L = d.level;
      const fxCtx = cl => ({
        lv: L, cl,
        mod: k => (d.stat && d.stat[k] ? d.stat[k].mod : 0),
        score: k => (d.stat && d.stat[k] ? d.stat[k].score : 0),
        pa: d.pa ? d.pa.total : 0, ma: d.ma ? d.ma.total : 0, walk: d.walk || 0
      });
      d.fx = collectFx(c, d);
      d.fxImmune = []; d.fxVuln = []; d.fxInfo = []; d.wScoped = [];
      d.fx.forEach(x => {
        const p = x.p, label = `${x.label}${x.src === 'Item' || x.src === 'Feature' ? '' : ` (${x.src})`}`;
        x.status = p.err ? 'error' : !x.on ? 'off' : (p.choice && !x.pick) ? 'choose' : 'on';
        if (x.status !== 'on') return;
        if (p.info != null) { d.fxInfo.push([label, p.info]); return; }
        if (p.list) { (p.list === 'immune' ? d.fxImmune : d.fxVuln).push(p.what); return; }
        const opt = p.choice ? p.choice.find(o => o.label === x.pick) : null;
        if (p.choice && !opt) { x.status = 'choose'; return; }
        const keys = opt ? opt.keys : p.keys;
        const f = p.op === '-' ? () => -p.expr(fxCtx(x.cl)) : () => p.expr(fxCtx(x.cl));
        if (x.scope && p.op !== '=') keys.forEach(k => d.wScoped.push({ test: x.scope, key: k, label, f }));
        else keys.forEach(k => addB(p.op === '=' ? minB : itemB, k, label, f));
        x.keys = keys;
      });

      const { r: race, statSrc, speedSrc } = raceInfo(c);
      d.race = race;
      const auto = race ? race.auto : {};
      const adapt = adaptations(c);
      const sizeName = c.size || (race ? race.size : 'Medium');
      d.size = SIZE[sizeName] || SIZE.Medium;
      d.align = alignAxis(c.alignment);
      const conds = (c.conditions || []).map(x => (typeof x === 'string' ? x : x.name));
      const cursed = conds.includes('Cursed');

      d.stat = {};
      STAT_KEYS.forEach(k => {
        const s = (c.stats || {})[k] || { base: 8 };
        const parts = [['Base', n(s.base)]];
        if (R.raceStats && statSrc) {
          let rv = 0;
          statSrc.fixed.forEach(f => { if (f.stat === k) rv += f.value; });
          statSrc.choices.forEach((ch, i) => { if ((c.raceChoice || {})['c' + i] === k) rv += ch.value; });
          if (rv) parts.push([`Race (${statSrc.name})`, rv]);
        }
        if (k === 'str' && d.size.str) parts.push([`Size (${d.size.name})`, d.size.str]);
        d.cls.forEach(kc => {
          if (kc.cls.primary === k) parts.push([`${kc.name} ${kc.level} primary`, kc.cls.primaryBonus[kc.level - 1]]);
          if (kc.cls.secondary === k) parts.push([`${kc.name} ${kc.level} secondary`, kc.cls.secondaryBonus[kc.level - 1]]);
        });
        if (n(s.lvl)) parts.push(['Leveling points', n(s.lvl)]);
        if (n(s.perm)) parts.push(['Permanent', n(s.perm)]);
        if (n(s.temp)) parts.push(['Temporary', n(s.temp)]);
        if (n(s.drain)) parts.push(['Drain', -n(s.drain)]);
        parts.push(...BP('stat_' + k));
        const score = atLeast('stat_' + k, parts, sum(parts));
        d.stat[k] = { total: score, score, mod: modOf(score), parts };
      });
      const M = k => d.stat[k].mod;
      const S = k => d.stat[k].score;

      d.armorMagicStored = ARMOR[c.armor] && c.armorMagic && n(c.armorMagic.bonus) > 0 && c.armorMagic.base === c.armor ? magicOf(c.armorMagic, 'armor') : null;
      d.shieldMagicStored = SHIELD[c.shield] && c.shieldMagic && n(c.shieldMagic.bonus) > 0 && c.shieldMagic.base === c.shield ? magicOf(c.shieldMagic, 'armor') : null;
      d.armorMagic = d.armorMagicStored && c.armorMagic.attuned !== false ? d.armorMagicStored : null;
      d.shieldMagic = d.shieldMagicStored && c.shieldMagic.attuned !== false ? d.shieldMagicStored : null;

      d.save = {};
      Object.keys(SAVE_STAT).forEach(sv => {
        const parts = [[`${STAT[SAVE_STAT[sv]].name} modifier`, M(SAVE_STAT[sv])]];
        d.cls.forEach(kc => {
          const grade = kc.cls.saves[sv] || 'Poor';
          const [a, b] = FRACTION[grade];
          parts.push([`${kc.name} ${kc.level} (${grade})`, Math.ceil((kc.level * a) / b - 1e-9)]);
        });
        if (auto.save && auto.save[sv]) parts.push([race.name, auto.save[sv]]);
        if (sv === 'body' && c.hunt && auto.hunt) parts.push(['The Hunt', L]);
        if (d.armorMagic) parts.push([`${c.armor}: magic +${d.armorMagic.bonus}`, d.armorMagic.bonus]);
        if (d.shieldMagic) parts.push([`${c.shield}: magic +${d.shieldMagic.bonus}`, d.shieldMagic.bonus]);
        parts.push(...BP('save_' + sv));
        d.save[sv] = { total: atLeast('save_' + sv, parts, sum(parts)), parts };
      });

      let parts = [];
      d.cls.forEach(kc => {
        const avg = kc.cls.hitDie / 2 + 1;
        parts.push([`${kc.name} ${kc.level} × ${avg}`, kc.level * avg]);
      });
      parts.push(['Fortitude modifier', M('fort')], ...BP('health'));
      d.hp = { total: Math.max(1, atLeast('health', parts, sum(parts))), parts };

      const resource = type => {
        const ps = [];
        d.cls.forEach(kc => { if (kc.cls.resource === type) ps.push([`${kc.name} ${kc.level}`, kc.cls.resourceTable[kc.level - 1]]); });
        ps.push([type === 'mana' ? 'Charisma modifier' : 'Fortitude modifier', M(type === 'mana' ? 'cha' : 'fort')], ...BP(type));
        return { total: Math.max(0, atLeast(type, ps, sum(ps))), parts: ps };
      };
      d.mana = resource('mana');
      d.stamina = resource('stamina');

      const armorPool = (stat, label, key) => {
        const ps = [[`${R.armorMult} × ${label} modifier (min 0)`, Math.max(0, R.armorMult * M(stat))]];
        if (auto.armorPerLevel) ps.push([`${race.name}: ${auto.armorPerLevel} × level`, auto.armorPerLevel * L]);
        ps.push(...BP(key));
        return { total: Math.max(0, atLeast(key, ps, sum(ps))), parts: ps };
      };
      d.pa = armorPool('fort', 'Fortitude', 'pa');
      d.ma = armorPool('int', 'Intelligence', 'ma');
      { const ps = BP('ta'); const tot = Math.max(0, atLeast('ta', ps, sum(ps))); d.ta = { total: tot, parts: ps.length ? ps : [['From features or items', 0]] }; }

      const arm = ARMOR[c.armor], sh = SHIELD[c.shield];
      parts = [];
      if (arm) {
        parts.push([`${arm.name} (${arm.type})`, arm.ac]);
        const cap = arm.maxFin == null ? Infinity : arm.maxFin + B('finMax');
        parts.push([cap === Infinity ? 'Finesse modifier' : `Finesse modifier (max ${cap})`, Math.min(M('fin'), cap)]);
      } else if (R.unarmored === 'ten') parts.push(['No armor', 10], ['Finesse modifier', M('fin')]);
      else parts.push(['Finesse modifier (no armor)', M('fin')]);
      if (sh) parts.push([sh.name, sh.ac]);
      if (d.armorMagic) parts.push([`${arm.name}: magic +${d.armorMagic.bonus}`, d.armorMagic.bonus]);
      if (d.shieldMagic) parts.push([`${sh.name}: magic +${d.shieldMagic.bonus}`, d.shieldMagic.bonus]);
      if (auto.ac) parts.push([race.name, auto.ac]);
      adapt.forEach(a => { if (a.ac) parts.push([a.name, a.ac]); });
      if (n(c.defensiveWielded)) parts.push(['Defensive weapons wielded', n(c.defensiveWielded)]);
      parts.push(...BP('ac'));
      d.ac = { total: atLeast('ac', parts, sum(parts)), parts };

      parts = [];
      if (arm && arm.penalty) parts.push([c.armorNoProf ? `${arm.name} (not proficient, doubled)` : arm.name, arm.penalty * (c.armorNoProf ? 2 : 1)]);
      if (sh && sh.penalty) parts.push([c.shieldNoProf ? `${sh.name} (not proficient, doubled)` : sh.name, sh.penalty * (c.shieldNoProf ? 2 : 1)]);
      if (B('armorPen')) parts.push(['Penalty reduction', -B('armorPen')]);
      d.pen = { total: Math.max(0, parts.reduce((a, p) => a + p[1], 0)), parts };
      d.missSelf = (arm && c.armorNoProf) || (sh && c.shieldNoProf) ? 20 : 0;

      parts = [[R.critBase === 'score' ? 'Wits score' : 'Wits base score', Math.max(0, R.critBase === 'score' ? S('wits') : n((c.stats.wits || {}).base))]];
      if (auto.crit) parts.push([race.name, auto.crit]);
      parts.push(...BP('crit'));
      d.crit = { total: atLeast('crit', parts, sum(parts)), parts };

      parts = [[`${STAT[R.initStat].name} modifier`, M(R.initStat)], ...BP('init')];
      d.init = { total: atLeast('init', parts, sum(parts)), parts };

      const sp = Object.assign({}, speedSrc ? speedSrc.speed : { walk: 5 });
      adapt.forEach(a => { if (a.speed) Object.keys(a.speed).forEach(k => { sp[k] = Math.max(sp[k] || 0, a.speed[k]); }); });
      parts = [[speedSrc ? `${speedSrc.name} walk speed` : 'Walk speed', sp.walk || 0]];
      if (c.hunt && auto.hunt) parts.push(['The Hunt', 2]);
      parts.push(...BP('speed'));
      const walk = atLeast('speed', parts, sum(parts));
      d.walk = walk;
      d.speed = { total: walk, parts, moves: {} };
      ['fly', 'swim', 'climb', 'burrow'].forEach(k => {
        const ps = sp[k] ? [[`${speedSrc ? speedSrc.name + ' ' : ''}${k} speed`, sp[k]]] : [];
        ps.push(...BP('speed_' + k));
        const tot = atLeast('speed_' + k, ps, sum(ps));
        if (tot > 0) d.speed.moves[k] = { total: tot, parts: ps };
      });

      d.skill = {};
      D.skills.forEach(sk => {
        let stat = sk.name === 'Survival' ? R.survivalStat : sk.stat;
        const rank = n((c.skills || {})[sk.name]);
        const ps = [[`${STAT[stat].name} modifier`, M(stat)]];
        if (rank) ps.push(['Rank', rank]);
        if (sk.armorPenalty && d.pen.total) ps.push(['Armor penalty', -d.pen.total]);
        if (auto.skillHalfLevel && auto.skillHalfLevel.includes(sk.name)) ps.push([`${race.name}: ½ level`, Math.floor(L / 2)]);
        adapt.forEach(a => { if (a.skill && a.skill[sk.name]) ps.push([a.name, a.skill[sk.name]]); });
        ps.push(...BP('skill_' + sk.name));
        if (cursed) ps.push(['Cursed', -1]);
        d.skill[sk.name] = { total: atLeast('skill_' + sk.name, ps, sum(ps)), parts: ps, stat, rank };
      });

      d.cast = d.cls.map(kc => {
        const isSpell = kc.cls.resource === 'mana';
        const st = kc.cls.primary;
        const atB = B(`atk${kc.i}`);
        const dcParts = [['Base', 10], [`${STAT[st].name} modifier`, M(st)], ...BP(`dc${kc.i}`), ...BP(isSpell ? 'spellDC' : 'manDC')];
        const atParts = [[`${STAT[st].name} modifier`, M(st)]];
        if (isSpell || R.manAtkLevel) atParts.push(['Level', L]);
        if (cursed) atParts.push(['Cursed', -1]);
        if (atB) atParts.push(['Bonus', atB]);
        atParts.push(...BP(isSpell ? 'spellAtk' : 'manAtk'));
        return { i: kc.i, name: kc.name, isSpell, stat: st, dc: { total: sum(dcParts), parts: dcParts }, atk: { total: sum(atParts), parts: atParts } };
      });

      d._BP = BP; d._atLeast = atLeast;
      d.weapon = (c.weapons || []).map(w => weaponCalc(c, d, w, cursed, auto, race));

      d.resist = {};
      if (race) {
        race.resist.forEach(x => { d.resist[x.type] = (d.resist[x.type] || 0) + x.value; });
        if (race.resistChoice && c.raceResist) d.resist[c.raceResist] = (d.resist[c.raceResist] || 0) + race.resistChoice.value;
      }
      (c.resist || []).forEach(x => { if (x.type) d.resist[x.type] = (d.resist[x.type] || 0) + n(x.value); });
      Object.keys(itemB).forEach(key => { if (key.startsWith('res_')) { const t = key.slice(4); d.resist[t] = (d.resist[t] || 0) + sum(BP(key)); } });
      Object.keys(minB).forEach(key => { if (key.startsWith('res_')) { const t = key.slice(4); minB[key].forEach(([, v]) => { const x = val(v); if ((d.resist[t] || 0) < x) d.resist[t] = x; }); } });
      const listOf = s2 => String(s2 || '').split(',').map(x => x.trim().toLowerCase()).filter(Boolean);
      d.immune = listOf(c.immune).concat(d.fxImmune.map(x => x.toLowerCase()).filter(x => !listOf(c.immune).includes(x)));
      d.vuln = listOf(c.vuln).concat(d.fxVuln.map(x => x.toLowerCase()).filter(x => !listOf(c.vuln).includes(x)));
      return d;
    }

    // ---- Sizes & Spatial Rules
    const SIZE_INFO = {
      Tiny:    { footprint: 1, reach: 1, str: 0 },
      Small:   { footprint: 1, reach: 1, str: 0 },
      Medium:  { footprint: 1, reach: 1, str: 0 },
      Large:   { footprint: 2, reach: 2, str: 4 },
      Giant:   { footprint: 4, reach: 3, str: 8 },
      Titanic: { footprint: 8, reach: 5, str: 16 },
      Kaiju:   { footprint: 16, reach: 8, str: 32 },
    };

    function tokenFootprint(tok) {
      return (SIZE_INFO[tok.size] || SIZE_INFO.Medium).footprint;
    }
    function tokenReach(tok, weaponReachExtra = 0) {
      return (SIZE_INFO[tok.size] || SIZE_INFO.Medium).reach + n(weaponReachExtra);
    }
    // Edge-to-edge Chebyshev grid distance in meters (1 sq = 1 m)
    function gridDistance(ax, ay, aSize, bx, by, bSize) {
      const aMaxX = ax + aSize - 1, aMaxY = ay + aSize - 1;
      const bMaxX = bx + bSize - 1, bMaxY = by + bSize - 1;
      const dx = ax > bMaxX ? ax - bMaxX : bx > aMaxX ? bx - aMaxX : 0;
      const dy = ay > bMaxY ? ay - bMaxY : by > aMaxY ? by - aMaxY : 0;
      return Math.max(dx, dy);
    }
    function distanceBetweenTokens(a, b) {
      return gridDistance(a.x, a.y, tokenFootprint(a), b.x, b.y, tokenFootprint(b));
    }

    // Flanking: two allies in melee reach with target on different/opposing sides
    function isFlanked(attacker, target, allTokens) {
      if (!attacker || !target || attacker.faction === target.faction) return false;
      const tFoot = tokenFootprint(target);
      const tcx = target.x + tFoot / 2, tcy = target.y + tFoot / 2;
      const alliesInMelee = allTokens.filter(t =>
        t.id !== attacker.id && t.faction === attacker.faction && t.hp > 0 &&
        !(t.conditions || []).some(c => ['Unconscious', 'Dying', 'Paralyzed', 'Petrified', 'Stunned'].includes(c.name)) &&
        gridDistance(t.x, t.y, tokenFootprint(t), target.x, target.y, tFoot) <= tokenReach(t, t.maxReach || 0)
      );
      if (!alliesInMelee.length) return false;
      const aFoot = tokenFootprint(attacker);
      const ax = (attacker.x + aFoot / 2) - tcx, ay = (attacker.y + aFoot / 2) - tcy;
      const aLen = Math.hypot(ax, ay) || 1;
      return alliesInMelee.some(ally => {
        const f = tokenFootprint(ally);
        const bx = (ally.x + f / 2) - tcx, by = (ally.y + f / 2) - tcy;
        const bLen = Math.hypot(bx, by) || 1;
        const dot = (ax / aLen) * (bx / bLen) + (ay / aLen) * (by / bLen);
        return dot <= -0.25; // roughly opposite / flanking angle
      });
    }

    function checkOpportunityAttacks(mover, fromX, fromY, toX, toY, allTokens) {
      const mFoot = tokenFootprint(mover);
      const provokers = [];
      for (const other of allTokens) {
        if (other.id === mover.id || other.faction === mover.faction) continue;
        if (other.hp <= 0 || !other.reactionAvailable) continue;
        const condNames = (other.conditions || []).map(c => c.name);
        if (['Unconscious', 'Dying', 'Paralyzed', 'Petrified', 'Stunned', 'Nauseated', 'Blind'].some(x => condNames.includes(x))) continue;
        const oFoot = tokenFootprint(other);
        const oReach = tokenReach(other, other.maxReach || 0);
        const wasInReach = gridDistance(fromX, fromY, mFoot, other.x, other.y, oFoot) <= oReach;
        const nowInReach = gridDistance(toX, toY, mFoot, other.x, other.y, oFoot) <= oReach;
        if (wasInReach && !nowInReach) {
          provokers.push(other);
        }
      }
      return provokers;
    }

    // ---- 37-Condition Rules Engine
    const CONDITION_RULES = {
      Bleeding: { startTick: { type: 'damage', amount: 1, dmgType: 'True', label: 'Bleeding (−1 Health)' } },
      Blind: { missSelf: 50, advAgainst: true, disEvasion: true, note: '50% miss chance (d100 ≥ 50 misses). Unaware of sight-based things; attacks vs Blind have ADV; DIS on Evasion.' },
      Burning: { resMod: { Fire: -20, Cold: 20 }, vulnUnlessResOrImm: 'Fire', startTick: { type: 'roll', dice: '2d6', dmgType: 'Fire', label: 'Burning (2d6 Fire)' }, cancelWith: ['Freezing'] },
      Charmed: { gmJudgment: true, note: 'Charmer gets +10 Charisma checks; will not do directly harmful acts.' },
      Corroding: { startTick: { type: 'halvePool', pool: 'pa', label: 'Corroding (halves Physical Armor / AV)' } },
      Crippled: { implies: ['Pinned'], canMove: false, note: 'Pinned and cannot use movement features or spells; can still be moved by others.' },
      Cursed: { atkDelta: -1, checkDelta: -1, zeroArmorForEffects: true, note: '−1 on all checks and attacks; treated as 0 armor for effects.' },
      Deaf: { note: 'Unaware of hearing-based things unless previously aware.' },
      Diseased: { disChecks: true, disAttacks: true, note: 'DIS on all checks & attacks; on damage, Body save DC 10 + damage or Nauseated.' },
      'Dominated (Charmed)': { gmJudgment: true, note: 'Follows all commands given by its charmer.' },
      Draining: { startTick: { type: 'halvePool', pool: 'ma', label: 'Draining (halves Magical Armor / AV)' } },
      Dying: { apMaxCap: 0, implies: ['Unconscious'], endTick: 'deathSave', note: '0 AP & Unconscious. End of turn: d100 ≤ Fort mod + level. Dies at 3 fails, 5 rounds, or −HP > Fort score.' },
      Exhausted: { implies: ['Tired'], stackable: true, physStatPerStack: -2, note: 'Tired + cumulative −2 to physical stats per stack. Past −10: DC 30 (+10 each) Body save or die.' },
      Fearful: { gmJudgment: true, disMind: true, disAttacks: true, escalateTo: 'Hopeless', cancelWith: ['Motivated', 'Inspired'], note: 'DIS on Resistance (Mind) & attacks while fear source is present. Twice → Hopeless.' },
      Freezing: { resMod: { Cold: -20, Fire: 20 }, vulnUnlessResOrImm: 'Cold', apMaxCap: 2, cancelWith: ['Burning'], note: 'Max AP 2, Cold −20 res (+vulnerable if unresisted), Fire +20 res.' },
      Grappling: { gmJudgment: true, note: 'Moves with target. Escape: 3 AP contested Overpower.' },
      Hastened: { apDelta: 1, speedMult: 2, acDelta: 2, cancelWith: ['Slowed'] },
      Hopeless: { implies: ['Fearful'], gmJudgment: true, checkDelta: -5, atkDelta: -5, cancelWith: ['Inspired'], note: '−5 (stacking −5 per fail) toward source; DIS vs Fearful.' },
      Inspired: { gmJudgment: true, checkDelta: 5, atkDelta: 5, cancelWith: ['Hopeless'], note: '+5 (stacking +5 per success) toward goal.' },
      Invisible: { missAgainst: 75, note: 'Unseen attackers roll d100 (≥ 75 misses); ADV on attacks vs creatures that cannot see you.' },
      'Knocked Down': { speedMult: 0.5, disEvasion: true, disAttacks: true, note: 'Half speed, DIS on Evasion & melee attacks/Overpower. Stand up costs 1 AP.' },
      Motivated: { gmJudgment: true, advMind: true, advAttacks: true, escalateTo: 'Inspired', cancelWith: ['Fearful', 'Hopeless'], note: 'ADV on Mind saves & attacks toward goal. Twice → Inspired.' },
      Nauseated: { wastesTurn: true, noReaction: true, note: 'Wastes AP vomiting; cannot take reactions.' },
      Paralyzed: { implies: ['Crippled'], apMaxCap: 0, canMove: false, note: 'Crippled & 0 AP.' },
      Petrified: { apMaxCap: 0, canMove: false, resAdd: { Piercing: 10, Slashing: 10, Bludgeoning: 10 }, note: '0 AP, Resist 10 Piercing/Slashing/Bludgeoning, Unaware.' },
      Pinned: { canMove: false, note: 'Cannot spend AP for the movement action.' },
      Poisoned: { disPhysChecks: true, note: 'DIS on checks using Finesse, Fortitude, or Strength.' },
      Possessed: { gmJudgment: true, note: 'Cannot spend AP normally; spend 2 AP for contested Mind save vs inhabitant.' },
      Severed: { blockSource: true, note: 'Cannot spend Mana/Stamina or use magic items.' },
      Shocked: { resMod: { Air: -10 }, vulnUnlessResOrImm: 'Air', startTick: { type: 'shockCheck', label: 'Shocked (d100 ≤ 50 wastes turn)' } },
      Shoved: { gmJudgment: true, note: 'Moved 1 m per point failed; > 2 m causes Knocked Down.' },
      Silenced: { blockSpeech: true, note: 'Cannot cast spells needing Words of Power or speak.' },
      Slowed: { apDelta: -1, speedMult: 0.5, acDelta: -2, cancelWith: ['Hastened'] },
      Stunned: { apMaxCap: 0, noReaction: true, note: '0 AP and cannot take reactions.' },
      Tired: { disPhysChecks: true, escalateTo: 'Exhausted', note: 'DIS on Str/Fin/Fort checks. Twice → Exhausted. Removed on Partial Rest.' },
      Unaware: { advAgainst: true, firstHitCrit: true, note: 'Attackers have ADV and first attack is a Critical Strike.' },
      Unconscious: { apMaxCap: 0, implies: ['Unaware'], autoCritAgainst: true, note: '0 AP, Unaware; hits are automatic Critical Strikes (Decisive eligible).' },
    };

    const CONDITIONS_TABLE = D.conditions.map(c => Object.assign({ name: c.name, text: c.text }, CONDITION_RULES[c.name] || {}));

    function applyCondition(currentList, condName, opts = {}) {
      const list = clone(currentList || []).map(x => (typeof x === 'string' ? { name: x, stacks: 1 } : x));
      const rule = CONDITION_RULES[condName] || {};
      const log = [];

      // Check cancel pairs first
      if (rule.cancelWith) {
        const hit = list.find(c => rule.cancelWith.includes(c.name));
        if (hit) {
          const next = list.filter(c => c.name !== hit.name);
          log.push(`${condName} cancelled ${hit.name}`);
          return { conditions: next, log, cancelled: hit.name };
        }
      }

      const existing = list.find(c => c.name === condName);
      if (existing) {
        if (rule.escalateTo) {
          const nextWithout = list.filter(c => c.name !== condName);
          log.push(`${condName} escalated to ${rule.escalateTo}`);
          const escRes = applyCondition(nextWithout, rule.escalateTo, opts);
          return { conditions: escRes.conditions, log: log.concat(escRes.log), escalatedTo: rule.escalateTo };
        }
        if (rule.stackable) {
          existing.stacks = (existing.stacks || 1) + 1;
          log.push(`${condName} stack increased to ${existing.stacks} (−${existing.stacks * 2} physical stats)`);
          return { conditions: list, log };
        }
        return { conditions: list, log: [`Already ${condName}`] };
      }

      list.push({
        name: condName,
        source: opts.source || '',
        expiresAtRound: opts.expiresAtRound || null,
        stacks: 1
      });
      log.push(`Gained ${condName}`);

      // Exhausted implies Tired
      if (rule.implies) {
        for (const imp of rule.implies) {
          if (!list.some(c => c.name === imp)) {
            list.push({ name: imp, source: `From ${condName}`, stacks: 1, implied: true });
          }
        }
      }
      return { conditions: list, log };
    }

    function removeCondition(currentList, condName) {
      return (currentList || [])
        .map(x => (typeof x === 'string' ? { name: x, stacks: 1 } : x))
        .filter(c => c.name !== condName);
    }

    function getConditionEffects(condList) {
      const list = (condList || []).map(x => (typeof x === 'string' ? { name: x, stacks: 1 } : x));
      const names = new Set(list.map(c => c.name));
      let apDelta = 0, apMaxCap = 99, speedMult = 1, canMove = true, acDelta = 0, atkDelta = 0, checkDelta = 0;
      let noReaction = false, missSelf = 0, missAgainst = 0, advAgainst = false, disEvasion = false, disAttacks = false, autoCritAgainst = false, firstHitCrit = false;
      let blockSource = false, blockSpeech = false, wastesTurn = false, zeroArmorForEffects = false;
      const resMod = {}, resAdd = {}, vulnUnlessResOrImm = new Set(), startTicks = [], gmChips = [];
      let exhaustedStacks = 0;

      for (const c of list) {
        const r = CONDITION_RULES[c.name];
        if (!r) continue;
        if (c.name === 'Exhausted') exhaustedStacks += (c.stacks || 1);
        if (r.apDelta) apDelta += r.apDelta;
        if (r.apMaxCap != null) apMaxCap = Math.min(apMaxCap, r.apMaxCap);
        if (r.speedMult != null) speedMult *= r.speedMult;
        if (r.canMove === false) canMove = false;
        if (r.acDelta) acDelta += r.acDelta;
        if (r.atkDelta) atkDelta += r.atkDelta;
        if (r.checkDelta) checkDelta += r.checkDelta;
        if (r.noReaction) noReaction = true;
        if (r.missSelf) missSelf = Math.max(missSelf, r.missSelf);
        if (r.missAgainst) missAgainst = Math.max(missAgainst, r.missAgainst);
        if (r.advAgainst) advAgainst = true;
        if (r.disEvasion) disEvasion = true;
        if (r.disAttacks) disAttacks = true;
        if (r.autoCritAgainst) autoCritAgainst = true;
        if (r.firstHitCrit) firstHitCrit = true;
        if (r.blockSource) blockSource = true;
        if (r.blockSpeech) blockSpeech = true;
        if (r.wastesTurn) wastesTurn = true;
        if (r.zeroArmorForEffects) zeroArmorForEffects = true;
        if (r.resMod) Object.entries(r.resMod).forEach(([k, v]) => { resMod[k] = (resMod[k] || 0) + v; });
        if (r.resAdd) Object.entries(r.resAdd).forEach(([k, v]) => { resAdd[k] = (resAdd[k] || 0) + v; });
        if (r.vulnUnlessResOrImm) vulnUnlessResOrImm.add(r.vulnUnlessResOrImm);
        if (r.startTick) startTicks.push(Object.assign({ condition: c.name }, r.startTick));
        if (r.gmJudgment) gmChips.push({ name: c.name, note: r.note || (COND_DATA[c.name] && COND_DATA[c.name].text) || '' });
      }

      const maxAp = Math.max(0, Math.min(apMaxCap, 6 + apDelta));
      return {
        names, maxAp, speedMult, canMove, acDelta, atkDelta, checkDelta, noReaction,
        missSelf, missAgainst, advAgainst, disEvasion, disAttacks, autoCritAgainst, firstHitCrit,
        blockSource, blockSpeech, wastesTurn, zeroArmorForEffects,
        resMod, resAdd, vulnUnlessResOrImm, startTicks, gmChips, exhaustedStacks
      };
    }

    // ---- Dice & Combat Resolution
    function defaultRng(sides) {
      return 1 + Math.floor(Math.random() * sides);
    }

    function parseDice(expr) {
      const m = String(expr || '').replace(/\s+/g, '').match(/^(\d*)d(\d+)([+-]\d+)?$/i);
      if (m) return { count: n(m[1]) || 1, sides: n(m[2]), flat: n(m[3]) };
      return { count: 0, sides: 0, flat: n(expr) };
    }

    function rollDice(expr, mult = 1, rng = defaultRng) {
      const p = parseDice(expr);
      const count = p.count * (mult || 1);
      const dice = [];
      for (let i = 0; i < count; i++) dice.push(rng(p.sides));
      const sum = dice.reduce((a, b) => a + b, 0) + (p.flat || 0);
      return { dice, sum, flat: p.flat || 0, count, sides: p.sides };
    }

    function rollD20(mode = 'normal', rng = defaultRng) {
      const a = rng(20);
      if (mode === 'normal') return { nat: a, rolls: [a], text: `d20(${a})` };
      const b = rng(20);
      const nat = mode === 'adv' ? Math.max(a, b) : Math.min(a, b);
      return { nat, rolls: [a, b], text: `${mode === 'adv' ? 'ADV' : 'DIS'}(${a}, ${b}) → ${nat}` };
    }

    function resolveAttack(params, rng = defaultRng) {
      const {
        atkMod = 0,
        dmgDice = '1d6',
        dmgFlat = 0,
        dmgType = 'Slashing',
        targetAc = 10,
        critChance = 10,
        deadly = 0,
        decisiveMult = 3,
        canCrit = true,
        mode = 'normal', // 'normal' | 'adv' | 'dis'
        flanking = false,
        rangedInMelee = false,
        coverAc = 0,
        missChanceSelf = 0,
        missChanceTarget = 0,
        targetUnaware = false,
        targetUnconscious = false,
        extraDice = [], // [{ dice, type, src }]
        isOffhand = false
      } = params;

      const d20 = rollD20(mode, rng);
      const modTotal = atkMod + (flanking ? 2 : 0) + (rangedInMelee ? -5 : 0);
      const totalAtk = d20.nat + modTotal;
      const effectiveAc = targetAc + coverAc;
      const hit = d20.nat !== 1 && (d20.nat === 20 || totalAtk >= effectiveAc);

      // Miss chance (highest only, does not stack)
      const highestMiss = Math.max(missChanceSelf, missChanceTarget);
      let missRoll = null;
      let missedByChance = false;
      if (hit && highestMiss > 0) {
        missRoll = rng(100);
        // Blind misses on >= 50 (50%); Invisible misses on >= 75 (25% hit, wait: rules say "On a 50 or higher, the attack automatically misses" = 51%, or missChance 20% = <=20. Keep standard d100 roll <= missChance OR rules-specific threshold!)
        missedByChance = missRoll <= highestMiss;
      }

      const decFrom = Math.max(2, 20 - Math.max(0, deadly));
      let strikeKind = 'normal'; // 'normal' | 'critical' | 'decisive'
      let critRoll = null;
      let mult = 1;
      let appliesCrippled = false;

      if (hit && !missedByChance && canCrit) {
        if (d20.nat >= decFrom) {
          critRoll = rng(100);
          if (critRoll <= critChance) {
            strikeKind = 'decisive';
            mult = decisiveMult || 3;
            appliesCrippled = true;
          } else {
            strikeKind = 'critical';
            mult = 2;
          }
        } else if (targetUnconscious) {
          critRoll = rng(100);
          if (critRoll <= critChance) {
            strikeKind = 'decisive';
            mult = decisiveMult || 3;
            appliesCrippled = true;
          } else {
            strikeKind = 'critical';
            mult = 2;
          }
        } else if (targetUnaware) {
          strikeKind = 'critical';
          mult = 2;
        } else {
          critRoll = rng(100);
          if (critRoll <= critChance) {
            strikeKind = 'critical';
            mult = 2;
          }
        }
      }

      const rolled = rollDice(dmgDice, mult, rng);
      let mainDamage = Math.max(0, rolled.sum + dmgFlat);
      if (isOffhand) mainDamage = Math.floor(mainDamage / 2);

      const extras = (extraDice || []).map(e => {
        const r = rollDice(e.dice, 1, rng); // magic trait dice are NEVER multiplied
        return { type: e.type, src: e.src || '', diceExpr: e.dice, dice: r.dice, total: r.sum };
      });

      return {
        d20,
        modTotal,
        totalAtk,
        effectiveAc,
        hit: hit && !missedByChance,
        rawHit: hit,
        highestMiss,
        missRoll,
        missedByChance,
        critRoll,
        critChance,
        decFrom,
        strikeKind,
        mult,
        appliesCrippled,
        rolled,
        dmgFlat,
        dmgType,
        mainDamage,
        extras
      };
    }

    function resolveDamage(target, amount, damageType, opts = {}) {
      const {
        isTrue = false,
        enchantedLevels = 0,
        vorpal = false,
        isMonster = false
      } = opts;

      let dmg = Math.max(0, n(amount));
      const steps = [`${dmg} ${damageType}${isTrue ? ' (True)' : ''}`];
      const typeLower = String(damageType || '').toLowerCase();
      const isPhysical = D.damageTypes.physical.map(x => x.toLowerCase()).includes(typeLower);
      const condFx = getConditionEffects(target.conditions || []);

      const immunes = (target.immunities || []).map(x => String(x).toLowerCase());
      const vulns = new Set((target.vulnerabilities || []).map(x => String(x).toLowerCase()));
      const baseRes = n((target.resistances || {})[damageType] || (target.resistances || {})[typeLower] || 0);
      const resDelta = n(condFx.resMod[damageType] || 0) + n(condFx.resAdd[damageType] || 0);

      // Conditional vulnerability from Burning/Freezing/Shocked if not immune or resistant
      if (condFx.vulnUnlessResOrImm.has(damageType) && !immunes.includes(typeLower) && baseRes <= 0) {
        vulns.add(typeLower);
      }

      // 1. Immunity
      if (immunes.includes(typeLower)) {
        if (vorpal && isPhysical) {
          steps.push('Vorpal/Piercing ignores physical immunity');
        } else {
          steps.push(`Immune to ${damageType} → 0`);
          return { finalDmg: 0, paLost: 0, maLost: 0, taLost: 0, hpLost: 0, steps, triggeredDying: false, failedDeathSave: false };
        }
      }

      // 2. Vulnerability (doubles)
      if (dmg > 0 && vulns.has(typeLower)) {
        dmg *= 2;
        steps.push(`Vulnerable to ${damageType} (×2) → ${dmg}`);
      }

      // 3. Resistance (minus Enchanted × 5; Vorpal/Piercing ignores physical resistance)
      let effRes = Math.max(0, baseRes + resDelta);
      if (vorpal && isPhysical && effRes > 0) {
        steps.push(`Vorpal/Piercing ignores ${effRes} physical resistance`);
        effRes = 0;
      } else if (effRes > 0 && enchantedLevels > 0) {
        const ignored = Math.min(effRes, enchantedLevels * ENCH_RES);
        effRes -= ignored;
        if (ignored > 0) steps.push(`Enchanted ${roman(enchantedLevels)} ignores ${ignored} resistance`);
      }
      if (dmg > 0 && effRes > 0) {
        dmg = Math.max(0, dmg - effRes);
        steps.push(`Resistance ${effRes} → ${dmg}`);
      }

      // 4. Armor absorption
      const align = alignAxis(target.alignment);
      const alignBypass = (damageType === 'Holy' && align === 'Evil') ||
                          (damageType === 'Unholy' && align === 'Good') ||
                          (damageType === 'Magic' && align === 'Neutral');
      if (alignBypass && !isTrue) steps.push(`${align} target: ${damageType} bypasses armor`);

      let paLost = 0, maLost = 0, taLost = 0, hpLost = 0;
      let curPa = n(target.pa), curMa = n(target.ma), curTa = n(target.ta), curAv = n(target.av);

      if (!isTrue && !alignBypass && dmg > 0) {
        if (isMonster) {
          const take = Math.min(curAv, dmg);
          if (take > 0) { curAv -= take; dmg -= take; paLost = take; steps.push(`Armor Value absorbs ${take}`); }
        } else if (isPhysical) {
          const take = Math.min(curPa, dmg);
          if (take > 0) { curPa -= take; dmg -= take; paLost = take; steps.push(`Physical Armor absorbs ${take}`); }
        } else {
          const take = Math.min(curMa, dmg);
          if (take > 0) { curMa -= take; dmg -= take; maLost = take; steps.push(`Magical Armor absorbs ${take}`); }
        }
      }

      if (dmg > 0 && curTa > 0) {
        const take = Math.min(curTa, dmg);
        curTa -= take; dmg -= take; taLost = take;
        steps.push(`True Armor absorbs ${take}`);
      }

      // 5. Health
      let triggeredDying = false, failedDeathSave = false;
      if (dmg > 0) {
        hpLost = dmg;
        steps.push(`Health −${hpLost}`);
        const newHp = n(target.hp) - hpLost;
        const alreadyDying = (target.conditions || []).some(c => (typeof c === 'string' ? c : c.name) === 'Dying');
        if (alreadyDying) {
          failedDeathSave = true;
          steps.push('Damage while Dying: +1 failed death save');
        } else if (newHp <= 0) {
          triggeredDying = true;
          steps.push(opts.nonlethal ? 'Nonlethal: Unconscious & stable at 0 HP' : 'Reduced to ≤ 0 HP: gains Dying');
        }
      }

      return {
        finalDmg: hpLost + paLost + maLost + taLost,
        paLost, maLost, taLost, hpLost,
        steps, triggeredDying, failedDeathSave
      };
    }

    function rollDeathSave(fortMod, level, rng = defaultRng) {
      const target = fortMod + level;
      const roll = rng(100);
      return { roll, target, success: roll <= target };
    }

    function computeEncounterBudget(partyLevels, monsters) {
      const partyBudget = partyLevels.reduce((a, lv) => a + n(lv), 0);
      const spent = monsters.reduce((a, m) => {
        const mult = m.tier === 'minion' ? 0.5 : m.tier === 'solo' ? 2 : 1;
        return a + n(m.tr) * mult;
      }, 0);
      let band = 'Empty';
      if (spent > 0 && partyBudget > 0) {
        const ratio = spent / partyBudget;
        if (ratio <= 0.65) band = 'Easy';
        else if (ratio <= 1.2) band = 'Normal';
        else if (ratio <= 1.75) band = 'Hard';
        else band = 'Deadly';
      }
      return { partyBudget, spent, band };
    }

    return {
      DATA: D,
      STAT_KEYS, STAT, CLASS_NAMES, RACE, WEAPON, ARMOR, SHIELD, SIZE, SKILL, COND_DATA,
      SPELL_BY_NAME, MAN_BY_NAME, FEAT_BY_NAME, DMG_TYPES, SAVE_STAT, SAVE_NAME,
      SIZE_INFO, CONDITION_RULES, CONDITIONS_TABLE,
      modOf, alignAxis, levelFromXp, activeClasses, raceInfo, adaptations,
      magicOf, magicTitle, parseFx, collectFx, compute, weaponData, weaponCalc,
      traitLevel, hasTrait, blankChar, exampleChar, newWeapon, defaultRules,
      tokenFootprint, tokenReach, gridDistance, distanceBetweenTokens, isFlanked, checkOpportunityAttacks,
      applyCondition, removeCondition, getConditionEffects,
      parseDice, rollDice, rollD20, resolveAttack, resolveDamage, rollDeathSave, computeEncounterBudget
    };
  }

  // If global SPARKS_DATA is already loaded, instantiate immediately; also expose createEngine for Node tests.
  const api = GLOBAL_DATA ? createEngine(GLOBAL_DATA, GLOBAL_SHOPS) : {};
  api.createEngine = createEngine;
  return api;
});
