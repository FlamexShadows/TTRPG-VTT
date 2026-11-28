use crate::conditions::{apply_condition, get_condition_effects, remove_condition, StartTickKind};
use crate::models::{
    AttackSpec, DyingState, GameState, InitiativeSlot, Light, LogEntry, MapState,
    MonsterTemplate, NamedAbility, Saves, StatPair, StatsBlock, Token, TokenPermissions, Wall,
};
use crate::rules::{
    compute_encounter_budget, default_rng_fn, mod_of, resolve_damage, roll_dice_with, DamageResult,
};
use std::collections::HashMap;

pub fn uid(prefix: &str) -> String {
    let n: u64 = rand::random();
    format!("{}_{:08x}", prefix, (n & 0xffff_ffff) as u32)
}

pub fn load_monsters() -> Vec<MonsterTemplate> {
    let raw = std::fs::read_to_string("data/monsters.json").unwrap_or_else(|_| "[]".to_string());
    serde_json::from_str(&raw).unwrap_or_default()
}

pub fn push_log(st: &mut GameState, title: &str, detail: &str, kind: &str) {
    st.log.insert(
        0,
        LogEntry {
            id: uid("log"),
            kind: kind.to_string(),
            title: title.to_string(),
            detail: detail.to_string(),
            round: st.round,
        },
    );
    if st.log.len() > 80 {
        st.log.truncate(80);
    }
}

pub fn refresh_derived(st: &mut GameState, can_undo: bool, can_redo: bool) {
    st.budget = Some(compute_encounter_budget(&st.tokens));
    st.can_undo = can_undo;
    st.can_redo = can_redo;
}

pub fn make_brannoc(level: i32) -> Token {
    // Brannoc Ashvale — Level 5 (or 6) Orc Warrior (Twin Blades) from Basic Rules & character-sheet.js
    let str_score = if level >= 6 { 26 } else { 25 };
    let fort_score = 17;
    let fin_score = 12;
    let wits_score = 11;
    let str_m = mod_of(str_score);
    let fin_m = mod_of(fin_score);
    let fort_m = mod_of(fort_score);
    let wits_m = mod_of(wits_score);
    let hp = level * 6 + fort_m;
    let pa = 5 * fort_m;
    let ac = 23 + fin_m;
    let stam = level + fort_m;
    let deadly = if level >= 5 { 2 } else { 1 };
    Token {
        id: uid("pc"),
        kind: "pc".into(),
        faction: "party".into(),
        name: "Brannoc Ashvale".into(),
        base_name: "Brannoc Ashvale".into(),
        tier: "".into(),
        tr: 0,
        size: "Large".into(),
        creature_type: "Humanoid".into(),
        alignment: "Chaotic Neutral".into(),
        level,
        x: 3,
        y: 7,
        hp,
        max_hp: hp,
        pa,
        max_pa: pa,
        ma: 0,
        max_ma: 0,
        ta: 0,
        max_ta: 0,
        av: 0,
        max_av: 0,
        mana: 0,
        max_mana: 0,
        stamina: stam,
        max_stamina: stam,
        ac,
        speed: 5,
        crit_chance: wits_score,
        init_mod: wits_m,
        initiative: 0,
        vision: "Normal".into(),
        saves: Saves {
            evasion: fin_m + (level / 2),
            body: fort_m + level,
            mind: wits_m + (level / 3),
        },
        stats: StatsBlock {
            str: StatPair { score: str_score, modifier: str_m },
            fin: StatPair { score: fin_score, modifier: fin_m },
            fort: StatPair { score: fort_score, modifier: fort_m },
            int: StatPair { score: 9, modifier: 0 },
            wits: StatPair { score: wits_score, modifier: wits_m },
            cha: StatPair { score: 8, modifier: 0 },
            mem: Some(StatPair { score: 10, modifier: 1 }),
        },
        resistances: HashMap::new(),
        immunities: vec![],
        vulnerabilities: vec![],
        conditions: vec![],
        dying: DyingState::default(),
        ap: 6,
        max_ap: 6,
        ap_owed: 0,
        move_pool: 0,
        reaction_available: true,
        max_turns: 1,
        second_phase_triggered: false,
        unbreakable_used_this_round: false,
        hidden: false,
        permissions: TokenPermissions::default(),
        race: "Orc".into(),
        color: "#2b6c5c".into(),
        sprite: None,
        max_reach: 0,
        attacks: vec![
            AttackSpec {
                name: "War Axe".into(),
                ap: 3,
                is_spell: false,
                atk_mod: str_m + level,
                dice: "2d4".into(),
                flat: str_m,
                dmg_type: "Slashing".into(),
                extra: vec![],
                range: 2,
                ranged: false,
                reach: 0,
                deadly,
                enchanted: 0,
                vorpal: false,
                decisive_mult: 3,
                traits: vec!["Two Handed".into(), "Deadly I".into()],
                magic_bonus: 0,
                magic_traits: vec![],
                note: "Grandfather's axe".into(),
            },
            AttackSpec {
                name: "Throwing Axe".into(),
                ap: 3,
                is_spell: false,
                atk_mod: str_m + level,
                dice: "1d4".into(),
                flat: str_m,
                dmg_type: "Slashing".into(),
                extra: vec![],
                range: 10,
                ranged: true,
                reach: 0,
                deadly: if level >= 5 { 1 } else { 0 },
                enchanted: 0,
                vorpal: false,
                decisive_mult: 3,
                traits: vec!["Thrown (10)".into()],
                magic_bonus: 0,
                magic_traits: vec![],
                note: "".into(),
            },
        ],
        actions: vec![],
        abilities: vec![],
        spells: vec![],
        maneuvers: vec![
            NamedAbility {
                name: "Impale".into(),
                school: "Martial".into(),
                tier: "Basic".into(),
                notes: "5 Stamina · Pierce armor".into(),
            },
            NamedAbility {
                name: "Overwhelm".into(),
                school: "Martial".into(),
                tier: "Basic".into(),
                notes: "5 Stamina · Knock Down check".into(),
            },
        ],
    }
}

pub fn make_lyra(level: i32) -> Token {
    let int_score = if level >= 6 { 22 } else { 20 };
    let int_m = mod_of(int_score);
    let fin_m = 2;
    let fort_m = 0;
    let wits_m = 2;
    let hp = level * 3 + fort_m;
    let ma = 5 * int_m;
    let mana = level * 4 + 0;
    Token {
        id: uid("pc"),
        kind: "pc".into(),
        faction: "party".into(),
        name: "Lyra Vance".into(),
        base_name: "Lyra Vance".into(),
        tier: "".into(),
        tr: 0,
        size: "Medium".into(),
        creature_type: "Humanoid".into(),
        alignment: "Neutral Good".into(),
        level,
        x: 2,
        y: 10,
        hp,
        max_hp: hp,
        pa: 0,
        max_pa: 0,
        ma,
        max_ma: ma,
        ta: 0,
        max_ta: 0,
        av: 0,
        max_av: 0,
        mana,
        max_mana: mana,
        stamina: 0,
        max_stamina: 0,
        ac: 15 + fin_m,
        speed: 5,
        crit_chance: 12,
        init_mod: wits_m,
        initiative: 0,
        vision: "Normal".into(),
        saves: Saves {
            evasion: fin_m + (level / 2),
            body: fort_m + (level / 3),
            mind: wits_m + level,
        },
        stats: StatsBlock {
            str: StatPair { score: 8, modifier: 0 },
            fin: StatPair { score: 12, modifier: fin_m },
            fort: StatPair { score: 8, modifier: fort_m },
            int: StatPair { score: int_score, modifier: int_m },
            wits: StatPair { score: 12, modifier: wits_m },
            cha: StatPair { score: 9, modifier: 0 },
            mem: Some(StatPair { score: 15, modifier: 3 }),
        },
        resistances: HashMap::new(),
        immunities: vec![],
        vulnerabilities: vec![],
        conditions: vec![],
        dying: DyingState::default(),
        ap: 6,
        max_ap: 6,
        ap_owed: 0,
        move_pool: 0,
        reaction_available: true,
        max_turns: 1,
        second_phase_triggered: false,
        unbreakable_used_this_round: false,
        hidden: false,
        permissions: TokenPermissions::default(),
        race: "Half Elf".into(),
        color: "#36588c".into(),
        sprite: None,
        max_reach: 0,
        attacks: vec![
            AttackSpec {
                name: "Fire Bolt (Spell)".into(),
                ap: 3,
                is_spell: true,
                atk_mod: level + int_m,
                dice: "2d8".into(),
                flat: 0,
                dmg_type: "Fire".into(),
                extra: vec![],
                range: 20,
                ranged: true,
                reach: 0,
                deadly: 0,
                enchanted: 0,
                vorpal: false,
                decisive_mult: 3,
                traits: vec!["Ranged (20)".into()],
                magic_bonus: 0,
                magic_traits: vec![],
                note: "".into(),
            },
            AttackSpec {
                name: "Rapier".into(),
                ap: 3,
                is_spell: false,
                atk_mod: fin_m + level,
                dice: "1d6".into(),
                flat: fin_m,
                dmg_type: "Piercing".into(),
                extra: vec![],
                range: 1,
                ranged: false,
                reach: 0,
                deadly: 1,
                enchanted: 0,
                vorpal: false,
                decisive_mult: 3,
                traits: vec!["Light".into(), "Deadly".into()],
                magic_bonus: 0,
                magic_traits: vec![],
                note: "".into(),
            },
        ],
        actions: vec![],
        abilities: vec![],
        spells: vec![
            NamedAbility { name: "Arcane Bolts".into(), school: "Arcanomancy".into(), tier: "Minor".into(), notes: "15m, 3 AP, 3d4 Magic".into() },
            NamedAbility { name: "Columns of Fire".into(), school: "Pyromancy".into(), tier: "Minor".into(), notes: "3m circle AoE, Evasion save, 3d6 Fire".into() },
            NamedAbility { name: "Chilling Touch".into(), school: "Hydromancy".into(), tier: "Minor".into(), notes: "Cold + Slowed".into() },
        ],
        maneuvers: vec![],
    }
}

pub fn make_kaelen(level: i32) -> Token {
    let fin_score = if level >= 6 { 21 } else { 20 };
    let fin_m = mod_of(fin_score);
    let wits_m = 4;
    let fort_m = 1;
    let hp = level * 4 + fort_m;
    let pa = 5 * fort_m;
    let sta = level * 2 + fort_m;
    Token {
        id: uid("pc"),
        kind: "pc".into(),
        faction: "party".into(),
        name: "Kaelen Thorne".into(),
        base_name: "Kaelen Thorne".into(),
        tier: "".into(),
        tr: 0,
        size: "Medium".into(),
        creature_type: "Humanoid".into(),
        alignment: "True Neutral".into(),
        level,
        x: 2,
        y: 5,
        hp,
        max_hp: hp,
        pa,
        max_pa: pa,
        ma: 0,
        max_ma: 0,
        ta: 0,
        max_ta: 0,
        av: 0,
        max_av: 0,
        mana: 0,
        max_mana: 0,
        stamina: sta,
        max_stamina: sta,
        ac: 17 + fin_m,
        speed: 5,
        crit_chance: 17,
        init_mod: wits_m,
        initiative: 0,
        vision: "Normal".into(),
        saves: Saves {
            evasion: fin_m + (level / 3),
            body: fort_m + level,
            mind: wits_m + (level / 2),
        },
        stats: StatsBlock {
            str: StatPair { score: 8, modifier: 0 },
            fin: StatPair { score: fin_score, modifier: fin_m },
            fort: StatPair { score: 11, modifier: fort_m },
            int: StatPair { score: 9, modifier: 0 },
            wits: StatPair { score: 17, modifier: wits_m },
            cha: StatPair { score: 8, modifier: 0 },
            mem: Some(StatPair { score: 8, modifier: 0 }),
        },
        resistances: HashMap::new(),
        immunities: vec![],
        vulnerabilities: vec![],
        conditions: vec![],
        dying: DyingState::default(),
        ap: 6,
        max_ap: 6,
        ap_owed: 0,
        move_pool: 0,
        reaction_available: true,
        max_turns: 1,
        second_phase_triggered: false,
        unbreakable_used_this_round: false,
        hidden: false,
        permissions: TokenPermissions::default(),
        race: "Human".into(),
        color: "#7a5828".into(),
        sprite: None,
        max_reach: 0,
        attacks: vec![
            AttackSpec {
                name: "Heavy Bow".into(),
                ap: 3,
                is_spell: false,
                atk_mod: fin_m + level,
                dice: "1d10".into(),
                flat: fin_m,
                dmg_type: "Piercing".into(),
                extra: vec![],
                range: 30,
                ranged: true,
                reach: 0,
                deadly: 0,
                enchanted: 0,
                vorpal: false,
                decisive_mult: 3,
                traits: vec!["Ranged (30)".into(), "Two Handed".into(), "Skilled".into()],
                magic_bonus: 0,
                magic_traits: vec![],
                note: "".into(),
            },
            AttackSpec {
                name: "Arming Sword".into(),
                ap: 3,
                is_spell: false,
                atk_mod: fin_m + level,
                dice: "1d8".into(),
                flat: fin_m,
                dmg_type: "Slashing".into(),
                extra: vec![],
                range: 1,
                ranged: false,
                reach: 0,
                deadly: 1,
                enchanted: 0,
                vorpal: false,
                decisive_mult: 3,
                traits: vec!["Deadly I".into()],
                magic_bonus: 0,
                magic_traits: vec![],
                note: "".into(),
            },
        ],
        actions: vec![],
        abilities: vec![],
        spells: vec![],
        maneuvers: vec![NamedAbility {
            name: "Barrage".into(),
            school: "Hunter".into(),
            tier: "Basic".into(),
            notes: "4 AP, 4m square, Evasion save, 6d6+Fin".into(),
        }],
    }
}

pub fn token_from_monster(m: &MonsterTemplate, x: i32, y: i32, suffix: &str) -> Token {
    let get_stat = |k: &str| *m.stats.get(k).unwrap_or(&8);
    let str_s = get_stat("str");
    let fin_s = get_stat("fin");
    let fort_s = get_stat("fort");
    let int_s = get_stat("int");
    let wits_s = get_stat("wits");
    let cha_s = get_stat("cha");
    let speed = *m.speeds.get("walk").unwrap_or(&5);
    let vision = if m.senses.to_lowercase().contains("true vision") {
        "True Vision"
    } else if m.senses.to_lowercase().contains("supernatural") {
        "Supernatural Vision"
    } else if m.senses.to_lowercase().contains("witch") {
        "Witch Sight"
    } else if m.senses.to_lowercase().contains("blind") {
        "Blind Sight"
    } else if m.senses.to_lowercase().contains("dark") {
        "Dark Sight"
    } else {
        "Normal"
    }
    .to_string();

    let attacks: Vec<AttackSpec> = m
        .attacks
        .iter()
        .map(|a| {
            let mut a2 = a.clone();
            a2.deadly = a2.traits.iter().filter(|t| t.to_lowercase().starts_with("deadly")).count() as i32;
            a2.enchanted = a2.magic_traits.iter().filter(|t| t.to_lowercase().contains("enchanted")).count() as i32;
            a2.vorpal = a2.magic_traits.iter().any(|t| {
                let l = t.to_lowercase();
                l.contains("vorpal") || l.contains("piercing")
            });
            a2.decisive_mult = 3;
            a2
        })
        .collect();
    let max_reach = attacks.iter().map(|a| a.reach).max().unwrap_or(0);
    let mana = m
        .spells
        .as_ref()
        .and_then(|v| v.get("mana").and_then(|x| x.as_i64()))
        .unwrap_or(0) as i32;
    let stamina = m
        .maneuvers
        .as_ref()
        .and_then(|v| v.get("stamina").and_then(|x| x.as_i64()))
        .unwrap_or(0) as i32;
    let mut imm = m.immunities.clone();
    imm.extend(m.cond_immunities.clone());

    Token {
        id: uid("mon"),
        kind: "monster".into(),
        faction: "enemy".into(),
        name: if suffix.is_empty() {
            m.name.clone()
        } else {
            format!("{} {}", m.name, suffix)
        },
        base_name: m.name.clone(),
        tier: m.tier.clone(),
        tr: m.tr,
        size: m.size.clone(),
        creature_type: m.creature_type.clone(),
        alignment: m.alignment.clone(),
        level: m.tr,
        x,
        y,
        hp: m.hp,
        max_hp: m.hp,
        pa: 0,
        max_pa: 0,
        ma: 0,
        max_ma: 0,
        ta: 0,
        max_ta: 0,
        av: m.av,
        max_av: m.av,
        mana,
        max_mana: mana,
        stamina,
        max_stamina: stamina,
        ac: m.ac,
        speed,
        crit_chance: wits_s.max(0),
        init_mod: mod_of(wits_s),
        initiative: 0,
        vision,
        saves: m.saves.clone(),
        stats: StatsBlock {
            str: StatPair { score: str_s, modifier: mod_of(str_s) },
            fin: StatPair { score: fin_s, modifier: mod_of(fin_s) },
            fort: StatPair { score: fort_s, modifier: mod_of(fort_s) },
            int: StatPair { score: int_s, modifier: mod_of(int_s) },
            wits: StatPair { score: wits_s, modifier: mod_of(wits_s) },
            cha: StatPair { score: cha_s, modifier: mod_of(cha_s) },
            mem: None,
        },
        resistances: m.resistances.clone(),
        immunities: imm,
        vulnerabilities: m.vulnerabilities.clone(),
        conditions: vec![],
        dying: DyingState::default(),
        ap: 6,
        max_ap: 6,
        ap_owed: 0,
        move_pool: 0,
        reaction_available: true,
        max_turns: m.max_turns.max(if m.tier == "solo" { 2 } else { 1 }),
        second_phase_triggered: false,
        unbreakable_used_this_round: false,
        hidden: false,
        permissions: TokenPermissions::default(),
        race: "".into(),
        color: if m.tier == "solo" {
            "#98221f".into()
        } else {
            "#6e241b".into()
        },
        sprite: m.sprite.clone(),
        max_reach,
        attacks,
        actions: m.actions.clone(),
        abilities: m.abilities.clone(),
        spells: vec![],
        maneuvers: vec![],
    }
}

pub fn build_initiative_order(tokens: &mut [Token]) -> Vec<InitiativeSlot> {
    let mut order = Vec::new();
    for t in tokens.iter_mut() {
        let roll = default_rng_fn(20) + t.init_mod;
        t.initiative = roll;
        order.push(InitiativeSlot {
            token_id: t.id.clone(),
            roll,
            slot: 1,
        });
    }
    order.sort_by(|a, b| b.roll.cmp(&a.roll));
    let solos: Vec<(String, i32)> = tokens
        .iter()
        .filter(|t| t.max_turns > 1)
        .map(|t| (t.id.clone(), t.initiative))
        .collect();
    for (id, roll) in solos {
        if let Some(idx) = order.iter().position(|o| o.token_id == id) {
            let half = (order.len() / 2).max(1);
            let insert_at = (idx + half) % (order.len() + 1);
            order.insert(
                insert_at,
                InitiativeSlot {
                    token_id: id,
                    roll,
                    slot: 2,
                },
            );
        }
    }
    order
}

/// Inserts a newly added token into the existing initiative list sorted by roll,
/// preserving which combatant currently holds `turn_index`.
pub fn insert_token_in_initiative(st: &mut GameState, token_id: &str, roll: i32, max_turns: i32) {
    let active_slot = st.initiative.get(st.turn_index).cloned();
    let pos = st
        .initiative
        .iter()
        .position(|s| roll > s.roll)
        .unwrap_or(st.initiative.len());
    st.initiative.insert(
        pos,
        InitiativeSlot {
            token_id: token_id.to_string(),
            roll,
            slot: 1,
        },
    );
    if max_turns > 1 {
        let half = (st.initiative.len() / 2).max(1);
        let pos2 = (pos + half) % (st.initiative.len() + 1);
        st.initiative.insert(
            pos2,
            InitiativeSlot {
                token_id: token_id.to_string(),
                roll,
                slot: 2,
            },
        );
    }
    if let Some(cur) = active_slot {
        if let Some(new_idx) = st
            .initiative
            .iter()
            .position(|s| s.token_id == cur.token_id && s.slot == cur.slot)
        {
            st.turn_index = new_idx;
        }
    }
}

pub fn build_scenario(kind: &str, catalog: &[MonsterTemplate]) -> GameState {
    let is_colossus = kind == "colossus";
    let cols = 24;
    let rows = 18;
    let mut walls = Vec::new();
    let pillars: &[[i32; 2]] = if is_colossus {
        &[[6, 5], [17, 5], [6, 12], [17, 12]]
    } else {
        &[[7, 6], [7, 11], [15, 6], [15, 11]]
    };
    for [x, y] in pillars {
        let (fx, fy) = (*x as f64, *y as f64);
        walls.push(Wall { x1: fx, y1: fy, x2: fx + 1.0, y2: fy });
        walls.push(Wall { x1: fx + 1.0, y1: fy, x2: fx + 1.0, y2: fy + 1.0 });
        walls.push(Wall { x1: fx + 1.0, y1: fy + 1.0, x2: fx, y2: fy + 1.0 });
        walls.push(Wall { x1: fx, y1: fy + 1.0, x2: fx, y2: fy });
    }
    for [x1, y1, x2, y2] in [[4, 3, 9, 3], [14, 3, 19, 3], [4, 15, 9, 15], [14, 15, 19, 15]] {
        walls.push(Wall {
            x1: x1 as f64,
            y1: y1 as f64,
            x2: x2 as f64,
            y2: y2 as f64,
        });
    }
    let difficult = vec![
        "10,7".into(), "11,7".into(), "10,8".into(), "13,10".into(), "14,10".into(), "13,11".into(),
    ];
    let lights = vec![
        Light { x: 12.0, y: 5.0, bright: 5.0, dim: 9.0, color: Some("#ffae42".into()) },
        Light { x: 12.0, y: 12.0, bright: 5.0, dim: 9.0, color: Some("#ffae42".into()) },
    ];

    let lv = if is_colossus { 6 } else { 5 };
    let mut knight = make_brannoc(lv);
    knight.id = "pc_knight".into();
    knight.name = "Sir Aldric (Knight)".into();
    knight.base_name = "Sir Aldric".into();
    knight.race = "Human".into();
    knight.alignment = "Lawful Good".into();
    knight.x = 11;
    knight.y = 8;
    knight.color = "#4b5e78".into();
    knight.sprite = Some("assets/tokens/Brimstone Knight 8x.png".into());
    knight.max_reach = 2;
    knight.attacks = vec![
        AttackSpec {
            name: "Greatsword".into(),
            ap: 3,
            is_spell: false,
            atk_mod: mod_of(18) + lv + 1,
            dice: "2d6".into(),
            flat: mod_of(18) + 1,
            dmg_type: "Slashing".into(),
            extra: vec![],
            range: 2,
            ranged: false,
            reach: 2,
            deadly: 0,
            enchanted: 1,
            vorpal: false,
            decisive_mult: 3,
            traits: vec!["Two Handed".into(), "Reach 2".into()],
            magic_bonus: 1,
            magic_traits: vec!["Enchanted I".into()],
            note: "Knight's greatsword".into(),
        },
        AttackSpec {
            name: "Pommel Strike".into(),
            ap: 2,
            is_spell: false,
            atk_mod: mod_of(18) + lv,
            dice: "1d6".into(),
            flat: mod_of(18),
            dmg_type: "Bludgeoning".into(),
            extra: vec![],
            range: 1,
            ranged: false,
            reach: 1,
            deadly: 0,
            enchanted: 0,
            vorpal: false,
            decisive_mult: 3,
            traits: vec![],
            magic_bonus: 0,
            magic_traits: vec![],
            note: "Quick off-balance blow".into(),
        },
    ];
    let mut tokens = vec![knight, make_brannoc(lv), make_lyra(lv), make_kaelen(lv)];
    if !is_colossus {
        let mut flame = make_lyra(lv);
        flame.id = "fx_flame".into();
        flame.name = "Living Flame (PixelFX)".into();
        flame.base_name = "Living Flame".into();
        flame.x = 10;
        flame.y = 9;
        flame.color = "#d46b1e".into();
        flame.sprite = Some("assets/tokens/pixelfx_torch.png".into());
        tokens.push(flame);
    }

    let find = |name: &str, tier: &str| -> Option<&MonsterTemplate> {
        catalog
            .iter()
            .find(|m| m.name.eq_ignore_ascii_case(name))
            .or_else(|| catalog.iter().find(|m| m.tier == tier))
    };

    if is_colossus {
        if let Some(hydra) = find("Bog-Lurker Hydra", "solo") {
            tokens.push(token_from_monster(hydra, 15, 7, ""));
        }
        if let Some(thorn) = find("Bramble Thornling", "minion") {
            tokens.push(token_from_monster(thorn, 13, 5, "#1"));
            tokens.push(token_from_monster(thorn, 13, 12, "#2"));
        }
    } else {
        if let Some(wolf) = find("Ashwood Dire Wolf", "elite") {
            tokens.push(token_from_monster(wolf, 14, 8, ""));
        }
        if let Some(hexer) = find("Goblin Hexer", "elite") {
            tokens.push(token_from_monster(hexer, 18, 8, ""));
        }
        if let Some(skulker) = find("Goblin Skulker", "elite") {
            tokens.push(token_from_monster(skulker, 15, 4, ""));
        }
        if let Some(hound) = find("Ash-Bone Hound", "minion") {
            tokens.push(token_from_monster(hound, 12, 6, "#1"));
            tokens.push(token_from_monster(hound, 12, 11, "#2"));
        }
    }

    let initiative = build_initiative_order(&mut tokens);
    let selected_id = initiative.first().map(|s| s.token_id.clone());
    let title = if is_colossus {
        "Sanctum of the Hydra"
    } else {
        "Ruined Chapel Ambush"
    };

    let mut st = GameState {
        version: 1,
        scenario: kind.to_string(),
        map: MapState {
            title: title.to_string(),
            cols,
            rows,
            image_data_url: None,
            offset_x: 0,
            offset_y: 0,
            cell_px: 48,
            walls,
            portals: vec![],
            difficult,
            lights,
            ambient: "bright".into(),
            darkness: vec![],
        },
        tokens,
        combat_active: false,
        initiative,
        turn_index: 0,
        round: 1,
        selected_id,
        log: vec![],
        budget: None,
        can_undo: false,
        can_redo: false,
    };
    push_log(
        &mut st,
        &format!("{} loaded (Rust Engine)", title),
        "Drag tokens to move (1 sq = 1 m), click an attack to target & confirm, or drop any of 249 monsters.",
        "info",
    );
    refresh_derived(&mut st, false, false);
    st
}

pub fn check_token_death(tok: &mut Token) -> Option<String> {
    let is_dying = tok.conditions.iter().any(|c| c.name == "Dying");
    let max_rounds = if tok.race == "Deadspawn" {
        5 + tok.level
    } else {
        5
    };
    if is_dying
        && (tok.dying.fails >= 3
            || -tok.hp > tok.stats.fort.score
            || tok.dying.rounds >= max_rounds)
    {
        tok.dying.dead = true;
        return Some(format!(
            "☠ {} has died (Fails {}/3, HP {}, Rounds {}/{})",
            tok.name, tok.dying.fails, tok.hp, tok.dying.rounds, max_rounds
        ));
    }
    None
}

pub fn apply_damage_result_to_token(tok: &mut Token, res: &DamageResult) -> Vec<String> {
    let mut notes = Vec::new();
    if tok.kind == "monster" {
        tok.av = (tok.av - res.pa_lost - res.ma_lost).max(0);
    } else {
        tok.pa = (tok.pa - res.pa_lost).max(0);
        tok.ma = (tok.ma - res.ma_lost).max(0);
    }
    tok.ta = (tok.ta - res.ta_lost).max(0);
    tok.hp -= res.hp_lost;
    if res.failed_death_save {
        tok.dying.fails = (tok.dying.fails + 1).min(3);
    }
    if res.triggered_dying {
        if res.nonlethal {
            tok.hp = 0;
            tok.conditions = apply_condition(&tok.conditions, "Unconscious", "").conditions;
        } else {
            tok.conditions = apply_condition(&tok.conditions, "Dying", "").conditions;
        }
    }
    if let Some(d) = check_token_death(tok) {
        notes.push(d);
    }
    if tok.kind == "monster"
        && tok.tier == "solo"
        && !tok.second_phase_triggered
        && tok.hp > 0
        && tok.hp <= (tok.max_hp / 2)
    {
        tok.second_phase_triggered = true;
        notes.push(format!("⚠ {} triggers SECOND PHASE! ({}/{} HP)", tok.name, tok.hp, tok.max_hp));
    }
    notes
}

pub fn start_turn_for(tok: &mut Token) -> Vec<(String, String, String)> {
    let mut logs = Vec::new();
    let eff = get_condition_effects(&tok.conditions);
    tok.max_ap = eff.max_ap;
    tok.ap = (eff.max_ap - tok.ap_owed).max(0);
    if tok.ap_owed > 0 {
        logs.push((
            format!("{} pays {} AP carryover", tok.name, tok.ap_owed),
            format!("{} AP remaining.", tok.ap),
            "info".into(),
        ));
        tok.ap_owed = 0;
    }
    tok.move_pool = 0;
    tok.reaction_available = !eff.no_reaction && !tok.dying.dead;
    tok.unbreakable_used_this_round = false;

    for tick in &eff.start_ticks {
        match tick.kind {
            StartTickKind::FixedTrueDamage(amt) => {
                let res = resolve_damage(tok, amt, "True", true, 0, false, false);
                apply_damage_result_to_token(tok, &res);
                logs.push((format!("{}: {}", tok.name, tick.label), res.steps.join(" · "), "dmg".into()));
            }
            StartTickKind::RollDamage { dice, dmg_type } => {
                let (_, sum) = roll_dice_with(dice, 1, &mut default_rng_fn);
                let res = resolve_damage(tok, sum, dmg_type, false, 0, false, false);
                apply_damage_result_to_token(tok, &res);
                logs.push((
                    format!("{}: {} rolled {}", tok.name, tick.label, sum),
                    res.steps.join(" · "),
                    "dmg".into(),
                ));
            }
            StartTickKind::HalvePool { pool } => {
                if tok.kind == "monster" {
                    let loss = (tok.av + 1) / 2;
                    tok.av = (tok.av - loss).max(0);
                    logs.push((
                        format!("{}: {}", tok.name, tick.label),
                        format!("Armor Value −{} ({} left).", loss, tok.av),
                        "dmg".into(),
                    ));
                } else if pool == "pa" {
                    let loss = (tok.pa + 1) / 2;
                    tok.pa = (tok.pa - loss).max(0);
                    logs.push((
                        format!("{}: {}", tok.name, tick.label),
                        format!("PA −{} ({} left).", loss, tok.pa),
                        "dmg".into(),
                    ));
                } else {
                    let loss = (tok.ma + 1) / 2;
                    tok.ma = (tok.ma - loss).max(0);
                    logs.push((
                        format!("{}: {}", tok.name, tick.label),
                        format!("MA −{} ({} left).", loss, tok.ma),
                        "dmg".into(),
                    ));
                }
            }
            StartTickKind::ShockCheck => {
                let r = default_rng_fn(100);
                if r <= 50 {
                    tok.ap = 0;
                    logs.push((
                        format!("{}: Shocked!", tok.name),
                        format!("d100 rolled {} (≤ 50): wastes turn!", r),
                        "dmg".into(),
                    ));
                } else {
                    logs.push((
                        format!("{}: Shocked check passed", tok.name),
                        format!("d100 rolled {} (> 50).", r),
                        "info".into(),
                    ));
                }
            }
        }
    }

    if eff.wastes_turn && tok.ap > 0 {
        tok.ap = 0;
        logs.push((
            format!("{}: Nauseated", tok.name),
            "Wastes AP taking no actions.".into(),
            "dmg".into(),
        ));
    }
    let _ = remove_condition; // keep import clean
    logs
}
