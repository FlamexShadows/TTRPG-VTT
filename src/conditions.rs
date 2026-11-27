use crate::models::ConditionInstance;
use std::collections::{HashMap, HashSet};

#[derive(Debug, Clone)]
pub struct StartTick {
    pub condition: &'static str,
    pub kind: StartTickKind,
    pub label: &'static str,
}

#[derive(Debug, Clone)]
pub enum StartTickKind {
    FixedTrueDamage(i32),
    RollDamage { dice: &'static str, dmg_type: &'static str },
    HalvePool { pool: &'static str },
    ShockCheck,
}

#[derive(Debug, Clone)]
pub struct GmChip {
    pub name: String,
    pub note: String,
}

#[derive(Debug, Clone)]
pub struct ConditionEffects {
    pub names: HashSet<String>,
    pub max_ap: i32,
    pub speed_mult: f64,
    pub can_move: bool,
    pub ac_delta: i32,
    pub atk_delta: i32,
    pub check_delta: i32,
    pub no_reaction: bool,
    pub miss_self: i32,
    pub miss_against: i32,
    pub adv_against: bool,
    pub dis_evasion: bool,
    pub dis_attacks: bool,
    pub wastes_turn: bool,
    pub block_source: bool,
    pub block_speech: bool,
    pub res_mod: HashMap<String, i32>,
    pub res_add: HashMap<String, i32>,
    pub vuln_unless_res_or_imm: HashSet<String>,
    pub start_ticks: Vec<StartTick>,
    pub gm_chips: Vec<GmChip>,
    pub exhausted_stacks: i32,
}

pub struct ConditionDef {
    pub name: &'static str,
    pub ap_delta: i32,
    pub ap_max_cap: Option<i32>,
    pub speed_mult: f64,
    pub can_move: bool,
    pub ac_delta: i32,
    pub atk_delta: i32,
    pub check_delta: i32,
    pub no_reaction: bool,
    pub miss_self: i32,
    pub miss_against: i32,
    pub adv_against: bool,
    pub dis_evasion: bool,
    pub dis_attacks: bool,
    pub wastes_turn: bool,
    pub block_source: bool,
    pub block_speech: bool,
    pub stackable: bool,
    pub cancel_with: &'static [&'static str],
    pub escalate_to: Option<&'static str>,
    pub implies: &'static [&'static str],
    pub res_mod: &'static [(&'static str, i32)],
    pub res_add: &'static [(&'static str, i32)],
    pub vuln_unless_res: Option<&'static str>,
    pub start_tick: Option<StartTickKind>,
    pub start_label: &'static str,
    pub gm_judgment: bool,
    pub note: &'static str,
}

const fn base_def(name: &'static str, note: &'static str) -> ConditionDef {
    ConditionDef {
        name,
        ap_delta: 0,
        ap_max_cap: None,
        speed_mult: 1.0,
        can_move: true,
        ac_delta: 0,
        atk_delta: 0,
        check_delta: 0,
        no_reaction: false,
        miss_self: 0,
        miss_against: 0,
        adv_against: false,
        dis_evasion: false,
        dis_attacks: false,
        wastes_turn: false,
        block_source: false,
        block_speech: false,
        stackable: false,
        cancel_with: &[],
        escalate_to: None,
        implies: &[],
        res_mod: &[],
        res_add: &[],
        vuln_unless_res: None,
        start_tick: None,
        start_label: "",
        gm_judgment: false,
        note,
    }
}

pub const ALL_CONDITIONS: &[ConditionDef] = &[
    ConditionDef {
        start_tick: Some(StartTickKind::FixedTrueDamage(1)),
        start_label: "Bleeding (−1 Health)",
        ..base_def("Bleeding", "Loses 1 health at the start of each turn.")
    },
    ConditionDef {
        miss_self: 50,
        adv_against: true,
        dis_evasion: true,
        ..base_def("Blind", "50% miss chance (d100 ≥ 50 misses). Attacks vs Blind have ADV; DIS on Evasion.")
    },
    ConditionDef {
        cancel_with: &["Freezing"],
        res_mod: &[("Fire", -20), ("Cold", 20)],
        vuln_unless_res: Some("Fire"),
        start_tick: Some(StartTickKind::RollDamage { dice: "2d6", dmg_type: "Fire" }),
        start_label: "Burning (2d6 Fire)",
        ..base_def("Burning", "Fire res −20, Cold res +20, 2d6 fire at turn start. Cancels Freezing.")
    },
    ConditionDef {
        gm_judgment: true,
        ..base_def("Charmed", "Charmer gains +10 on Charisma checks; won't perform directly harmful acts.")
    },
    ConditionDef {
        start_tick: Some(StartTickKind::HalvePool { pool: "pa" }),
        start_label: "Corroding (halves Physical Armor / AV)",
        ..base_def("Corroding", "Loses half current Physical Armor at start of each turn.")
    },
    ConditionDef {
        implies: &["Pinned"],
        can_move: false,
        ..base_def("Crippled", "Pinned and cannot use movement features or spells.")
    },
    ConditionDef {
        atk_delta: -1,
        check_delta: -1,
        ..base_def("Cursed", "−1 on all checks and attacks; treated as 0 armor for effects.")
    },
    base_def("Deaf", "Unaware of hearing-based things unless previously aware."),
    ConditionDef {
        dis_attacks: true,
        ..base_def("Diseased", "DIS on all checks & attacks; on damage, Body save DC 10 + dmg or Nauseated.")
    },
    ConditionDef {
        gm_judgment: true,
        ..base_def("Dominated (Charmed)", "Follows all commands given by its charmer.")
    },
    ConditionDef {
        start_tick: Some(StartTickKind::HalvePool { pool: "ma" }),
        start_label: "Draining (halves Magical Armor / AV)",
        ..base_def("Draining", "Loses half current Magical Armor at start of each turn.")
    },
    ConditionDef {
        ap_max_cap: Some(0),
        implies: &["Unconscious"],
        ..base_def("Dying", "0 AP & Unconscious. End of turn d100 ≤ Fort mod + level; dies at 3 fails, 5 rounds, or −HP > Fort.")
    },
    ConditionDef {
        implies: &["Tired"],
        stackable: true,
        ..base_def("Exhausted", "Tired + cumulative −2 physical stats per stack. Past −10: DC 30 (+10) Body save or die.")
    },
    ConditionDef {
        gm_judgment: true,
        dis_attacks: true,
        escalate_to: Some("Hopeless"),
        cancel_with: &["Motivated", "Inspired"],
        ..base_def("Fearful", "DIS on Mind saves & attacks while fear source is present. Twice → Hopeless.")
    },
    ConditionDef {
        ap_max_cap: Some(2),
        cancel_with: &["Burning"],
        res_mod: &[("Cold", -20), ("Fire", 20)],
        vuln_unless_res: Some("Cold"),
        ..base_def("Freezing", "Max AP 2, Cold res −20, Fire res +20. Cancels Burning.")
    },
    ConditionDef {
        gm_judgment: true,
        ..base_def("Grappling", "Moves with target. Escape: 3 AP contested Overpower.")
    },
    ConditionDef {
        ap_delta: 1,
        speed_mult: 2.0,
        ac_delta: 2,
        cancel_with: &["Slowed"],
        ..base_def("Hastened", "+1 max AP, double movement, +2 AC. Cancels Slowed.")
    },
    ConditionDef {
        implies: &["Fearful"],
        gm_judgment: true,
        atk_delta: -5,
        check_delta: -5,
        cancel_with: &["Inspired"],
        ..base_def("Hopeless", "−5 (stacking −5 per fail) toward source; DIS vs Fearful.")
    },
    ConditionDef {
        gm_judgment: true,
        atk_delta: 5,
        check_delta: 5,
        cancel_with: &["Hopeless"],
        ..base_def("Inspired", "+5 (stacking +5 per success) toward goal.")
    },
    ConditionDef {
        miss_against: 75,
        ..base_def("Invisible", "Unseen attackers roll d100 (≥ 75 misses); ADV vs creatures that cannot see you.")
    },
    ConditionDef {
        speed_mult: 0.5,
        dis_evasion: true,
        dis_attacks: true,
        ..base_def("Knocked Down", "Half speed, DIS on Evasion & attacks/Overpower. Stand up costs 1 AP.")
    },
    ConditionDef {
        gm_judgment: true,
        escalate_to: Some("Inspired"),
        cancel_with: &["Fearful", "Hopeless"],
        ..base_def("Motivated", "ADV on Mind saves & attacks toward goal. Twice → Inspired.")
    },
    ConditionDef {
        wastes_turn: true,
        no_reaction: true,
        ..base_def("Nauseated", "Wastes AP taking no actions; cannot take reactions.")
    },
    ConditionDef {
        implies: &["Crippled"],
        ap_max_cap: Some(0),
        can_move: false,
        ..base_def("Paralyzed", "Crippled & 0 AP.")
    },
    ConditionDef {
        ap_max_cap: Some(0),
        can_move: false,
        res_add: &[("Piercing", 10), ("Slashing", 10), ("Bludgeoning", 10)],
        ..base_def("Petrified", "0 AP, Resist 10 Piercing/Slashing/Bludgeoning, Unaware.")
    },
    ConditionDef {
        can_move: false,
        ..base_def("Pinned", "Cannot spend AP for the movement action.")
    },
    base_def("Poisoned", "DIS on all checks using Finesse, Fortitude, or Strength."),
    ConditionDef {
        gm_judgment: true,
        ..base_def("Possessed", "Spend 2 AP for contested Mind save vs inhabitant.")
    },
    ConditionDef {
        block_source: true,
        ..base_def("Severed", "Cannot spend Mana/Stamina or use magic items.")
    },
    ConditionDef {
        res_mod: &[("Air", -10)],
        vuln_unless_res: Some("Air"),
        start_tick: Some(StartTickKind::ShockCheck),
        start_label: "Shocked (d100 ≤ 50 wastes turn)",
        ..base_def("Shocked", "Air res −10; d100 ≤ 50 at start of turn wastes turn.")
    },
    ConditionDef {
        gm_judgment: true,
        ..base_def("Shoved", "Moved 1 m per point failed; > 2 m causes Knocked Down.")
    },
    ConditionDef {
        block_speech: true,
        ..base_def("Silenced", "Cannot cast spells needing Words of Power or speak.")
    },
    ConditionDef {
        ap_delta: -1,
        speed_mult: 0.5,
        ac_delta: -2,
        cancel_with: &["Hastened"],
        ..base_def("Slowed", "−1 max AP, half speed, −2 AC. Cancels Hastened.")
    },
    ConditionDef {
        ap_max_cap: Some(0),
        no_reaction: true,
        ..base_def("Stunned", "0 AP and cannot take reactions.")
    },
    ConditionDef {
        escalate_to: Some("Exhausted"),
        ..base_def("Tired", "DIS on Str/Fin/Fort checks. Twice → Exhausted. Removed on Partial Rest.")
    },
    ConditionDef {
        adv_against: true,
        ..base_def("Unaware", "Attackers have ADV and first attack is a Critical Strike.")
    },
    ConditionDef {
        ap_max_cap: Some(0),
        implies: &["Unaware"],
        ..base_def("Unconscious", "0 AP, Unaware; hits are automatic Critical Strikes (Decisive eligible).")
    },
];

pub fn find_def(name: &str) -> Option<&'static ConditionDef> {
    ALL_CONDITIONS.iter().find(|d| d.name.eq_ignore_ascii_case(name))
}

pub struct ApplyConditionResult {
    pub conditions: Vec<ConditionInstance>,
    pub log: Vec<String>,
    pub cancelled: Option<String>,
    pub escalated_to: Option<String>,
}

pub fn apply_condition(current: &[ConditionInstance], cond_name: &str, source: &str) -> ApplyConditionResult {
    let mut list = current.to_vec();
    let mut log = Vec::new();
    let Some(def) = find_def(cond_name) else {
        return ApplyConditionResult { conditions: list, log, cancelled: None, escalated_to: None };
    };

    if !def.cancel_with.is_empty() {
        if let Some(pos) = list.iter().position(|c| def.cancel_with.contains(&c.name.as_str())) {
            let removed = list.remove(pos).name;
            log.push(format!("{} cancelled {}", def.name, removed));
            return ApplyConditionResult { conditions: list, log, cancelled: Some(removed), escalated_to: None };
        }
    }

    if let Some(pos) = list.iter().position(|c| c.name == def.name) {
        if let Some(esc) = def.escalate_to {
            list.remove(pos);
            log.push(format!("{} escalated to {}", def.name, esc));
            let mut inner = apply_condition(&list, esc, source);
            log.extend(inner.log);
            inner.log = log;
            inner.escalated_to = Some(esc.to_string());
            return inner;
        }
        if def.stackable {
            list[pos].stacks += 1;
            let stacks = list[pos].stacks;
            log.push(format!("{} stack increased to {} (−{} physical stats)", def.name, stacks, stacks * 2));
            return ApplyConditionResult { conditions: list, log, cancelled: None, escalated_to: None };
        }
        log.push(format!("Already {}", def.name));
        return ApplyConditionResult { conditions: list, log, cancelled: None, escalated_to: None };
    }

    list.push(ConditionInstance {
        name: def.name.to_string(),
        source: source.to_string(),
        expires_at_round: None,
        stacks: 1,
        implied: false,
    });
    log.push(format!("Gained {}", def.name));

    for &imp in def.implies {
        if !list.iter().any(|c| c.name == imp) {
            list.push(ConditionInstance {
                name: imp.to_string(),
                source: format!("From {}", def.name),
                expires_at_round: None,
                stacks: 1,
                implied: true,
            });
        }
    }

    ApplyConditionResult { conditions: list, log, cancelled: None, escalated_to: None }
}

pub fn remove_condition(current: &[ConditionInstance], cond_name: &str) -> Vec<ConditionInstance> {
    current.iter().filter(|c| c.name != cond_name).cloned().collect()
}

pub fn get_condition_effects(cond_list: &[ConditionInstance]) -> ConditionEffects {
    let mut names = HashSet::new();
    let mut ap_delta = 0;
    let mut ap_max_cap = 99;
    let mut speed_mult = 1.0;
    let mut can_move = true;
    let mut ac_delta = 0;
    let mut atk_delta = 0;
    let mut check_delta = 0;
    let mut no_reaction = false;
    let mut miss_self = 0;
    let mut miss_against = 0;
    let mut adv_against = false;
    let mut dis_evasion = false;
    let mut dis_attacks = false;
    let mut wastes_turn = false;
    let mut block_source = false;
    let mut block_speech = false;
    let mut res_mod: HashMap<String, i32> = HashMap::new();
    let mut res_add: HashMap<String, i32> = HashMap::new();
    let mut vuln_unless = HashSet::new();
    let mut start_ticks = Vec::new();
    let mut gm_chips = Vec::new();
    let mut exhausted_stacks = 0;

    for c in cond_list {
        names.insert(c.name.clone());
        let Some(r) = find_def(&c.name) else { continue };
        if c.name == "Exhausted" {
            exhausted_stacks += c.stacks.max(1);
        }
        ap_delta += r.ap_delta;
        if let Some(cap) = r.ap_max_cap {
            ap_max_cap = ap_max_cap.min(cap);
        }
        speed_mult *= r.speed_mult;
        if !r.can_move {
            can_move = false;
        }
        ac_delta += r.ac_delta;
        atk_delta += r.atk_delta;
        check_delta += r.check_delta;
        if r.no_reaction { no_reaction = true; }
        miss_self = miss_self.max(r.miss_self);
        miss_against = miss_against.max(r.miss_against);
        if r.adv_against { adv_against = true; }
        if r.dis_evasion { dis_evasion = true; }
        if r.dis_attacks { dis_attacks = true; }
        if r.wastes_turn { wastes_turn = true; }
        if r.block_source { block_source = true; }
        if r.block_speech { block_speech = true; }
        for &(k, v) in r.res_mod {
            *res_mod.entry(k.to_string()).or_insert(0) += v;
        }
        for &(k, v) in r.res_add {
            *res_add.entry(k.to_string()).or_insert(0) += v;
        }
        if let Some(v) = r.vuln_unless_res {
            vuln_unless.insert(v.to_string());
        }
        if let Some(tk) = &r.start_tick {
            start_ticks.push(StartTick {
                condition: r.name,
                kind: tk.clone(),
                label: r.start_label,
            });
        }
        if r.gm_judgment {
            gm_chips.push(GmChip {
                name: r.name.to_string(),
                note: r.note.to_string(),
            });
        }
    }

    let max_ap = (6 + ap_delta).min(ap_max_cap).max(0);
    ConditionEffects {
        names,
        max_ap,
        speed_mult,
        can_move,
        ac_delta,
        atk_delta,
        check_delta,
        no_reaction,
        miss_self,
        miss_against,
        adv_against,
        dis_evasion,
        dis_attacks,
        wastes_turn,
        block_source,
        block_speech,
        res_mod,
        res_add,
        vuln_unless_res_or_imm: vuln_unless,
        start_ticks,
        gm_chips,
        exhausted_stacks,
    }
}
