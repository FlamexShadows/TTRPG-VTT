import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

// Load browser-style data scripts into a clean sandbox
const sandbox = { window: {}, console };
sandbox.window = sandbox;
vm.runInNewContext(fs.readFileSync('data/sparks-data.js', 'utf8'), sandbox);
vm.runInNewContext(fs.readFileSync('data/shops-data.js', 'utf8'), sandbox);
vm.runInNewContext(fs.readFileSync('data/monsters-data.js', 'utf8'), sandbox);

const { createEngine } = require('../engine/sparks-rules.js');
const R = createEngine(sandbox.SPARKS_DATA, sandbox.SPARKS_SHOPS);

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log(`  ✓ ${name}`);
}

console.log('Running Sparks of Dynasty Rules Tests...');

test('Brannoc Ashvale example character calculations match Basic Rules', () => {
  const c = R.exampleChar();
  const d = R.compute(c);
  assert.equal(d.level, 5);
  assert.equal(d.size.name, 'Large');
  assert.equal(d.stat.str.score, 25); // 12 base + 2 Orc + 4 Large + 5 Warrior5 + 2 lvl
  assert.equal(d.stat.str.mod, 8);
  assert.equal(d.stat.fort.score, 17); // 12 + 3 Warrior5 + 2 lvl
  assert.equal(d.stat.fort.mod, 4);
  assert.equal(d.hp.total, 34); // 5 * 6 + 4 = 34
  assert.equal(d.pa.total, 20); // 5 * 4 = 20
  assert.equal(d.ac.total, 25); // Chainmail 23 + Fin(2) = 25
  assert.equal(d.weapon[0].title, 'War Axe');
  assert.equal(d.weapon[0].atk.total, 13); // Str(+8) + Prof(5) = 13
  assert.equal(d.weapon[0].deadly.total, 2); // Deadly I (War Axe) + Deadly +1 (Weapon Expert Lv5)
  assert.equal(d.weapon[0].decFrom, 18);
});

test('Monster dataset built cleanly with sprites and stats', () => {
  assert.ok(sandbox.SPARKS_MONSTERS.length >= 240, 'Expected 240+ monsters');
  const colossus = sandbox.SPARKS_MONSTERS.find(m => m.name === 'Adamantine Siege-Colossus');
  assert.ok(colossus);
  assert.equal(colossus.tier, 'solo');
  assert.equal(colossus.size, 'Giant');
  assert.equal(colossus.maxTurns, 2);
  assert.equal(colossus.av, 230);
  assert.equal(colossus.ac, 48);
  assert.ok(colossus.sprite && colossus.sprite.endsWith('.png'));
});

test('Damage pipeline order: vulnerability, resistance, Enchanted, alignment bypass, True damage, AV', () => {
  // Evil target hit by Holy: bypasses Magical Armor, hits TA then HP
  const evilTarget = { alignment: 'Lawful Evil', hp: 30, pa: 20, ma: 25, ta: 5, resistances: {}, vulnerabilities: [], immunities: [], conditions: [] };
  const holyRes = R.resolveDamage(evilTarget, 12, 'Holy');
  assert.equal(holyRes.maLost, 0);
  assert.equal(holyRes.taLost, 5);
  assert.equal(holyRes.hpLost, 7);

  // Good target hit by Holy: hits Magical Armor
  const goodTarget = { alignment: 'Neutral Good', hp: 30, pa: 20, ma: 25, ta: 5, resistances: {}, vulnerabilities: [], immunities: [], conditions: [] };
  const holyOnGood = R.resolveDamage(goodTarget, 12, 'Holy');
  assert.equal(holyOnGood.maLost, 12);
  assert.equal(holyOnGood.hpLost, 0);

  // Vulnerability doubles BEFORE resistance; Enchanted II ignores 10 resistance
  const fireVuln = { alignment: 'True Neutral', hp: 50, pa: 0, ma: 10, ta: 0, resistances: { Fire: 15 }, vulnerabilities: ['Fire'], immunities: [], conditions: [] };
  const fireHit = R.resolveDamage(fireVuln, 10, 'Fire', { enchantedLevels: 2 });
  // 10 * 2 = 20; res 15 - 10 = 5 -> 15; MA absorbs 10 -> 5 HP
  assert.equal(fireHit.maLost, 10);
  assert.equal(fireHit.hpLost, 5);

  // Vorpal ignores physical immunity & resistance
  const immuneTarget = { alignment: 'True Neutral', hp: 20, pa: 0, av: 10, ma: 0, ta: 0, resistances: { Slashing: 20 }, vulnerabilities: [], immunities: ['Slashing'], conditions: [] };
  const vorpHit = R.resolveDamage(immuneTarget, 15, 'Slashing', { vorpal: true, isMonster: true });
  assert.equal(vorpHit.paLost, 10);
  assert.equal(vorpHit.hpLost, 5);
});

test('Critical and Decisive Strike mechanics & magic dice non-multiplication', () => {
  // Sequence: d20=19, critRoll=10 (<= critChance 15), dmgDice 1d10 -> 7,7,7 (x3), extra 1d8 -> 4 (NOT x3)
  const seq = [19, 10, 7, 7, 7, 4];
  let idx = 0;
  const rng = () => seq[idx++];
  const res = R.resolveAttack({
    atkMod: 5, dmgDice: '1d10', dmgFlat: 4, targetAc: 15, critChance: 15, deadly: 1,
    extraDice: [{ dice: '1d8', type: 'Fire', src: 'Flaming' }]
  }, rng);
  assert.equal(res.hit, true);
  assert.equal(res.strikeKind, 'decisive');
  assert.equal(res.mult, 3);
  assert.equal(res.appliesCrippled, true);
  assert.equal(res.mainDamage, 25); // 21 + 4
  assert.equal(res.extras[0].total, 4);

  // Nat 20 with failed d100 crit roll -> Critical x2 (not Decisive)
  const seq2 = [20, 90, 5, 6];
  idx = 0;
  const res2 = R.resolveAttack({ atkMod: 2, dmgDice: '1d8', dmgFlat: 2, targetAc: 20, critChance: 15 }, () => seq2[idx++]);
  assert.equal(res2.strikeKind, 'critical');
  assert.equal(res2.mult, 2);
  assert.equal(res2.appliesCrippled, false);
  assert.equal(res2.mainDamage, 13);
});

test('Condition engine: all 37 conditions, cancel pairs, escalations, and AP modifiers', () => {
  assert.equal(R.CONDITIONS_TABLE.length, 37);

  // Cancel Burning <-> Freezing
  let c = R.applyCondition([], 'Burning').conditions;
  let res = R.applyCondition(c, 'Freezing');
  assert.equal(res.cancelled, 'Burning');
  assert.equal(res.conditions.length, 0);

  // Escalation Tired x2 -> Exhausted (which implies Tired)
  c = R.applyCondition([], 'Tired').conditions;
  res = R.applyCondition(c, 'Tired');
  assert.equal(res.escalatedTo, 'Exhausted');
  assert.ok(res.conditions.some(x => x.name === 'Exhausted'));
  assert.ok(res.conditions.some(x => x.name === 'Tired'));

  // AP modifiers
  assert.equal(R.getConditionEffects([{ name: 'Hastened' }]).maxAp, 7);
  assert.equal(R.getConditionEffects([{ name: 'Slowed' }]).maxAp, 5);
  assert.equal(R.getConditionEffects([{ name: 'Freezing' }]).maxAp, 2);
  assert.equal(R.getConditionEffects([{ name: 'Paralyzed' }]).maxAp, 0);
});

test('Spatial distance, Flanking, and Opportunity Attacks', () => {
  const boss = { id: 'b', x: 5, y: 5, size: 'Giant', faction: 'enemy', hp: 100, reactionAvailable: true, conditions: [] }; // occupies 5..8, 5..8
  const hero1 = { id: 'h1', x: 4, y: 6, size: 'Medium', faction: 'party', hp: 30, reactionAvailable: true, conditions: [] };
  const hero2 = { id: 'h2', x: 9, y: 6, size: 'Medium', faction: 'party', hp: 30, reactionAvailable: true, conditions: [] };
  assert.equal(R.distanceBetweenTokens(hero1, boss), 1);
  assert.equal(R.isFlanked(hero1, boss, [boss, hero1, hero2]), true);
  // Hero1 moves out of Giant's 3m reach (to x=0) -> provokes OA
  const provokers = R.checkOpportunityAttacks(hero1, 4, 6, 0, 6, [boss, hero1, hero2]);
  assert.equal(provokers.length, 1);
  assert.equal(provokers[0].id, 'b');
});

console.log(`\nAll ${passed} test suites passed!`);
