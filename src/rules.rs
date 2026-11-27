use crate::conditions::get_condition_effects;
use crate::models::{EncounterBudget, ExtraDiceSpec, Token};
use rand::Rng;
use std::collections::HashSet;

pub fn mod_of(score: i32) -> i32 {
    ((score - 8).div_euclid(2)).max(-4)
}

pub fn align_axis(al: &str) -> &'static str {
    let s = al.to_lowercase();
    if s.contains("good") {
        "Good"
    } else if s.contains("evil") {
        "Evil"
    } else {
        "Neutral"
    }
}

pub fn is_physical_damage(dmg_type: &str) -> bool {
    matches!(
        dmg_type.to_lowercase().as_str(),
        "piercing" | "slashing" | "bludgeoning" | "necrotic"
    )
}

pub fn size_footprint(size: &str) -> i32 {
    match size {
        "Large" => 2,
        "Giant" => 4,
        "Titanic" => 8,
        "Kaiju" => 16,
        _ => 1,
    }
}

pub fn size_reach(size: &str, weapon_reach: i32) -> i32 {
    let base = match size {
        "Large" => 2,
        "Giant" => 3,
        "Titanic" => 5,
        "Kaiju" => 8,
        _ => 1,
    };
    base + weapon_reach.max(0)
}

pub fn grid_distance(ax: i32, ay: i32, a_size: i32, bx: i32, by: i32, b_size: i32) -> i32 {
    let a_max_x = ax + a_size - 1;
    let a_max_y = ay + a_size - 1;
    let b_max_x = bx + b_size - 1;
    let b_max_y = by + b_size - 1;
    let dx = if ax > b_max_x {
        ax - b_max_x
    } else if bx > a_max_x {
        bx - a_max_x
    } else {
        0
    };
    let dy = if ay > b_max_y {
        ay - b_max_y
    } else if by > a_max_y {
        by - a_max_y
    } else {
        0
    };
    dx.max(dy)
}

pub fn distance_between_tokens(a: &Token, b: &Token) -> i32 {
    grid_distance(
        a.x,
        a.y,
        size_footprint(&a.size),
        b.x,
        b.y,
        size_footprint(&b.size),
    )
}

pub fn is_flanked(attacker: &Token, target: &Token, all_tokens: &[Token]) -> bool {
    if attacker.faction == target.faction {
        return false;
    }
    let t_foot = size_footprint(&target.size) as f64;
    let tcx = target.x as f64 + t_foot / 2.0;
    let tcy = target.y as f64 + t_foot / 2.0;
    let a_foot = size_footprint(&attacker.size) as f64;
    let ax = (attacker.x as f64 + a_foot / 2.0) - tcx;
    let ay = (attacker.y as f64 + a_foot / 2.0) - tcy;
    let a_len = ax.hypot(ay).max(1e-6);

    all_tokens.iter().any(|ally| {
        if ally.id == attacker.id || ally.faction != attacker.faction || ally.hp <= 0 {
            return false;
        }
        let blocked = ally.conditions.iter().any(|c| {
            matches!(
                c.name.as_str(),
                "Unconscious" | "Dying" | "Paralyzed" | "Petrified" | "Stunned"
            )
        });
        if blocked {
            return false;
        }
        let f = size_footprint(&ally.size);
        let reach = size_reach(&ally.size, ally.max_reach);
        if grid_distance(ally.x, ally.y, f, target.x, target.y, size_footprint(&target.size)) > reach {
            return false;
        }
        let bx = (ally.x as f64 + f as f64 / 2.0) - tcx;
        let by = (ally.y as f64 + f as f64 / 2.0) - tcy;
        let b_len = bx.hypot(by).max(1e-6);
        let dot = (ax / a_len) * (bx / b_len) + (ay / a_len) * (by / b_len);
        dot <= -0.25
    })
}

pub fn check_opportunity_attacks(
    mover: &Token,
    from_x: i32,
    from_y: i32,
    to_x: i32,
    to_y: i32,
    all_tokens: &[Token],
) -> Vec<String> {
    let m_foot = size_footprint(&mover.size);
    let mut provokers = Vec::new();
    for other in all_tokens {
        if other.id == mover.id
            || other.faction == mover.faction
            || other.hp <= 0
            || !other.reaction_available
        {
            continue;
        }
        let incapacitated = other.conditions.iter().any(|c| {
            matches!(
                c.name.as_str(),
                "Unconscious" | "Dying" | "Paralyzed" | "Petrified" | "Stunned" | "Nauseated" | "Blind"
            )
        });
        if incapacitated {
            continue;
        }
        let o_foot = size_footprint(&other.size);
        let o_reach = size_reach(&other.size, other.max_reach);
        let was_in = grid_distance(from_x, from_y, m_foot, other.x, other.y, o_foot) <= o_reach;
        let now_in = grid_distance(to_x, to_y, m_foot, other.x, other.y, o_foot) <= o_reach;
        if was_in && !now_in {
            provokers.push(other.name.clone());
        }
    }
    provokers
}

pub fn parse_dice(expr: &str) -> (i32, i32, i32) {
    let clean: String = expr.chars().filter(|c| !c.is_whitespace()).collect();
    if let Some(d_pos) = clean.find(['d', 'D']) {
        let count: i32 = if d_pos == 0 {
            1
        } else {
            clean[..d_pos].parse().unwrap_or(1)
        };
        let rest = &clean[d_pos + 1..];
        if let Some(p_pos) = rest.find(['+', '-']) {
            let sides: i32 = rest[..p_pos].parse().unwrap_or(6);
            let flat: i32 = rest[p_pos..].parse().unwrap_or(0);
            (count, sides, flat)
        } else {
            let sides: i32 = rest.parse().unwrap_or(6);
            (count, sides, 0)
        }
    } else {
        (0, 0, clean.parse().unwrap_or(0))
    }
}

pub fn roll_dice_with<F: FnMut(i32) -> i32>(expr: &str, mult: i32, rng: &mut F) -> (Vec<i32>, i32) {
    let (count, sides, flat) = parse_dice(expr);
    let total_dice = count * mult.max(1);
    let mut rolls = Vec::with_capacity(total_dice.max(0) as usize);
    for _ in 0..total_dice {
        if sides > 0 {
            rolls.push(rng(sides));
        }
    }
    let sum = rolls.iter().sum::<i32>() + flat;
    (rolls, sum)
}

pub fn roll_d20_with<F: FnMut(i32) -> i32>(mode: &str, rng: &mut F) -> (i32, String) {
    let a = rng(20);
    if mode == "adv" {
        let b = rng(20);
        let nat = a.max(b);
        (nat, format!("ADV({}, {}) → {}", a, b, nat))
    } else if mode == "dis" {
        let b = rng(20);
        let nat = a.min(b);
        (nat, format!("DIS({}, {}) → {}", a, b, nat))
    } else {
        (a, format!("d20({})", a))
    }
}

pub struct AttackParams<'a> {
    pub atk_mod: i32,
    pub dmg_dice: &'a str,
    pub dmg_flat: i32,
    pub dmg_type: &'a str,
    pub target_ac: i32,
    pub crit_chance: i32,
    pub deadly: i32,
    pub decisive_mult: i32,
    pub can_crit: bool,
    pub mode: &'a str,
    pub flanking: bool,
    pub ranged_in_melee: bool,
    pub miss_chance_self: i32,
    pub miss_chance_target: i32,
    pub target_unaware: bool,
    pub target_unconscious: bool,
    pub extra_dice: &'a [ExtraDiceSpec],
}

pub struct ExtraRolled {
    pub dmg_type: String,
    pub src: String,
    pub total: i32,
}

pub struct AttackResolution {
    pub d20_nat: i32,
    pub d20_text: String,
    pub mod_total: i32,
    pub total_atk: i32,
    pub effective_ac: i32,
    pub hit: bool,
    pub highest_miss: i32,
    pub miss_roll: Option<i32>,
    pub missed_by_chance: bool,
    pub crit_roll: Option<i32>,
    pub crit_chance: i32,
    pub dec_from: i32,
    pub strike_kind: String, // "normal" | "critical" | "decisive"
    pub mult: i32,
    pub applies_crippled: bool,
    pub main_damage: i32,
    pub dmg_type: String,
    pub extras: Vec<ExtraRolled>,
}

pub fn resolve_attack_with<F: FnMut(i32) -> i32>(p: &AttackParams, rng: &mut F) -> AttackResolution {
    let (d20_nat, d20_text) = roll_d20_with(p.mode, rng);
    let mod_total = p.atk_mod + if p.flanking { 2 } else { 0 } + if p.ranged_in_melee { -5 } else { 0 };
    let total_atk = d20_nat + mod_total;
    let effective_ac = p.target_ac;
    let raw_hit = d20_nat != 1 && (d20_nat == 20 || total_atk >= effective_ac);

    let highest_miss = p.miss_chance_self.max(p.miss_chance_target);
    let mut miss_roll = None;
    let mut missed_by_chance = false;
    if raw_hit && highest_miss > 0 {
        let mr = rng(100);
        miss_roll = Some(mr);
        missed_by_chance = mr <= highest_miss;
    }

    let hit = raw_hit && !missed_by_chance;
    let dec_from = (20 - p.deadly.max(0)).max(2);
    let mut strike_kind = "normal".to_string();
    let mut crit_roll = None;
    let mut mult = 1;
    let mut applies_crippled = false;

    if hit && p.can_crit {
        if d20_nat >= dec_from || p.target_unconscious {
            let cr = rng(100);
            crit_roll = Some(cr);
            if cr <= p.crit_chance {
                strike_kind = "decisive".to_string();
                mult = p.decisive_mult.max(3);
                applies_crippled = true;
            } else {
                strike_kind = "critical".to_string();
                mult = 2;
            }
        } else if p.target_unaware {
            strike_kind = "critical".to_string();
            mult = 2;
        } else {
            let cr = rng(100);
            crit_roll = Some(cr);
            if cr <= p.crit_chance {
                strike_kind = "critical".to_string();
                mult = 2;
            }
        }
    }

    let (_, rolled_sum) = roll_dice_with(p.dmg_dice, mult, rng);
    let main_damage = (rolled_sum + p.dmg_flat).max(0);
    let extras = p
        .extra_dice
        .iter()
        .map(|e| {
            let (_, s) = roll_dice_with(&e.dice, 1, rng); // magic trait dice NEVER multiply
            ExtraRolled {
                dmg_type: e.dmg_type.clone(),
                src: e.src.clone(),
                total: s,
            }
        })
        .collect();

    AttackResolution {
        d20_nat,
        d20_text,
        mod_total,
        total_atk,
        effective_ac,
        hit,
        highest_miss,
        miss_roll,
        missed_by_chance,
        crit_roll,
        crit_chance: p.crit_chance,
        dec_from,
        strike_kind,
        mult,
        applies_crippled,
        main_damage,
        dmg_type: p.dmg_type.to_string(),
        extras,
    }
}

#[derive(Debug, Clone)]
pub struct DamageResult {
    pub pa_lost: i32,
    pub ma_lost: i32,
    pub ta_lost: i32,
    pub hp_lost: i32,
    pub steps: Vec<String>,
    pub triggered_dying: bool,
    pub failed_death_save: bool,
    pub nonlethal: bool,
}

pub fn resolve_damage(
    target: &Token,
    amount: i32,
    dmg_type: &str,
    is_true: bool,
    enchanted_levels: i32,
    vorpal: bool,
    nonlethal: bool,
) -> DamageResult {
    let mut dmg = amount.max(0);
    let mut steps = vec![format!(
        "{} {}{}",
        dmg,
        dmg_type,
        if is_true { " (True)" } else { "" }
    )];
    let type_lower = dmg_type.to_lowercase();
    let physical = is_physical_damage(dmg_type);
    let cond_fx = get_condition_effects(&target.conditions);

    let immunes: Vec<String> = target.immunities.iter().map(|s| s.to_lowercase()).collect();
    let mut vulns: HashSet<String> = target.vulnerabilities.iter().map(|s| s.to_lowercase()).collect();
    let base_res = target
        .resistances
        .iter()
        .find(|(k, _)| k.eq_ignore_ascii_case(dmg_type))
        .map(|(_, &v)| v)
        .unwrap_or(0);
    let res_delta = cond_fx.res_mod.get(dmg_type).copied().unwrap_or(0)
        + cond_fx.res_add.get(dmg_type).copied().unwrap_or(0);

    if cond_fx.vuln_unless_res_or_imm.contains(dmg_type)
        && !immunes.contains(&type_lower)
        && base_res <= 0
    {
        vulns.insert(type_lower.clone());
    }

    // 1. Immunity
    if immunes.contains(&type_lower) {
        if vorpal && physical {
            steps.push("Vorpal/Piercing ignores physical immunity".to_string());
        } else {
            steps.push(format!("Immune to {} → 0", dmg_type));
            return DamageResult {
                pa_lost: 0,
                ma_lost: 0,
                ta_lost: 0,
                hp_lost: 0,
                steps,
                triggered_dying: false,
                failed_death_save: false,
                nonlethal,
            };
        }
    }

    // 2. Vulnerability
    if dmg > 0 && vulns.contains(&type_lower) {
        dmg *= 2;
        steps.push(format!("Vulnerable to {} (×2) → {}", dmg_type, dmg));
    }

    // 3. Resistance
    let mut eff_res = (base_res + res_delta).max(0);
    if vorpal && physical && eff_res > 0 {
        steps.push(format!("Vorpal/Piercing ignores {} physical resistance", eff_res));
        eff_res = 0;
    } else if eff_res > 0 && enchanted_levels > 0 {
        let ignored = eff_res.min(enchanted_levels * 5);
        eff_res -= ignored;
        if ignored > 0 {
            steps.push(format!("Enchanted {} ignores {} resistance", enchanted_levels, ignored));
        }
    }
    if dmg > 0 && eff_res > 0 {
        dmg = (dmg - eff_res).max(0);
        steps.push(format!("Resistance {} → {}", eff_res, dmg));
    }

    // 4. Armor absorption
    let align = align_axis(&target.alignment);
    let align_bypass = (dmg_type.eq_ignore_ascii_case("Holy") && align == "Evil")
        || (dmg_type.eq_ignore_ascii_case("Unholy") && align == "Good")
        || (dmg_type.eq_ignore_ascii_case("Magic") && align == "Neutral");
    if align_bypass && !is_true {
        steps.push(format!("{} target: {} bypasses armor", align, dmg_type));
    }

    let mut pa_lost = 0;
    let mut ma_lost = 0;
    let mut ta_lost = 0;
    let mut hp_lost = 0;

    if !is_true && !align_bypass && dmg > 0 {
        if target.kind == "monster" {
            let take = target.av.min(dmg);
            if take > 0 {
                dmg -= take;
                pa_lost = take;
                steps.push(format!("Armor Value absorbs {}", take));
            }
        } else if physical {
            let take = target.pa.min(dmg);
            if take > 0 {
                dmg -= take;
                pa_lost = take;
                steps.push(format!("Physical Armor absorbs {}", take));
            }
        } else {
            let take = target.ma.min(dmg);
            if take > 0 {
                dmg -= take;
                ma_lost = take;
                steps.push(format!("Magical Armor absorbs {}", take));
            }
        }
    }

    if dmg > 0 && target.ta > 0 {
        let take = target.ta.min(dmg);
        dmg -= take;
        ta_lost = take;
        steps.push(format!("True Armor absorbs {}", take));
    }

    // 5. Health
    let mut triggered_dying = false;
    let mut failed_death_save = false;
    if dmg > 0 {
        hp_lost = dmg;
        steps.push(format!("Health −{}", hp_lost));
        let already_dying = target.conditions.iter().any(|c| c.name == "Dying");
        if already_dying {
            failed_death_save = true;
            steps.push("Damage while Dying: +1 failed death save".to_string());
        } else if target.hp - hp_lost <= 0 {
            triggered_dying = true;
            steps.push(if nonlethal {
                "Nonlethal: Unconscious & stable at 0 HP".to_string()
            } else {
                "Reduced to ≤ 0 HP: gains Dying".to_string()
            });
        }
    }

    DamageResult {
        pa_lost,
        ma_lost,
        ta_lost,
        hp_lost,
        steps,
        triggered_dying,
        failed_death_save,
        nonlethal,
    }
}

pub fn compute_encounter_budget(tokens: &[Token]) -> EncounterBudget {
    let party_budget: i32 = tokens
        .iter()
        .filter(|t| t.faction == "party")
        .map(|t| t.level)
        .sum();
    let spent: f64 = tokens
        .iter()
        .filter(|t| t.faction == "enemy" && !t.dying.dead)
        .map(|t| {
            let mult = match t.tier.as_str() {
                "minion" => 0.5,
                "solo" => 2.0,
                _ => 1.0,
            };
            t.tr as f64 * mult
        })
        .sum();
    let band = if spent <= 0.0 || party_budget <= 0 {
        "Empty"
    } else {
        let ratio = spent / party_budget as f64;
        if ratio <= 0.65 {
            "Easy"
        } else if ratio <= 1.2 {
            "Normal"
        } else if ratio <= 1.75 {
            "Hard"
        } else {
            "Deadly"
        }
    }
    .to_string();
    EncounterBudget {
        party_budget,
        spent,
        band,
    }
}

pub fn default_rng_fn(sides: i32) -> i32 {
    rand::thread_rng().gen_range(1..=sides.max(1))
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum TurnActionKind {
    Move,
    Roll,
    Action,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum TurnCheck {
    Allowed { consume_reaction: bool },
    Blocked(String),
}

/// Validates whether a token may move, roll, or act given active combat state, current turn, reactions, and GM grants.
pub fn check_off_turn_permission(
    combat_active: bool,
    active_token_id: Option<&str>,
    tok: &Token,
    cond_no_reaction: bool,
    kind: TurnActionKind,
    use_reaction: bool,
    gm_override: bool,
) -> TurnCheck {
    if !combat_active || gm_override || active_token_id == Some(tok.id.as_str()) {
        return TurnCheck::Allowed {
            consume_reaction: false,
        };
    }

    let gm_granted = match kind {
        TurnActionKind::Move => tok.permissions.allow_move,
        TurnActionKind::Roll => tok.permissions.allow_roll,
        TurnActionKind::Action => tok.permissions.allow_actions,
    };
    if gm_granted {
        return TurnCheck::Allowed {
            consume_reaction: false,
        };
    }

    if !use_reaction {
        return TurnCheck::Blocked(format!(
            "Not {}'s turn — toggle Use Reaction or grant off-turn permission.",
            tok.name
        ));
    }
    if tok.dying.dead {
        return TurnCheck::Blocked(format!("{} is dead and cannot react.", tok.name));
    }
    if cond_no_reaction {
        return TurnCheck::Blocked(format!("{}'s condition prevents taking Reactions.", tok.name));
    }
    if tok.reaction_available || tok.permissions.extra_reactions > 0 {
        return TurnCheck::Allowed {
            consume_reaction: true,
        };
    }
    TurnCheck::Blocked(format!(
        "{} has no Reaction left this round (GM can grant Extra Reactions).",
        tok.name
    ))
}

/// Consumes one available reaction (preferring the standard reaction before GM extra reactions).
pub fn spend_one_reaction(tok: &mut Token) {
    if tok.reaction_available {
        tok.reaction_available = false;
    } else if tok.permissions.extra_reactions > 0 {
        tok.permissions.extra_reactions -= 1;
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::conditions::{apply_condition, ALL_CONDITIONS};
    use crate::models::{DyingState, Saves, StatPair, StatsBlock, TokenPermissions};
    use std::collections::HashMap;

    fn dummy_token(kind: &str, alignment: &str) -> Token {
        Token {
            id: "t1".into(),
            kind: kind.into(),
            faction: "enemy".into(),
            name: "Dummy".into(),
            base_name: "Dummy".into(),
            tier: "elite".into(),
            tr: 5,
            size: "Medium".into(),
            creature_type: "Monster".into(),
            alignment: alignment.into(),
            level: 5,
            x: 5,
            y: 5,
            hp: 30,
            max_hp: 30,
            pa: 20,
            max_pa: 20,
            ma: 25,
            max_ma: 25,
            ta: 5,
            max_ta: 5,
            av: 0,
            max_av: 0,
            mana: 0,
            max_mana: 0,
            stamina: 0,
            max_stamina: 0,
            ac: 18,
            speed: 5,
            crit_chance: 15,
            init_mod: 2,
            initiative: 12,
            vision: "Normal".into(),
            saves: Saves { evasion: 5, body: 5, mind: 3 },
            stats: StatsBlock {
                str: StatPair { score: 14, modifier: 3 },
                fin: StatPair { score: 12, modifier: 2 },
                fort: StatPair { score: 14, modifier: 3 },
                int: StatPair { score: 10, modifier: 1 },
                wits: StatPair { score: 12, modifier: 2 },
                cha: StatPair { score: 10, modifier: 1 },
                mem: None,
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
            race: "".into(),
            color: "#781816".into(),
            sprite: None,
            max_reach: 0,
            attacks: vec![],
            actions: vec![],
            abilities: vec![],
            spells: vec![],
            maneuvers: vec![],
        }
    }

    #[test]
    fn test_stat_modifiers_and_alignment_damage() {
        assert_eq!(mod_of(8), 0);
        assert_eq!(mod_of(17), 4);
        assert_eq!(mod_of(28), 10);

        let evil = dummy_token("pc", "Lawful Evil");
        let holy = resolve_damage(&evil, 12, "Holy", false, 0, false, false);
        assert_eq!(holy.ma_lost, 0);
        assert_eq!(holy.ta_lost, 5);
        assert_eq!(holy.hp_lost, 7);

        let good = dummy_token("pc", "Neutral Good");
        let holy_good = resolve_damage(&good, 12, "Holy", false, 0, false, false);
        assert_eq!(holy_good.ma_lost, 12);
        assert_eq!(holy_good.hp_lost, 0);
    }

    #[test]
    fn test_vulnerability_resistance_enchanted_and_vorpal() {
        let mut t = dummy_token("pc", "True Neutral");
        t.ma = 10;
        t.ta = 0;
        t.resistances.insert("Fire".into(), 15);
        t.vulnerabilities.push("Fire".into());
        let res = resolve_damage(&t, 10, "Fire", false, 2, false, false);
        // 10 * 2 = 20; res 15 - 10 = 5 -> 15; MA 10 -> 5 HP
        assert_eq!(res.ma_lost, 10);
        assert_eq!(res.hp_lost, 5);

        let mut m = dummy_token("monster", "True Neutral");
        m.av = 10;
        m.ta = 0;
        m.immunities.push("Slashing".into());
        m.resistances.insert("Slashing".into(), 20);
        let vorp = resolve_damage(&m, 15, "Slashing", false, 0, true, false);
        assert_eq!(vorp.pa_lost, 10);
        assert_eq!(vorp.hp_lost, 5);
    }

    #[test]
    fn test_critical_and_decisive_strikes() {
        let seq = [19, 10, 7, 7, 7, 4];
        let mut idx = 0;
        let mut rng = |_sides: i32| {
            let v = seq[idx];
            idx += 1;
            v
        };
        let extra = vec![ExtraDiceSpec {
            dice: "1d8".into(),
            dmg_type: "Fire".into(),
            src: "Flaming".into(),
        }];
        let p = AttackParams {
            atk_mod: 5,
            dmg_dice: "1d10",
            dmg_flat: 4,
            dmg_type: "Slashing",
            target_ac: 15,
            crit_chance: 15,
            deadly: 1,
            decisive_mult: 3,
            can_crit: true,
            mode: "normal",
            flanking: false,
            ranged_in_melee: false,
            miss_chance_self: 0,
            miss_chance_target: 0,
            target_unaware: false,
            target_unconscious: false,
            extra_dice: &extra,
        };
        let res = resolve_attack_with(&p, &mut rng);
        assert!(res.hit);
        assert_eq!(res.strike_kind, "decisive");
        assert_eq!(res.mult, 3);
        assert!(res.applies_crippled);
        assert_eq!(res.main_damage, 25);
        assert_eq!(res.extras[0].total, 4);
    }

    #[test]
    fn test_all_37_conditions_cancels_and_escalations() {
        assert_eq!(ALL_CONDITIONS.len(), 37);

        let c = apply_condition(&[], "Burning", "").conditions;
        let cancel = apply_condition(&c, "Freezing", "");
        assert_eq!(cancel.cancelled.as_deref(), Some("Burning"));
        assert!(cancel.conditions.is_empty());

        let t1 = apply_condition(&[], "Tired", "").conditions;
        let t2 = apply_condition(&t1, "Tired", "");
        assert_eq!(t2.escalated_to.as_deref(), Some("Exhausted"));
        assert!(t2.conditions.iter().any(|x| x.name == "Exhausted"));
        assert!(t2.conditions.iter().any(|x| x.name == "Tired"));

        assert_eq!(get_condition_effects(&apply_condition(&[], "Hastened", "").conditions).max_ap, 7);
        assert_eq!(get_condition_effects(&apply_condition(&[], "Freezing", "").conditions).max_ap, 2);
        assert_eq!(get_condition_effects(&apply_condition(&[], "Paralyzed", "").conditions).max_ap, 0);
    }

    #[test]
    fn test_spatial_flanking_and_opportunity_attacks() {
        let mut boss = dummy_token("monster", "Neutral Evil");
        boss.id = "b".into();
        boss.size = "Giant".into();
        boss.x = 5;
        boss.y = 5;

        let mut h1 = dummy_token("pc", "Good");
        h1.id = "h1".into();
        h1.faction = "party".into();
        h1.x = 4;
        h1.y = 6;

        let mut h2 = h1.clone();
        h2.id = "h2".into();
        h2.x = 9;
        h2.y = 6;

        assert_eq!(distance_between_tokens(&h1, &boss), 1);
        assert!(is_flanked(&h1, &boss, &[boss.clone(), h1.clone(), h2.clone()]));
        let oas = check_opportunity_attacks(&h1, 4, 6, 0, 6, &[boss, h1.clone(), h2]);
        assert_eq!(oas.len(), 1);
    }

    #[test]
    fn test_combat_off_turn_permissions_and_reactions() {
        let mut t1 = dummy_token("pc", "Good");
        t1.id = "pc1".into();
        let mut t2 = dummy_token("pc", "Good");
        t2.id = "pc2".into();

        // Inactive combat allows anyone to move or roll freely
        assert_eq!(
            check_off_turn_permission(false, Some("pc1"), &t2, false, TurnActionKind::Move, false, false),
            TurnCheck::Allowed { consume_reaction: false }
        );

        // Active combat: t2 is off-turn and blocked without reaction or GM grant
        assert!(matches!(
            check_off_turn_permission(true, Some("pc1"), &t2, false, TurnActionKind::Move, false, false),
            TurnCheck::Blocked(_)
        ));
        assert!(matches!(
            check_off_turn_permission(true, Some("pc1"), &t2, false, TurnActionKind::Roll, false, false),
            TurnCheck::Blocked(_)
        ));

        // Choosing Reaction consumes 1 reaction and allows off-turn action
        assert_eq!(
            check_off_turn_permission(true, Some("pc1"), &t2, false, TurnActionKind::Roll, true, false),
            TurnCheck::Allowed { consume_reaction: true }
        );
        spend_one_reaction(&mut t2);
        assert!(!t2.reaction_available);

        // Second reaction attempt blocked unless GM grants extra reaction or permission
        assert!(matches!(
            check_off_turn_permission(true, Some("pc1"), &t2, false, TurnActionKind::Move, true, false),
            TurnCheck::Blocked(_)
        ));
        t2.permissions.extra_reactions = 1;
        assert_eq!(
            check_off_turn_permission(true, Some("pc1"), &t2, false, TurnActionKind::Move, true, false),
            TurnCheck::Allowed { consume_reaction: true }
        );
        spend_one_reaction(&mut t2);
        assert_eq!(t2.permissions.extra_reactions, 0);

        // GM off-turn permission bypasses reaction cost
        t2.permissions.allow_actions = true;
        assert_eq!(
            check_off_turn_permission(true, Some("pc1"), &t2, false, TurnActionKind::Action, false, false),
            TurnCheck::Allowed { consume_reaction: false }
        );
    }
}
