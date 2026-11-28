mod conditions;
mod models;
mod rules;
mod scenarios;

use axum::{
    extract::{DefaultBodyLimit, Query, State},
    http::StatusCode,
    routing::{get, post},
    Json, Router,
};
use conditions::{apply_condition, get_condition_effects, remove_condition, ALL_CONDITIONS};
use models::{GameState, Light, MapState, MonsterTemplate, Portal, TokenPermissions, Wall};
use rules::{
    check_off_turn_permission, check_opportunity_attacks, default_rng_fn, distance_between_tokens,
    is_flanked, resolve_attack_with, resolve_damage, roll_d20_with, roll_dice_with, size_footprint,
    size_reach, spend_one_reaction, AttackParams, TurnActionKind, TurnCheck,
};
use scenarios::{
    apply_damage_result_to_token, build_initiative_order, build_scenario, check_token_death,
    insert_token_in_initiative, load_monsters, push_log, refresh_derived, start_turn_for,
    token_from_monster, uid,
};
use serde::{Deserialize, Serialize};
use std::sync::{Arc, Mutex};
use tower_http::services::ServeDir;

struct AppInner {
    state: GameState,
    undo_stack: Vec<GameState>,
    redo_stack: Vec<GameState>,
    monsters: Vec<MonsterTemplate>,
}

type SharedApp = Arc<Mutex<AppInner>>;

fn snapshot_and_mutate<F, R>(app: &SharedApp, f: F) -> (GameState, R)
where
    F: FnOnce(&mut GameState, &[MonsterTemplate]) -> R,
{
    let mut g = app.lock().expect("state mutex poisoned");
    let prev = g.state.clone();
    g.undo_stack.push(prev);
    if g.undo_stack.len() > 40 {
        g.undo_stack.remove(0);
    }
    g.redo_stack.clear();
    let monsters = g.monsters.clone();
    let result = f(&mut g.state, &monsters);
    let can_u = !g.undo_stack.is_empty();
    let can_r = !g.redo_stack.is_empty();
    refresh_derived(&mut g.state, can_u, can_r);
    (g.state.clone(), result)
}

#[derive(Serialize)]
struct ApiResponse<T: Serialize> {
    state: GameState,
    #[serde(skip_serializing_if = "Option::is_none")]
    toast: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    toast_kind: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    extra: Option<T>,
}

fn ok_state(state: GameState, toast: Option<String>, toast_kind: Option<String>) -> Json<ApiResponse<()>> {
    Json(ApiResponse {
        state,
        toast,
        toast_kind,
        extra: None,
    })
}

async fn get_state(State(app): State<SharedApp>) -> Json<GameState> {
    let mut g = app.lock().unwrap();
    let can_u = !g.undo_stack.is_empty();
    let can_r = !g.redo_stack.is_empty();
    refresh_derived(&mut g.state, can_u, can_r);
    Json(g.state.clone())
}

#[derive(Deserialize)]
struct MonsterQuery {
    q: Option<String>,
    tier: Option<String>,
    max_tr: Option<i32>,
}

async fn get_monsters(
    State(app): State<SharedApp>,
    Query(params): Query<MonsterQuery>,
) -> Json<Vec<MonsterTemplate>> {
    let g = app.lock().unwrap();
    let q = params.q.unwrap_or_default().to_lowercase();
    let tier = params.tier.unwrap_or_default();
    let res: Vec<MonsterTemplate> = g
        .monsters
        .iter()
        .filter(|m| {
            if !tier.is_empty() && m.tier != tier {
                return false;
            }
            if let Some(max_tr) = params.max_tr {
                if m.tr > max_tr {
                    return false;
                }
            }
            if !q.is_empty()
                && !m.name.to_lowercase().contains(&q)
                && !m.creature_type.to_lowercase().contains(&q)
            {
                return false;
            }
            true
        })
        .take(60)
        .cloned()
        .collect();
    Json(res)
}

#[derive(Serialize)]
struct ConditionInfo {
    name: &'static str,
    note: &'static str,
}

async fn get_conditions() -> Json<Vec<ConditionInfo>> {
    Json(
        ALL_CONDITIONS
            .iter()
            .map(|c| ConditionInfo {
                name: c.name,
                note: c.note,
            })
            .collect(),
    )
}

#[derive(Deserialize)]
struct ScenarioReq {
    kind: String,
}

async fn post_scenario(State(app): State<SharedApp>, Json(req): Json<ScenarioReq>) -> Json<ApiResponse<()>> {
    let mut g = app.lock().unwrap();
    g.undo_stack.clear();
    g.redo_stack.clear();
    g.state = build_scenario(&req.kind, &g.monsters);
    let title = g.state.map.title.clone();
    ok_state(g.state.clone(), Some(format!("Loaded {}", title)), None)
}

async fn post_undo(State(app): State<SharedApp>) -> Json<ApiResponse<()>> {
    let mut g = app.lock().unwrap();
    if let Some(prev) = g.undo_stack.pop() {
        let cur = g.state.clone();
        g.redo_stack.push(cur);
        g.state = prev;
    }
    let can_u = !g.undo_stack.is_empty();
    let can_r = !g.redo_stack.is_empty();
    refresh_derived(&mut g.state, can_u, can_r);
    ok_state(g.state.clone(), Some("Undid last action.".into()), None)
}

async fn post_redo(State(app): State<SharedApp>) -> Json<ApiResponse<()>> {
    let mut g = app.lock().unwrap();
    if let Some(next) = g.redo_stack.pop() {
        let cur = g.state.clone();
        g.undo_stack.push(cur);
        g.state = next;
    }
    let can_u = !g.undo_stack.is_empty();
    let can_r = !g.redo_stack.is_empty();
    refresh_derived(&mut g.state, can_u, can_r);
    ok_state(g.state.clone(), Some("Redid action.".into()), None)
}

#[derive(Deserialize)]
struct SelectReq {
    #[serde(rename = "tokenId")]
    token_id: Option<String>,
}

async fn post_select(State(app): State<SharedApp>, Json(req): Json<SelectReq>) -> Json<GameState> {
    let mut g = app.lock().unwrap();
    g.state.selected_id = req.token_id;
    let can_u = !g.undo_stack.is_empty();
    let can_r = !g.redo_stack.is_empty();
    refresh_derived(&mut g.state, can_u, can_r);
    Json(g.state.clone())
}

async fn post_next_turn(State(app): State<SharedApp>) -> Json<ApiResponse<()>> {
    let g = app.lock().unwrap();
    if !g.state.combat_active {
        return ok_state(
            g.state.clone(),
            Some("Combat is not active — GM must Start Combat in Initiative first.".into()),
            Some("dmg".into()),
        );
    }
    drop(g);
    let (st, msg) = snapshot_and_mutate(&app, |st, _| {
        if st.initiative.is_empty() {
            return None;
        }
        let cur_id = st.initiative[st.turn_index].token_id.clone();
        if let Some(cur) = st.tokens.iter_mut().find(|t| t.id == cur_id) {
            if !cur.dying.dead && cur.conditions.iter().any(|c| c.name == "Dying") {
                let roll = default_rng_fn(100);
                let target = cur.stats.fort.modifier + cur.level;
                let ok = roll <= target;
                cur.dying.rounds += 1;
                if !ok {
                    cur.dying.fails = (cur.dying.fails + 1).min(3);
                }
                let death_note = check_token_death(cur);
                let nm = cur.name.clone();
                let fails = cur.dying.fails;
                let rounds = cur.dying.rounds;
                push_log(
                    st,
                    &format!("{}: Death Save", nm),
                    &format!(
                        "d100 {} vs ≤ {}: {} (Fails {}/3, Round {}/5)",
                        roll,
                        target,
                        if ok { "Success" } else { "Failure" },
                        fails,
                        rounds
                    ),
                    if ok { "heal" } else { "dmg" },
                );
                if let Some(dn) = death_note {
                    push_log(st, &dn, "", "dmg");
                }
            }
        }
        st.turn_index = (st.turn_index + 1) % st.initiative.len();
        if st.turn_index == 0 {
            st.round += 1;
        }
        let next_id = st.initiative[st.turn_index].token_id.clone();
        st.selected_id = Some(next_id.clone());
        let mut tick_logs = Vec::new();
        let mut summary = None;
        if let Some(nxt) = st.tokens.iter_mut().find(|t| t.id == next_id) {
            tick_logs = start_turn_for(nxt);
            summary = Some((
                format!("Round {}: {}'s turn", st.round, nxt.name),
                format!("AP {}/{} · Speed {} m", nxt.ap, nxt.max_ap, nxt.speed),
            ));
        }
        for (title, detail, kind) in tick_logs {
            push_log(st, &title, &detail, &kind);
        }
        if let Some((t, d)) = summary {
            push_log(st, &t, &d, "info");
            return Some(t);
        }
        None
    });
    ok_state(st, msg, None)
}

async fn post_roll_init(State(app): State<SharedApp>) -> Json<ApiResponse<()>> {
    let (st, _) = snapshot_and_mutate(&app, |st, _| {
        let order = build_initiative_order(&mut st.tokens);
        st.initiative = order;
        st.turn_index = 0;
        st.round = 1;
        let first_id = st.initiative.first().map(|s| s.token_id.clone());
        st.selected_id = first_id.clone();
        if let Some(fid) = first_id {
            if let Some(first) = st.tokens.iter_mut().find(|t| t.id == fid) {
                let logs = start_turn_for(first);
                for (t, d, k) in logs {
                    push_log(st, &t, &d, &k);
                }
            }
        }
        let desc = st
            .initiative
            .iter()
            .filter_map(|s| st.tokens.iter().find(|t| t.id == s.token_id).map(|t| format!("{} ({})", t.name, s.roll)))
            .collect::<Vec<_>>()
            .join(", ");
        push_log(st, "Rolled Initiative for all combatants", &desc, "info");
    });
    ok_state(st, Some("Initiative rolled!".into()), None)
}

#[derive(Deserialize)]
struct CombatToggleReq {
    active: bool,
}

async fn post_combat_toggle(
    State(app): State<SharedApp>,
    Json(req): Json<CombatToggleReq>,
) -> Json<ApiResponse<()>> {
    let (st, toast_msg) = snapshot_and_mutate(&app, |st, _| {
        st.combat_active = req.active;
        for t in st.tokens.iter_mut() {
            t.permissions = TokenPermissions::default();
            t.move_pool = 0;
            t.reaction_available = true;
        }
        if req.active {
            let order = build_initiative_order(&mut st.tokens);
            st.initiative = order;
            st.turn_index = 0;
            st.round = 1;
            let first_id = st.initiative.first().map(|s| s.token_id.clone());
            st.selected_id = first_id.clone();
            if let Some(fid) = first_id {
                if let Some(first) = st.tokens.iter_mut().find(|t| t.id == fid) {
                    let logs = start_turn_for(first);
                    for (t, d, k) in logs {
                        push_log(st, &t, &d, &k);
                    }
                }
            }
            let desc = st
                .initiative
                .iter()
                .filter_map(|s| st.tokens.iter().find(|t| t.id == s.token_id).map(|t| format!("{} ({})", t.name, s.roll)))
                .collect::<Vec<_>>()
                .join(", ");
            push_log(st, "Combat Started — Initiative Rolled", &desc, "crit");
            "Combat active! Initiative rolled for all tokens.".to_string()
        } else {
            push_log(st, "Combat Ended", "Free exploration resumed; off-turn grants cleared.", "info");
            "Combat ended. Exploration mode active.".to_string()
        }
    });
    ok_state(st, Some(toast_msg), None)
}

#[derive(Deserialize)]
struct TokenPermissionsReq {
    #[serde(rename = "tokenId")]
    token_id: String,
    #[serde(default, rename = "allowMove")]
    allow_move: bool,
    #[serde(default, rename = "allowRoll")]
    allow_roll: bool,
    #[serde(default, rename = "allowActions")]
    allow_actions: bool,
    #[serde(default, rename = "extraReactions")]
    extra_reactions: i32,
    #[serde(default, rename = "refreshReaction")]
    refresh_reaction: bool,
}

async fn post_token_permissions(
    State(app): State<SharedApp>,
    Json(req): Json<TokenPermissionsReq>,
) -> Json<ApiResponse<()>> {
    let (st, msg) = snapshot_and_mutate(&app, |st, _| {
        let Some(t) = st.tokens.iter_mut().find(|x| x.id == req.token_id) else {
            return "Token not found.".to_string();
        };
        t.permissions = TokenPermissions {
            allow_move: req.allow_move,
            allow_roll: req.allow_roll,
            allow_actions: req.allow_actions,
            extra_reactions: req.extra_reactions.max(0),
        };
        if req.refresh_reaction {
            t.reaction_available = true;
        }
        let mut grants = Vec::new();
        if t.permissions.allow_move { grants.push("Move".into()); }
        if t.permissions.allow_roll { grants.push("Roll".into()); }
        if t.permissions.allow_actions { grants.push("Actions".into()); }
        if t.permissions.extra_reactions > 0 { grants.push(format!("+{} React", t.permissions.extra_reactions)); }
        if req.refresh_reaction { grants.push("React Refreshed".into()); }
        let summary = if grants.is_empty() { "None (standard turn rules)".into() } else { grants.join(", ") };
        let nm = t.name.clone();
        push_log(st, &format!("GM Permissions: {}", nm), &summary, "info");
        format!("Updated {} permissions: {}", nm, summary)
    });
    ok_state(st, Some(msg), None)
}

#[derive(Deserialize)]
struct MoveReq {
    #[serde(rename = "tokenId")]
    token_id: String,
    #[serde(rename = "toX")]
    to_x: i32,
    #[serde(rename = "toY")]
    to_y: i32,
    #[serde(default, rename = "freeMove")]
    free_move: bool,
    #[serde(default, rename = "asReaction")]
    as_reaction: bool,
    #[serde(default, rename = "gmOverride")]
    gm_override: bool,
}

async fn post_move(State(app): State<SharedApp>, Json(req): Json<MoveReq>) -> Json<ApiResponse<()>> {
    let g = app.lock().unwrap();
    let Some(idx) = g.state.tokens.iter().position(|t| t.id == req.token_id) else {
        return ok_state(g.state.clone(), Some("Token not found.".into()), Some("dmg".into()));
    };
    let tok = g.state.tokens[idx].clone();
    let active_id = g.state.initiative.get(g.state.turn_index).map(|s| s.token_id.clone());
    let f = size_footprint(&tok.size);
    let nx = req.to_x.clamp(0, g.state.map.cols - f);
    let ny = req.to_y.clamp(0, g.state.map.rows - f);
    if nx == tok.x && ny == tok.y {
        return ok_state(g.state.clone(), None, None);
    }

    let dist = (nx - tok.x).abs().max((ny - tok.y).abs());
    let dest_difficult = g.state.map.difficult.contains(&format!("{},{}", nx, ny));
    let cost_meters = dist * if dest_difficult { 2 } else { 1 };
    let eff = get_condition_effects(&tok.conditions);

    let turn_check = check_off_turn_permission(
        g.state.combat_active,
        active_id.as_deref(),
        &tok,
        eff.no_reaction,
        TurnActionKind::Move,
        req.as_reaction,
        req.free_move || req.gm_override,
    );
    let consume_reaction = match turn_check {
        TurnCheck::Allowed { consume_reaction } => consume_reaction,
        TurnCheck::Blocked(reason) => {
            return ok_state(g.state.clone(), Some(reason), Some("dmg".into()));
        }
    };

    let bypass_ap_pool = !g.state.combat_active || req.free_move || req.gm_override || consume_reaction || tok.permissions.allow_move;

    if !req.free_move && !req.gm_override && !eff.can_move {
        return ok_state(
            g.state.clone(),
            Some(format!("{} is Pinned/Crippled and cannot move (hold Shift+Drag for GM override).", tok.name)),
            Some("dmg".into()),
        );
    }

    let eff_speed = ((tok.speed as f64) * eff.speed_mult).floor().max(1.0) as i32;
    let mut ap_needed = 0;
    let mut new_pool = tok.move_pool;
    if bypass_ap_pool {
        if g.state.combat_active && !req.free_move && !req.gm_override && dist > eff_speed {
            return ok_state(
                g.state.clone(),
                Some(format!("Off-turn move limited to Speed {} m (tried {} m).", eff_speed, dist)),
                Some("dmg".into()),
            );
        }
    } else if cost_meters > new_pool {
        let short_by = cost_meters - new_pool;
        ap_needed = (short_by + eff_speed - 1) / eff_speed;
        if ap_needed > tok.ap {
            return ok_state(
                g.state.clone(),
                Some(format!("Not enough AP to move {} m (needs {} AP, has {}).", cost_meters, ap_needed, tok.ap)),
                Some("dmg".into()),
            );
        }
        new_pool = new_pool + ap_needed * eff_speed - cost_meters;
    } else {
        new_pool -= cost_meters;
    }

    let provokers = if !g.state.combat_active || req.free_move || req.gm_override {
        vec![]
    } else {
        check_opportunity_attacks(&tok, tok.x, tok.y, nx, ny, &g.state.tokens)
    };
    drop(g);

    let (st, _) = snapshot_and_mutate(&app, |st, _| {
        let t = &mut st.tokens[idx];
        t.x = nx;
        t.y = ny;
        if consume_reaction {
            spend_one_reaction(t);
        } else if !bypass_ap_pool {
            t.ap -= ap_needed;
            t.move_pool = new_pool;
        }
        let nm = t.name.clone();
        let mp = t.move_pool;
        let suffix = if consume_reaction {
            " (Reaction)".to_string()
        } else if st.combat_active && (req.free_move || req.gm_override) {
            " (GM Free Move)".to_string()
        } else if st.combat_active && t.permissions.allow_move && active_id.as_deref() != Some(t.id.as_str()) {
            " (GM Permitted Move)".to_string()
        } else {
            String::new()
        };
        push_log(
            st,
            &format!("{} moved {} m{}", nm, dist, suffix),
            &format!(
                "{}Move Pool {} m left{}",
                if ap_needed > 0 { format!("Spent {} AP · ", ap_needed) } else { String::new() },
                mp,
                if dest_difficult { " (difficult terrain ×2)" } else { "" }
            ),
            "info",
        );
    });

    let oa_toast = if !provokers.is_empty() {
        Some(format!("Opportunity Attack! {} moved out of reach of {} (uses Reaction).", tok.name, provokers.join(", ")))
    } else {
        None
    };
    let oa_kind = if !provokers.is_empty() { Some("dmg".into()) } else { None };
    ok_state(st, oa_toast, oa_kind)
}

#[derive(Deserialize)]
struct AttackPreviewReq {
    #[serde(rename = "attackerId")]
    attacker_id: String,
    #[serde(rename = "targetId")]
    target_id: String,
    #[serde(rename = "attackIndex")]
    attack_index: usize,
    #[serde(default = "default_normal", rename = "rollMode")]
    roll_mode: String,
    #[serde(default, rename = "asReaction")]
    as_reaction: bool,
    #[serde(default, rename = "gmOverride")]
    gm_override: bool,
}
fn default_normal() -> String {
    "normal".into()
}

#[derive(Serialize)]
struct AttackPreviewResp {
    #[serde(rename = "attackerName")]
    attacker_name: String,
    #[serde(rename = "targetName")]
    target_name: String,
    #[serde(rename = "attackName")]
    attack_name: String,
    dist: i32,
    #[serde(rename = "modTotal")]
    mod_total: i32,
    #[serde(rename = "effectiveAc")]
    effective_ac: i32,
    #[serde(rename = "rollMode")]
    roll_mode: String,
    #[serde(rename = "critChance")]
    crit_chance: i32,
    #[serde(rename = "decFrom")]
    dec_from: i32,
    dice: String,
    flat: i32,
    #[serde(rename = "dmgType")]
    dmg_type: String,
    #[serde(rename = "extraSummary")]
    extra_summary: String,
    #[serde(rename = "apCost")]
    ap_cost: i32,
    notes: Vec<String>,
}

async fn post_attack_preview(
    State(app): State<SharedApp>,
    Json(req): Json<AttackPreviewReq>,
) -> Result<Json<AttackPreviewResp>, (StatusCode, String)> {
    let g = app.lock().unwrap();
    let attacker = g
        .state
        .tokens
        .iter()
        .find(|t| t.id == req.attacker_id)
        .ok_or((StatusCode::NOT_FOUND, "Attacker not found.".into()))?;
    let target = g
        .state
        .tokens
        .iter()
        .find(|t| t.id == req.target_id)
        .ok_or((StatusCode::NOT_FOUND, "Target not found.".into()))?;
    let atk = attacker
        .attacks
        .get(req.attack_index)
        .ok_or((StatusCode::BAD_REQUEST, "Attack not found.".into()))?;

    let a_cond = get_condition_effects(&attacker.conditions);
    let active_id = g.state.initiative.get(g.state.turn_index).map(|s| s.token_id.as_str());
    if let TurnCheck::Blocked(reason) = check_off_turn_permission(
        g.state.combat_active,
        active_id,
        attacker,
        a_cond.no_reaction,
        TurnActionKind::Action,
        req.as_reaction,
        req.gm_override,
    ) {
        return Err((StatusCode::FORBIDDEN, reason));
    }

    let dist = distance_between_tokens(attacker, target);
    let t_cond = get_condition_effects(&target.conditions);

    let flanking = !atk.ranged && is_flanked(attacker, target, &g.state.tokens);
    let hostile_in_melee = atk.ranged
        && g.state.tokens.iter().any(|o| {
            o.id != attacker.id
                && o.faction != attacker.faction
                && o.hp > 0
                && distance_between_tokens(attacker, o) <= size_reach(&o.size, o.max_reach)
        });

    let is_adv = t_cond.adv_against || (a_cond.names.contains("Invisible") && t_cond.names.contains("Unaware"));
    let is_dis = a_cond.dis_attacks;
    let mut mode = req.roll_mode.as_str();
    if is_adv && !is_dis {
        mode = if mode == "dis" { "normal" } else { "adv" };
    } else if is_dis && !is_adv {
        mode = if mode == "adv" { "normal" } else { "dis" };
    }

    let mod_total = atk.atk_mod
        + a_cond.atk_delta
        + if flanking { 2 } else { 0 }
        + if hostile_in_melee { -5 } else { 0 };
    let effective_ac = target.ac + t_cond.ac_delta;
    let dec_from = (20 - atk.deadly).clamp(1, 20);
    let extra_summary = if atk.extra.is_empty() {
        "None".into()
    } else {
        atk.extra
            .iter()
            .map(|e| format!("{} {}", e.dice, e.dmg_type))
            .collect::<Vec<_>>()
            .join(", ")
    };

    let mut notes = Vec::new();
    if flanking { notes.push("Flanking (+2)".into()); }
    if hostile_in_melee { notes.push("Ranged in melee (−5)".into()); }
    if mode != "normal" {
        notes.push(if mode == "adv" { "Advantage".into() } else { "Disadvantage".into() });
    }
    if dist > atk.range {
        notes.push(format!("⚠ Distance {} m exceeds range {} m", dist, atk.range));
    }
    if atk.ap > attacker.ap {
        notes.push(format!("AP Carryover: spends {} AP now, {} AP owed next turn", attacker.ap, atk.ap - attacker.ap));
    }

    Ok(Json(AttackPreviewResp {
        attacker_name: attacker.name.clone(),
        target_name: target.name.clone(),
        attack_name: atk.name.clone(),
        dist,
        mod_total,
        effective_ac,
        roll_mode: mode.to_string(),
        crit_chance: attacker.crit_chance,
        dec_from,
        dice: atk.dice.clone(),
        flat: atk.flat,
        dmg_type: atk.dmg_type.clone(),
        extra_summary,
        ap_cost: atk.ap,
        notes,
    }))
}

#[derive(Deserialize)]
struct AttackResolveReq {
    #[serde(rename = "attackerId")]
    attacker_id: String,
    #[serde(rename = "targetId")]
    target_id: String,
    #[serde(rename = "attackIndex")]
    attack_index: usize,
    #[serde(default = "default_normal", rename = "rollMode")]
    roll_mode: String,
    #[serde(default)]
    nonlethal: bool,
    #[serde(default, rename = "isTrue")]
    is_true: bool,
    #[serde(default = "default_true_flag", rename = "spendAp")]
    spend_ap: bool,
    #[serde(default, rename = "asReaction")]
    as_reaction: bool,
    #[serde(default, rename = "gmOverride")]
    gm_override: bool,
}
fn default_true_flag() -> bool {
    true
}

#[derive(Serialize)]
struct AttackOutcome {
    #[serde(rename = "d20Nat")]
    d20_nat: i32,
    #[serde(rename = "d20Text")]
    d20_text: String,
    #[serde(rename = "modTotal")]
    mod_total: i32,
    #[serde(rename = "totalAtk")]
    total_atk: i32,
    #[serde(rename = "effectiveAc")]
    effective_ac: i32,
    hit: bool,
    #[serde(rename = "strikeKind")]
    strike_kind: String,
    #[serde(rename = "totalDamage")]
    total_damage: i32,
    #[serde(rename = "dmgType")]
    dmg_type: String,
}

async fn post_attack_resolve(
    State(app): State<SharedApp>,
    Json(req): Json<AttackResolveReq>,
) -> Json<ApiResponse<AttackOutcome>> {
    let g = app.lock().unwrap();
    let Some(attacker) = g.state.tokens.iter().find(|t| t.id == req.attacker_id).cloned() else {
        return Json(ApiResponse { state: g.state.clone(), toast: Some("Attacker not found.".into()), toast_kind: Some("dmg".into()), extra: None });
    };
    let Some(target) = g.state.tokens.iter().find(|t| t.id == req.target_id).cloned() else {
        return Json(ApiResponse { state: g.state.clone(), toast: Some("Target not found.".into()), toast_kind: Some("dmg".into()), extra: None });
    };
    let Some(atk) = attacker.attacks.get(req.attack_index).cloned() else {
        return Json(ApiResponse { state: g.state.clone(), toast: Some("Attack not found.".into()), toast_kind: Some("dmg".into()), extra: None });
    };

    let a_cond = get_condition_effects(&attacker.conditions);
    let t_cond = get_condition_effects(&target.conditions);
    let active_id = g.state.initiative.get(g.state.turn_index).map(|s| s.token_id.as_str());
    if let TurnCheck::Blocked(reason) = check_off_turn_permission(
        g.state.combat_active,
        active_id,
        &attacker,
        a_cond.no_reaction,
        TurnActionKind::Action,
        req.as_reaction,
        req.gm_override,
    ) {
        return Json(ApiResponse { state: g.state.clone(), toast: Some(reason), toast_kind: Some("dmg".into()), extra: None });
    }

    let flanking = !atk.ranged && is_flanked(&attacker, &target, &g.state.tokens);
    let hostile_in_melee = atk.ranged
        && g.state.tokens.iter().any(|o| {
            o.id != attacker.id
                && o.faction != attacker.faction
                && o.hp > 0
                && distance_between_tokens(&attacker, o) <= size_reach(&o.size, o.max_reach)
        });
    let is_adv = t_cond.adv_against || (a_cond.names.contains("Invisible") && t_cond.names.contains("Unaware"));
    let is_dis = a_cond.dis_attacks;
    let mut mode = req.roll_mode.as_str();
    if is_adv && !is_dis {
        mode = if mode == "dis" { "normal" } else { "adv" };
    } else if is_dis && !is_adv {
        mode = if mode == "adv" { "normal" } else { "dis" };
    }
    drop(g);

    let res = resolve_attack_with(
        &AttackParams {
            atk_mod: atk.atk_mod + a_cond.atk_delta,
            dmg_dice: &atk.dice,
            dmg_flat: atk.flat,
            dmg_type: &atk.dmg_type,
            target_ac: target.ac + t_cond.ac_delta,
            crit_chance: attacker.crit_chance,
            deadly: atk.deadly,
            decisive_mult: atk.decisive_mult.max(3),
            can_crit: !atk.is_spell,
            mode,
            flanking,
            ranged_in_melee: hostile_in_melee,
            miss_chance_self: a_cond.miss_self,
            miss_chance_target: t_cond.miss_against,
            target_unaware: t_cond.names.contains("Unaware"),
            target_unconscious: t_cond.names.contains("Unconscious"),
            extra_dice: &atk.extra,
        },
        &mut default_rng_fn,
    );

    let main_damage = if res.hit { res.main_damage } else { 0 };
    let extra_damage: i32 = if res.hit { res.extras.iter().map(|e| e.total).sum() } else { 0 };
    let extra_type = res.extras.first().map(|e| e.dmg_type.clone()).unwrap_or_else(|| "Fire".into());

    let (st, (toast_msg, toast_kind, total_dealt)) = snapshot_and_mutate(&app, |st, _| {
        let mut atk_name = String::new();
        let active_id = st.initiative.get(st.turn_index).map(|s| s.token_id.clone());
        if let Some(atk_t) = st.tokens.iter_mut().find(|t| t.id == req.attacker_id) {
            atk_name = atk_t.name.clone();
            let a_c = get_condition_effects(&atk_t.conditions);
            if let TurnCheck::Allowed { consume_reaction: true } = check_off_turn_permission(
                st.combat_active,
                active_id.as_deref(),
                atk_t,
                a_c.no_reaction,
                TurnActionKind::Action,
                req.as_reaction,
                req.gm_override,
            ) {
                spend_one_reaction(atk_t);
            } else if req.spend_ap && st.combat_active && (!atk_t.permissions.allow_actions || active_id.as_deref() == Some(atk_t.id.as_str())) {
                if atk.ap <= atk_t.ap {
                    atk_t.ap -= atk.ap;
                } else {
                    atk_t.ap_owed += atk.ap - atk_t.ap;
                    atk_t.ap = 0;
                }
            }
        }
        let mut def_name = String::new();
        let mut log_steps = vec![format!("Roll {} vs AC {}", res.total_atk, res.effective_ac)];
        let mut dealt = 0;
        if let Some(def_t) = st.tokens.iter_mut().find(|t| t.id == req.target_id) {
            def_name = def_t.name.clone();
            if main_damage > 0 {
                let r1 = resolve_damage(def_t, main_damage, &atk.dmg_type, req.is_true, atk.enchanted, atk.vorpal, req.nonlethal);
                dealt += r1.pa_lost + r1.ma_lost + r1.ta_lost + r1.hp_lost;
                let notes = apply_damage_result_to_token(def_t, &r1);
                log_steps.push(r1.steps.join(" · "));
                log_steps.extend(notes);
            }
            if extra_damage > 0 {
                let r2 = resolve_damage(def_t, extra_damage, &extra_type, false, 0, false, req.nonlethal);
                dealt += r2.pa_lost + r2.ma_lost + r2.ta_lost + r2.hp_lost;
                let notes = apply_damage_result_to_token(def_t, &r2);
                log_steps.push(format!("Magic: {}", r2.steps.join(" · ")));
                log_steps.extend(notes);
            }
            if res.applies_crippled {
                def_t.conditions = apply_condition(&def_t.conditions, "Crippled", "").conditions;
                log_steps.push("Target Crippled!".into());
            }
            if def_t.conditions.iter().any(|c| c.name == "Unaware") {
                def_t.conditions = remove_condition(&def_t.conditions, "Unaware");
            }
        }
        let label = if res.hit {
            match res.strike_kind.as_str() {
                "decisive" => "DECISIVE!",
                "critical" => "CRITICAL!",
                _ => "Hit",
            }
        } else {
            "Miss"
        };
        let l_kind = if res.strike_kind != "normal" {
            "crit"
        } else if res.hit {
            "dmg"
        } else {
            "info"
        };
        push_log(st, &format!("{} → {} ({}): {}", atk_name, def_name, atk.name, label), &log_steps.join(" | "), l_kind);
        (
            format!("{} {} {}", atk_name, if res.hit { "hit" } else { "missed" }, def_name),
            l_kind.to_string(),
            dealt,
        )
    });

    Json(ApiResponse {
        state: st,
        toast: Some(toast_msg),
        toast_kind: Some(toast_kind),
        extra: Some(AttackOutcome {
            d20_nat: res.d20_nat,
            d20_text: res.d20_text,
            mod_total: res.mod_total,
            total_atk: res.total_atk,
            effective_ac: res.effective_ac,
            hit: res.hit,
            strike_kind: res.strike_kind,
            total_damage: total_dealt.max(main_damage + extra_damage),
            dmg_type: atk.dmg_type,
        }),
    })
}

#[derive(Deserialize)]
struct AttackApplyReq {
    #[serde(rename = "attackerId")]
    attacker_id: String,
    #[serde(rename = "targetId")]
    target_id: String,
    #[serde(rename = "attackName")]
    attack_name: String,
    #[serde(rename = "rollSummary")]
    roll_summary: String,
    hit: bool,
    #[serde(rename = "strikeKind")]
    strike_kind: String,
    #[serde(rename = "mainDamage")]
    main_damage: i32,
    #[serde(rename = "dmgType")]
    dmg_type: String,
    #[serde(rename = "extraDamage")]
    extra_damage: i32,
    #[serde(rename = "extraType")]
    extra_type: String,
    #[serde(rename = "applyCrippled")]
    apply_crippled: bool,
    nonlethal: bool,
    #[serde(rename = "isTrue")]
    is_true: bool,
    #[serde(rename = "spendAp")]
    spend_ap: bool,
    #[serde(rename = "apCost")]
    ap_cost: i32,
    enchanted: i32,
    vorpal: bool,
    #[serde(default, rename = "asReaction")]
    as_reaction: bool,
    #[serde(default, rename = "gmOverride")]
    gm_override: bool,
}

async fn post_attack_apply(State(app): State<SharedApp>, Json(req): Json<AttackApplyReq>) -> Json<ApiResponse<()>> {
    let g = app.lock().unwrap();
    if let Some(atk_t) = g.state.tokens.iter().find(|t| t.id == req.attacker_id) {
        let active_id = g.state.initiative.get(g.state.turn_index).map(|s| s.token_id.as_str());
        let a_cond = get_condition_effects(&atk_t.conditions);
        if let TurnCheck::Blocked(reason) = check_off_turn_permission(
            g.state.combat_active,
            active_id,
            atk_t,
            a_cond.no_reaction,
            TurnActionKind::Action,
            req.as_reaction,
            req.gm_override,
        ) {
            return ok_state(g.state.clone(), Some(reason), Some("dmg".into()));
        }
    }
    drop(g);

    let (st, (toast_msg, toast_kind)) = snapshot_and_mutate(&app, |st, _| {
        let mut atk_name = String::new();
        let active_id = st.initiative.get(st.turn_index).map(|s| s.token_id.clone());
        if let Some(atk_t) = st.tokens.iter_mut().find(|t| t.id == req.attacker_id) {
            atk_name = atk_t.name.clone();
            let a_cond = get_condition_effects(&atk_t.conditions);
            if let TurnCheck::Allowed { consume_reaction: true } = check_off_turn_permission(
                st.combat_active,
                active_id.as_deref(),
                atk_t,
                a_cond.no_reaction,
                TurnActionKind::Action,
                req.as_reaction,
                req.gm_override,
            ) {
                spend_one_reaction(atk_t);
            } else if req.spend_ap && st.combat_active && (!atk_t.permissions.allow_actions || active_id.as_deref() == Some(atk_t.id.as_str())) {
                if req.ap_cost <= atk_t.ap {
                    atk_t.ap -= req.ap_cost;
                } else {
                    atk_t.ap_owed += req.ap_cost - atk_t.ap;
                    atk_t.ap = 0;
                }
            }
        }
        let mut def_name = String::new();
        let mut log_steps = vec![req.roll_summary.clone()];
        if let Some(def_t) = st.tokens.iter_mut().find(|t| t.id == req.target_id) {
            def_name = def_t.name.clone();
            if req.main_damage > 0 {
                let r1 = resolve_damage(
                    def_t,
                    req.main_damage,
                    &req.dmg_type,
                    req.is_true,
                    req.enchanted,
                    req.vorpal,
                    req.nonlethal,
                );
                let notes = apply_damage_result_to_token(def_t, &r1);
                log_steps.push(r1.steps.join(" · "));
                log_steps.extend(notes);
            }
            if req.extra_damage > 0 {
                let r2 = resolve_damage(def_t, req.extra_damage, &req.extra_type, false, 0, false, req.nonlethal);
                let notes = apply_damage_result_to_token(def_t, &r2);
                log_steps.push(format!("Magic: {}", r2.steps.join(" · ")));
                log_steps.extend(notes);
            }
            if req.apply_crippled {
                def_t.conditions = apply_condition(&def_t.conditions, "Crippled", "").conditions;
                log_steps.push("Target Crippled!".into());
            }
            if def_t.conditions.iter().any(|c| c.name == "Unaware") {
                def_t.conditions = remove_condition(&def_t.conditions, "Unaware");
            }
        }
        let label = if req.hit {
            match req.strike_kind.as_str() {
                "decisive" => "DECISIVE!",
                "critical" => "CRITICAL!",
                _ => "Hit",
            }
        } else {
            "Miss"
        };
        let l_kind = if req.strike_kind != "normal" {
            "crit"
        } else if req.hit {
            "dmg"
        } else {
            "info"
        };
        push_log(
            st,
            &format!("{} → {} ({}): {}", atk_name, def_name, req.attack_name, label),
            &log_steps.join(" | "),
            l_kind,
        );
        (
            format!("{} {} {}", atk_name, if req.hit { "hit" } else { "missed" }, def_name),
            l_kind.to_string(),
        )
    });
    ok_state(st, Some(toast_msg), Some(toast_kind))
}

#[derive(Deserialize)]
struct AoeResolveReq {
    #[serde(rename = "tokenIds")]
    token_ids: Vec<String>,
    #[serde(rename = "templateKind")]
    template_kind: String,
    #[serde(rename = "saveType")]
    save_type: String,
    dc: i32,
    dice: String,
    #[serde(rename = "dmgType")]
    dmg_type: String,
    half: bool,
    upcast: bool,
}

async fn post_aoe_resolve(State(app): State<SharedApp>, Json(req): Json<AoeResolveReq>) -> Json<ApiResponse<()>> {
    let (st, full_dmg) = snapshot_and_mutate(&app, |st, _| {
        let (_, full_dmg) = roll_dice_with(&req.dice, if req.upcast { 2 } else { 1 }, &mut default_rng_fn);
        let mut summary = Vec::new();
        for tid in &req.token_ids {
            if let Some(t) = st.tokens.iter_mut().find(|x| &x.id == tid) {
                let save_mod = match req.save_type.as_str() {
                    "evasion" => t.saves.evasion,
                    "body" => t.saves.body,
                    _ => t.saves.mind,
                };
                let c_fx = get_condition_effects(&t.conditions);
                let mode = if req.save_type == "evasion" && c_fx.dis_evasion {
                    "dis"
                } else {
                    "normal"
                };
                let (nat, _) = roll_d20_with(mode, &mut default_rng_fn);
                let tot = nat + save_mod;
                let saved = nat != 1 && (nat == 20 || tot >= req.dc);
                let amt = if saved {
                    if req.half { full_dmg / 2 } else { 0 }
                } else {
                    full_dmg
                };
                if amt > 0 {
                    let dr = resolve_damage(t, amt, &req.dmg_type, false, 0, false, false);
                    apply_damage_result_to_token(t, &dr);
                }
                summary.push(format!("{}: {} vs DC {} ({} → {})", t.name, tot, req.dc, if saved { "Save" } else { "Fail" }, amt));
            }
        }
        push_log(
            st,
            &format!("Area {} ({}{} {} = {})", req.template_kind, req.dice, if req.upcast { " ×2" } else { "" }, req.dmg_type, full_dmg),
            &summary.join(" · "),
            "dmg",
        );
        full_dmg
    });
    ok_state(
        st,
        Some(format!("Area template resolved ({} {} base)", full_dmg, req.dmg_type)),
        Some("dmg".into()),
    )
}

#[derive(Deserialize)]
struct DamageHealReq {
    #[serde(rename = "tokenId")]
    token_id: String,
    amount: i32,
    #[serde(default, rename = "dmgType")]
    dmg_type: String,
}

async fn post_damage(State(app): State<SharedApp>, Json(req): Json<DamageHealReq>) -> Json<ApiResponse<()>> {
    let (st, msg) = snapshot_and_mutate(&app, |st, _| {
        let Some(t) = st.tokens.iter_mut().find(|x| x.id == req.token_id) else {
            return String::new();
        };
        let dt = if req.dmg_type.is_empty() { "Slashing" } else { &req.dmg_type };
        let res = resolve_damage(t, req.amount, dt, false, 0, false, false);
        let notes = apply_damage_result_to_token(t, &res);
        let nm = t.name.clone();
        let detail = res.steps.join(" · ");
        push_log(st, &format!("{} takes {} {}", nm, req.amount, dt), &detail, "dmg");
        for n in notes {
            push_log(st, &n, "", "crit");
        }
        format!("{}: {}", nm, detail)
    });
    ok_state(st, Some(msg), Some("dmg".into()))
}

async fn post_heal(State(app): State<SharedApp>, Json(req): Json<DamageHealReq>) -> Json<ApiResponse<()>> {
    let (st, msg) = snapshot_and_mutate(&app, |st, _| {
        let Some(t) = st.tokens.iter_mut().find(|x| x.id == req.token_id) else {
            return String::new();
        };
        t.hp = (t.hp + req.amount.max(0)).min(t.max_hp);
        if t.hp > 0 && t.conditions.iter().any(|c| c.name == "Dying") {
            t.conditions = remove_condition(&t.conditions, "Dying");
            t.conditions = remove_condition(&t.conditions, "Unconscious");
            t.dying = Default::default();
        }
        let nm = t.name.clone();
        let hp = t.hp;
        let max_hp = t.max_hp;
        push_log(st, &format!("{} healed +{}", nm, req.amount), &format!("HP {}/{}", hp, max_hp), "heal");
        format!("{} healed +{} HP", nm, req.amount)
    });
    ok_state(st, Some(msg), Some("heal".into()))
}

#[derive(Deserialize)]
struct VitalReq {
    #[serde(rename = "tokenId")]
    token_id: String,
    key: String,
    delta: i32,
}

async fn post_vital(State(app): State<SharedApp>, Json(req): Json<VitalReq>) -> Json<ApiResponse<()>> {
    let (st, _) = snapshot_and_mutate(&app, |st, _| {
        if let Some(t) = st.tokens.iter_mut().find(|x| x.id == req.token_id) {
            match req.key.as_str() {
                "hp" => {
                    t.hp = (t.hp + req.delta).min(t.max_hp);
                    if t.hp > 0 && t.conditions.iter().any(|c| c.name == "Dying") {
                        t.conditions = remove_condition(&t.conditions, "Dying");
                        t.conditions = remove_condition(&t.conditions, "Unconscious");
                        t.dying = Default::default();
                    }
                }
                "pa" => t.pa = (t.pa + req.delta).clamp(0, t.max_pa),
                "ma" => t.ma = (t.ma + req.delta).clamp(0, t.max_ma),
                "av" => t.av = (t.av + req.delta).clamp(0, t.max_av),
                "mana" => t.mana = (t.mana + req.delta).clamp(0, t.max_mana),
                "sta" => t.stamina = (t.stamina + req.delta).clamp(0, t.max_stamina),
                _ => {}
            }
        }
    });
    ok_state(st, None, None)
}

#[derive(Deserialize)]
struct CondReq {
    #[serde(rename = "tokenId")]
    token_id: String,
    condition: String,
}

async fn post_cond_add(State(app): State<SharedApp>, Json(req): Json<CondReq>) -> Json<ApiResponse<()>> {
    let (st, _) = snapshot_and_mutate(&app, |st, _| {
        if let Some(t) = st.tokens.iter_mut().find(|x| x.id == req.token_id) {
            let res = apply_condition(&t.conditions, &req.condition, "");
            t.conditions = res.conditions;
            let nm = t.name.clone();
            push_log(st, &format!("{}: {}", nm, req.condition), &res.log.join(" · "), "info");
        }
    });
    ok_state(st, None, None)
}

async fn post_cond_remove(State(app): State<SharedApp>, Json(req): Json<CondReq>) -> Json<ApiResponse<()>> {
    let (st, _) = snapshot_and_mutate(&app, |st, _| {
        if let Some(t) = st.tokens.iter_mut().find(|x| x.id == req.token_id) {
            t.conditions = remove_condition(&t.conditions, &req.condition);
            let nm = t.name.clone();
            push_log(st, &format!("{} lost {}", nm, req.condition), "", "info");
        }
    });
    ok_state(st, None, None)
}

#[derive(Deserialize)]
struct SpendActionReq {
    #[serde(rename = "tokenId")]
    token_id: String,
    action: String,
    #[serde(default)]
    index: Option<usize>,
    #[serde(default, rename = "asReaction")]
    as_reaction: bool,
    #[serde(default, rename = "gmOverride")]
    gm_override: bool,
}

async fn post_action_spend(State(app): State<SharedApp>, Json(req): Json<SpendActionReq>) -> Json<ApiResponse<()>> {
    let g = app.lock().unwrap();
    let Some(tok) = g.state.tokens.iter().find(|x| x.id == req.token_id).cloned() else {
        return ok_state(g.state.clone(), None, None);
    };
    let active_id = g.state.initiative.get(g.state.turn_index).map(|s| s.token_id.clone());
    let c_fx = get_condition_effects(&tok.conditions);

    let needs_turn_check = matches!(
        req.action.as_str(),
        "spend-move" | "help" | "stand-up" | "cast-spell" | "use-maneuver"
    );
    let mut consume_reaction = false;
    if needs_turn_check {
        match check_off_turn_permission(
            g.state.combat_active,
            active_id.as_deref(),
            &tok,
            c_fx.no_reaction,
            TurnActionKind::Action,
            req.as_reaction,
            req.gm_override,
        ) {
            TurnCheck::Allowed { consume_reaction: cr } => consume_reaction = cr,
            TurnCheck::Blocked(reason) => return ok_state(g.state.clone(), Some(reason), Some("dmg".into())),
        }
    }

    let off_turn_permitted = g.state.combat_active && (consume_reaction || tok.permissions.allow_actions);
    // Pre-checks
    match req.action.as_str() {
        "spend-move" => {
            if !off_turn_permitted && g.state.combat_active && tok.ap < 1 {
                return ok_state(g.state.clone(), Some("No AP left.".into()), Some("dmg".into()));
            }
            if !c_fx.can_move { return ok_state(g.state.clone(), Some("Pinned/Crippled: cannot spend AP on movement.".into()), Some("dmg".into())); }
        }
        "help" if !off_turn_permitted && g.state.combat_active && tok.ap < 2 => {
            return ok_state(g.state.clone(), Some("Help costs 2 AP.".into()), Some("dmg".into()));
        }
        "stand-up" if !off_turn_permitted && g.state.combat_active && tok.ap < 1 => {
            return ok_state(g.state.clone(), Some("Stand Up costs 1 AP.".into()), Some("dmg".into()));
        }
        "cast-spell" => {
            if c_fx.block_source { return ok_state(g.state.clone(), Some("Severed: cannot spend Mana!".into()), Some("dmg".into())); }
            if c_fx.block_speech { return ok_state(g.state.clone(), Some("Silenced: cannot speak Words of Power!".into()), Some("dmg".into())); }
        }
        "use-maneuver" => {
            if c_fx.block_source { return ok_state(g.state.clone(), Some("Severed: cannot spend Stamina!".into()), Some("dmg".into())); }
        }
        _ => {}
    }
    drop(g);

    let (st, (toast_msg, toast_kind)) = snapshot_and_mutate(&app, |st, _| {
        let Some(t) = st.tokens.iter_mut().find(|x| x.id == req.token_id) else {
            return (None, None);
        };
        if consume_reaction {
            spend_one_reaction(t);
        }
        let nm = t.name.clone();
        let react_tag = if consume_reaction { " (Reaction)" } else { "" };
        match req.action.as_str() {
            "spend-move" => {
                let gain = ((t.speed as f64) * c_fx.speed_mult).floor().max(1.0) as i32;
                if !consume_reaction && !t.permissions.allow_actions && st.combat_active { t.ap -= 1; }
                t.move_pool += gain;
                let mp = t.move_pool;
                push_log(st, &format!("{} adds {} m to Move Pool{}", nm, gain, react_tag), &format!("Pool {} m", mp), "info");
                (None, None)
            }
            "help" => {
                if !consume_reaction && !t.permissions.allow_actions && st.combat_active { t.ap -= 2; }
                push_log(st, &format!("{} takes Help{}", nm, react_tag), "Ally gains +5 on next attack/save (or +2 skill check).", "info");
                (None, None)
            }
            "stand-up" => {
                if !consume_reaction && !t.permissions.allow_actions && st.combat_active { t.ap -= 1; }
                t.conditions = remove_condition(&t.conditions, "Knocked Down");
                push_log(st, &format!("{} stands up{}", nm, react_tag), "Knocked Down removed.", "info");
                (None, None)
            }
            "toggle-react" => {
                t.reaction_available = !t.reaction_available;
                (None, None)
            }
            "cast-spell" => {
                let Some(sp) = req.index.and_then(|i| t.spells.get(i)).cloned() else { return (None, None); };
                let cost = match sp.tier.as_str() { "Adept" => 10, "Major" => 20, "Grand" => 40, _ => 5 };
                if t.mana < cost { return (Some(format!("Not enough Mana ({}/{}).", t.mana, cost)), Some("dmg".into())); }
                t.mana -= cost;
                if !consume_reaction && !t.permissions.allow_actions && st.combat_active { t.ap = (t.ap - 3).max(0); }
                push_log(st, &format!("{} casts {}{}", nm, sp.name, react_tag), &format!("Spent {} Mana · {}", cost, sp.notes), "info");
                (Some(format!("Cast {} (−{} Mana).", sp.name, cost)), None)
            }
            "use-maneuver" => {
                let Some(mn) = req.index.and_then(|i| t.maneuvers.get(i)).cloned() else { return (None, None); };
                let cost = match mn.tier.as_str() { "Advanced" => 10, "Expert" => 15, "Master" => 20, _ => 5 };
                if t.stamina < cost { return (Some(format!("Not enough Stamina ({}/{}).", t.stamina, cost)), Some("dmg".into())); }
                t.stamina -= cost;
                if !consume_reaction && !t.permissions.allow_actions && st.combat_active { t.ap = (t.ap - 3).max(0); }
                push_log(st, &format!("{} uses {}{}", nm, mn.name, react_tag), &format!("Spent {} Stamina · {}", cost, mn.notes), "info");
                (Some(format!("Used {} (−{} Stamina).", mn.name, cost)), None)
            }
            "death-save" => {
                let roll = default_rng_fn(100);
                let target = t.stats.fort.modifier + t.level;
                let ok = roll <= target;
                t.dying.rounds += 1;
                if !ok { t.dying.fails = (t.dying.fails + 1).min(3); }
                let dn = check_token_death(t);
                push_log(st, &format!("{} Death Save: {} vs ≤ {}", nm, roll, target), if ok { "Success" } else { "Failure" }, if ok { "heal" } else { "dmg" });
                if let Some(d) = dn { push_log(st, &d, "", "dmg"); }
                (None, None)
            }
            "stabilize" => {
                t.hp = 0;
                t.conditions = remove_condition(&t.conditions, "Dying");
                t.dying = Default::default();
                push_log(st, &format!("{} stabilized", nm), "Dying removed (Unconscious at 0 HP).", "heal");
                (None, None)
            }
            "solo-shake" => {
                if !t.conditions.is_empty() {
                    let removed = t.conditions.remove(0);
                    push_log(st, &format!("{}: Shake It Off", nm), &format!("Ended {}.", removed.name), "info");
                }
                (None, None)
            }
            "solo-unbreakable" => {
                t.unbreakable_used_this_round = true;
                push_log(st, &format!("{}: Unbreakable Will", nm), "Ended or resisted control effect (1/round).", "crit");
                (None, None)
            }
            "solo-phase" => {
                t.second_phase_triggered = true;
                t.conditions = apply_condition(&t.conditions, "Hastened", "").conditions;
                push_log(st, &format!("{}: SECOND PHASE!", nm), "Gained Hastened (+1 AP, double speed, +2 AC).", "crit");
                (Some(format!("{} enters Second Phase!", nm)), Some("crit".into()))
            }
            _ => (None, None),
        }
    });
    ok_state(st, toast_msg, toast_kind)
}

#[derive(Deserialize)]
struct DropMonsterReq {
    #[serde(rename = "monsterId")]
    monster_id: String,
}

async fn post_monster_drop(State(app): State<SharedApp>, Json(req): Json<DropMonsterReq>) -> Json<ApiResponse<()>> {
    let (st, dropped) = snapshot_and_mutate(&app, |st, monsters| {
        let Some(m) = monsters.iter().find(|x| x.id == req.monster_id) else {
            return None;
        };
        let cx = st.map.cols / 2;
        let cy = st.map.rows / 2;
        let count = st.tokens.iter().filter(|t| t.base_name == m.name).count();
        let suffix = if count > 0 { format!("#{}", count + 1) } else { String::new() };
        let mut tok = token_from_monster(m, cx, cy, &suffix);
        let roll = if st.combat_active { default_rng_fn(20) + tok.init_mod } else { 0 };
        tok.initiative = roll;
        let tid = tok.id.clone();
        let nm = tok.name.clone();
        let tr = tok.tr;
        let tier = tok.tier.clone();
        let hp = tok.hp;
        let ac = tok.ac;
        let max_turns = tok.max_turns;
        st.tokens.push(tok);
        if st.combat_active {
            insert_token_in_initiative(st, &tid, roll, max_turns);
        }
        st.selected_id = Some(tid);
        let init_msg = if st.combat_active { format!(" · Joined Initiative ({})", roll) } else { String::new() };
        push_log(st, &format!("Spawned {}", nm), &format!("TR {} {} · HP {} · AC {}{}", tr, tier, hp, ac, init_msg), "info");
        Some(nm)
    });
    ok_state(st, dropped.map(|n| format!("Dropped {} onto the map.", n)), None)
}

#[derive(Deserialize)]
struct RemoveTokenReq {
    #[serde(rename = "tokenId")]
    token_id: String,
}

async fn post_token_remove(State(app): State<SharedApp>, Json(req): Json<RemoveTokenReq>) -> Json<ApiResponse<()>> {
    let (st, _) = snapshot_and_mutate(&app, |st, _| {
        let nm = st.tokens.iter().find(|t| t.id == req.token_id).map(|t| t.name.clone()).unwrap_or_default();
        st.tokens.retain(|t| t.id != req.token_id);
        st.initiative.retain(|s| s.token_id != req.token_id);
        if !st.initiative.is_empty() {
            st.turn_index = st.turn_index.min(st.initiative.len() - 1);
        } else {
            st.turn_index = 0;
        }
        st.selected_id = st.tokens.first().map(|t| t.id.clone());
        if !nm.is_empty() {
            push_log(st, &format!("Removed {}", nm), "", "info");
        }
    });
    ok_state(st, None, None)
}

#[derive(Deserialize)]
struct RestReq {
    kind: String,
}

async fn post_rest(State(app): State<SharedApp>, Json(req): Json<RestReq>) -> Json<ApiResponse<()>> {
    let full = req.kind == "full";
    let (st, _) = snapshot_and_mutate(&app, |st, _| {
        for t in st.tokens.iter_mut().filter(|t| t.faction == "party") {
            if full {
                t.hp = t.max_hp;
                t.pa = t.max_pa;
                t.ma = t.max_ma;
                t.ta = t.max_ta;
                t.mana = t.max_mana;
                t.stamina = t.max_stamina;
                t.conditions = remove_condition(&remove_condition(&remove_condition(&t.conditions, "Exhausted"), "Tired"), "Dying");
                t.dying = Default::default();
            } else {
                t.mana = (t.mana + t.level).min(t.max_mana);
                t.stamina = (t.stamina + t.level).min(t.max_stamina);
                t.pa = (t.pa + t.stats.fort.score).min(t.max_pa);
                t.ma = (t.ma + t.stats.int.score).min(t.max_ma);
                t.conditions = remove_condition(&t.conditions, "Tired");
            }
        }
        if full {
            push_log(st, "Party took a Full Rest (24 hours)", "All Health, Armor, Mana, and Stamina restored to maximum.", "heal");
        } else {
            push_log(st, "Party took a Partial Rest (8 hours)", "Restored Mana/Stamina (+level), PA (+Fort), MA (+Int), cleared Tired.", "heal");
        }
    });
    ok_state(
        st,
        Some(if full { "Full Rest applied to party.".into() } else { "Partial Rest applied to party.".into() }),
        Some("heal".into()),
    )
}

#[derive(Deserialize)]
struct DiceReq {
    sides: i32,
    #[serde(default = "default_normal")]
    mode: String,
    #[serde(default)]
    label: Option<String>,
    #[serde(default)]
    mod_val: i32,
    #[serde(default, rename = "tokenId")]
    token_id: Option<String>,
    #[serde(default, rename = "asReaction")]
    as_reaction: bool,
    #[serde(default, rename = "gmOverride")]
    gm_override: bool,
}

#[derive(Serialize)]
struct DiceExtra {
    sides: i32,
    nat: i32,
    total: i32,
    label: String,
}

async fn post_dice(State(app): State<SharedApp>, Json(req): Json<DiceReq>) -> Json<ApiResponse<DiceExtra>> {
    let g = app.lock().unwrap();
    let mut consume_reaction = false;
    if g.state.combat_active && !req.gm_override {
        let target_tid = req.token_id.as_deref().or(g.state.selected_id.as_deref());
        let Some(tok) = target_tid.and_then(|id| g.state.tokens.iter().find(|t| t.id == id)) else {
            return Json(ApiResponse {
                state: g.state.clone(),
                toast: Some("Select a token on its turn (or use Reaction) to roll during combat.".into()),
                toast_kind: Some("dmg".into()),
                extra: None,
            });
        };
        let active_id = g.state.initiative.get(g.state.turn_index).map(|s| s.token_id.as_str());
        let c_fx = get_condition_effects(&tok.conditions);
        match check_off_turn_permission(
            true,
            active_id,
            tok,
            c_fx.no_reaction,
            TurnActionKind::Roll,
            req.as_reaction,
            false,
        ) {
            TurnCheck::Allowed { consume_reaction: cr } => consume_reaction = cr,
            TurnCheck::Blocked(reason) => {
                return Json(ApiResponse {
                    state: g.state.clone(),
                    toast: Some(reason),
                    toast_kind: Some("dmg".into()),
                    extra: None,
                });
            }
        }
    }
    let resolved_tid = req.token_id.clone().or_else(|| g.state.selected_id.clone());
    drop(g);

    let (st, (msg, extra)) = snapshot_and_mutate(&app, |st, _| {
        if consume_reaction {
            if let Some(tid) = &resolved_tid {
                if let Some(t) = st.tokens.iter_mut().find(|x| &x.id == tid) {
                    spend_one_reaction(t);
                }
            }
        }
        let (nat, txt) = if req.sides == 20 {
            roll_d20_with(&req.mode, &mut default_rng_fn)
        } else {
            let r = default_rng_fn(req.sides);
            (r, format!("d{}", req.sides))
        };
        let tot = nat + req.mod_val;
        let react_tag = if consume_reaction { " (Reaction)" } else { "" };
        let title = if let Some(lbl) = &req.label {
            format!("{}{}: {}", lbl, react_tag, tot)
        } else {
            format!("Rolled d{}{}: {}", req.sides, react_tag, tot)
        };
        let detail = if req.mod_val != 0 {
            format!("{} {:+}", txt, req.mod_val)
        } else {
            txt
        };
        push_log(st, &title, &detail, if req.sides == 20 && nat == 20 { "crit" } else { "info" });
        (
            format!("{} ({})", title, detail),
            DiceExtra {
                sides: req.sides,
                nat,
                total: tot,
                label: title,
            },
        )
    });
    Json(ApiResponse {
        state: st,
        toast: Some(msg),
        toast_kind: None,
        extra: Some(extra),
    })
}

#[derive(Deserialize)]
struct ChatReq {
    sender: String,
    #[serde(default = "default_player_role")]
    role: String,
    message: String,
}
fn default_player_role() -> String {
    "player".into()
}

async fn post_chat(State(app): State<SharedApp>, Json(req): Json<ChatReq>) -> Json<ApiResponse<()>> {
    let msg: String = req.message.trim().chars().take(500).collect();
    let mut g = app.lock().unwrap();
    if !msg.is_empty() {
        let is_host = req.role.eq_ignore_ascii_case("host");
        let fallback = if is_host { "Host (GM)" } else { "Player" };
        let raw_sender: String = req.sender.trim().chars().take(48).collect();
        let sender = if raw_sender.is_empty() {
            fallback.to_string()
        } else {
            raw_sender
        };
        let kind = if is_host { "chat-host" } else { "chat-player" };
        push_log(&mut g.state, &sender, &msg, kind);
    }
    let can_u = !g.undo_stack.is_empty();
    let can_r = !g.redo_stack.is_empty();
    refresh_derived(&mut g.state, can_u, can_r);
    ok_state(g.state.clone(), None, None)
}

#[derive(Deserialize)]
struct WallToggleReq {
    x1: f64,
    y1: f64,
    x2: f64,
    y2: f64,
}

async fn post_map_wall(State(app): State<SharedApp>, Json(req): Json<WallToggleReq>) -> Json<GameState> {
    let (st, _) = snapshot_and_mutate(&app, |st, _| {
        if let Some(i) = st.map.walls.iter().position(|w| {
            (w.x1 == req.x1 && w.y1 == req.y1 && w.x2 == req.x2 && w.y2 == req.y2)
                || (w.x1 == req.x2 && w.y1 == req.y2 && w.x2 == req.x1 && w.y2 == req.y1)
        }) {
            st.map.walls.remove(i);
        } else {
            st.map.walls.push(Wall { x1: req.x1, y1: req.y1, x2: req.x2, y2: req.y2 });
        }
    });
    Json(st)
}

#[derive(Deserialize)]
struct TerrainToggleReq {
    cx: i32,
    cy: i32,
}

async fn post_map_terrain(State(app): State<SharedApp>, Json(req): Json<TerrainToggleReq>) -> Json<GameState> {
    let (st, _) = snapshot_and_mutate(&app, |st, _| {
        let key = format!("{},{}", req.cx, req.cy);
        if let Some(i) = st.map.difficult.iter().position(|k| k == &key) {
            st.map.difficult.remove(i);
        } else {
            st.map.difficult.push(key);
        }
    });
    Json(st)
}

#[derive(Deserialize)]
struct PortalToggleReq {
    index: usize,
}

async fn post_map_portal(State(app): State<SharedApp>, Json(req): Json<PortalToggleReq>) -> Json<ApiResponse<()>> {
    let (st, closed) = snapshot_and_mutate(&app, |st, _| {
        if let Some(p) = st.map.portals.get_mut(req.index) {
            p.closed = !p.closed;
            Some(p.closed)
        } else {
            None
        }
    });
    ok_state(st, closed.map(|c| if c { "Door closed.".into() } else { "Door opened.".into() }), None)
}

#[derive(Deserialize)]
struct MapImageReq {
    #[serde(rename = "imageDataUrl")]
    image_data_url: Option<String>,
    cols: i32,
    rows: i32,
    #[serde(rename = "cellPx")]
    cell_px: i32,
    #[serde(rename = "offsetX")]
    offset_x: i32,
    #[serde(rename = "offsetY")]
    offset_y: i32,
}

async fn post_map_image(State(app): State<SharedApp>, Json(req): Json<MapImageReq>) -> Json<ApiResponse<()>> {
    let (st, _) = snapshot_and_mutate(&app, |st, _| {
        st.map.image_data_url = req.image_data_url;
        st.map.cols = req.cols.clamp(4, 120);
        st.map.rows = req.rows.clamp(4, 120);
        st.map.cell_px = req.cell_px.max(12);
        st.map.offset_x = req.offset_x;
        st.map.offset_y = req.offset_y;
    });
    ok_state(st, Some("Map updated.".into()), None)
}

#[derive(Deserialize)]
struct Dd2vttReq {
    name: String,
    data: serde_json::Value,
}

async fn post_map_dd2vtt(State(app): State<SharedApp>, Json(req): Json<Dd2vttReq>) -> Json<ApiResponse<()>> {
    let (st, msg) = snapshot_and_mutate(&app, |st, _| {
        let uv = &req.data;
        let res = &uv["resolution"];
        let ppg = res["pixels_per_grid"].as_f64().unwrap_or(70.0) as i32;
        let cols = res["map_size"]["x"].as_i64().unwrap_or(20) as i32;
        let rows = res["map_size"]["y"].as_i64().unwrap_or(15) as i32;
        let ox = res["map_origin"]["x"].as_f64().unwrap_or(0.0);
        let oy = res["map_origin"]["y"].as_f64().unwrap_or(0.0);

        let mut walls = Vec::new();
        if let Some(los) = uv["line_of_sight"].as_array() {
            for poly in los {
                if let Some(pts) = poly.as_array() {
                    for w in pts.windows(2) {
                        walls.push(Wall {
                            x1: w[0]["x"].as_f64().unwrap_or(0.0) - ox,
                            y1: w[0]["y"].as_f64().unwrap_or(0.0) - oy,
                            x2: w[1]["x"].as_f64().unwrap_or(0.0) - ox,
                            y2: w[1]["y"].as_f64().unwrap_or(0.0) - oy,
                        });
                    }
                }
            }
        }
        let mut portals = Vec::new();
        if let Some(ps) = uv["portals"].as_array() {
            for p in ps {
                if let Some(b) = p["bounds"].as_array() {
                    if b.len() >= 2 {
                        portals.push(Portal {
                            x1: b[0]["x"].as_f64().unwrap_or(0.0) - ox,
                            y1: b[0]["y"].as_f64().unwrap_or(0.0) - oy,
                            x2: b[1]["x"].as_f64().unwrap_or(0.0) - ox,
                            y2: b[1]["y"].as_f64().unwrap_or(0.0) - oy,
                            closed: p["closed"].as_bool().unwrap_or(true),
                        });
                    }
                }
            }
        }
        let mut lights = Vec::new();
        if let Some(ls) = uv["lights"].as_array() {
            for l in ls {
                let rng = l["range"].as_f64().unwrap_or(5.0);
                lights.push(Light {
                    x: l["position"]["x"].as_f64().unwrap_or(0.0) - ox - 0.5,
                    y: l["position"]["y"].as_f64().unwrap_or(0.0) - oy - 0.5,
                    bright: rng,
                    dim: rng * 1.5,
                    color: None,
                });
            }
        }
        let img_url = uv["image"].as_str().map(|b64| format!("data:image/png;base64,{}", b64));
        let w_len = walls.len();
        let p_len = portals.len();
        let l_len = lights.len();
        st.map = MapState {
            title: req.name.clone(),
            cols,
            rows,
            image_data_url: img_url,
            offset_x: 0,
            offset_y: 0,
            cell_px: ppg,
            walls,
            portals,
            difficult: vec![],
            lights,
            ambient: "bright".into(),
            darkness: vec![],
        };
        push_log(
            st,
            &format!("Imported Universal VTT: {}", req.name),
            &format!("{}×{} m · {} walls · {} doors · {} lights", cols, rows, w_len, p_len, l_len),
            "info",
        );
        format!("Imported {}!", req.name)
    });
    ok_state(st, Some(msg), None)
}

#[derive(Deserialize)]
struct ToggleHiddenReq {
    #[serde(rename = "tokenId")]
    token_id: String,
    hidden: bool,
}

async fn post_token_hidden(State(app): State<SharedApp>, Json(req): Json<ToggleHiddenReq>) -> Json<ApiResponse<()>> {
    let (st, nm) = snapshot_and_mutate(&app, |st, _| {
        if let Some(t) = st.tokens.iter_mut().find(|t| t.id == req.token_id) {
            t.hidden = req.hidden;
            let name = t.name.clone();
            push_log(st, &format!("{} is now {}", name, if req.hidden { "Hidden (DM-only)" } else { "Visible" }), "", "info");
            return Some((name, req.hidden));
        }
        None
    });
    ok_state(st, nm.map(|(n, h)| format!("{} {}", n, if h { "hidden from players." } else { "revealed." })), None)
}

#[derive(Deserialize)]
struct AmbientReq {
    ambient: String,
}

async fn post_map_ambient(State(app): State<SharedApp>, Json(req): Json<AmbientReq>) -> Json<ApiResponse<()>> {
    let (st, amb) = snapshot_and_mutate(&app, |st, _| {
        st.map.ambient = if req.ambient == "darkness" { "darkness".into() } else { "bright".into() };
        let a = st.map.ambient.clone();
        push_log(st, &format!("Ambient lighting: {}", a), "", "info");
        a
    });
    ok_state(st, Some(format!("Ambient lighting set to {}.", amb)), None)
}

#[derive(Deserialize)]
struct ToggleLightReq {
    x: f64,
    y: f64,
}

async fn post_map_light(State(app): State<SharedApp>, Json(req): Json<ToggleLightReq>) -> Json<ApiResponse<()>> {
    let (st, added) = snapshot_and_mutate(&app, |st, _| {
        if let Some(i) = st.map.lights.iter().position(|l| (l.x - req.x).abs() < 0.7 && (l.y - req.y).abs() < 0.7) {
            st.map.lights.remove(i);
            false
        } else {
            st.map.lights.push(Light { x: req.x, y: req.y, bright: 5.0, dim: 9.0, color: Some("#ffae42".into()) });
            true
        }
    });
    ok_state(st, Some(if added { "Torch light placed (5m bright / 9m dim).".into() } else { "Light removed.".into() }), None)
}

async fn post_map_darkness(State(app): State<SharedApp>, Json(req): Json<TerrainToggleReq>) -> Json<GameState> {
    let (st, _) = snapshot_and_mutate(&app, |st, _| {
        let key = format!("{},{}", req.cx, req.cy);
        if let Some(i) = st.map.darkness.iter().position(|k| k == &key) {
            st.map.darkness.remove(i);
        } else {
            st.map.darkness.push(key);
        }
    });
    Json(st)
}

async fn post_import_state(State(app): State<SharedApp>, Json(new_state): Json<GameState>) -> Json<ApiResponse<()>> {
    let mut g = app.lock().unwrap();
    let prev = g.state.clone();
    g.undo_stack.push(prev);
    g.redo_stack.clear();
    g.state = new_state;
    let can_u = !g.undo_stack.is_empty();
    let can_r = !g.redo_stack.is_empty();
    refresh_derived(&mut g.state, can_u, can_r);
    ok_state(g.state.clone(), Some("Encounter state loaded!".into()), None)
}

#[derive(Deserialize)]
struct ImportTokenReq {
    token: models::Token,
}

async fn post_import_token(State(app): State<SharedApp>, Json(req): Json<ImportTokenReq>) -> Json<ApiResponse<()>> {
    let (st, nm) = snapshot_and_mutate(&app, |st, _| {
        let mut tok = req.token;
        tok.id = uid("pc");
        let roll = if st.combat_active { default_rng_fn(20) + tok.init_mod } else { 0 };
        tok.initiative = roll;
        let tid = tok.id.clone();
        let nm = tok.name.clone();
        let lv = tok.level;
        let hp = tok.hp;
        let ac = tok.ac;
        let max_turns = tok.max_turns;
        st.tokens.push(tok);
        if st.combat_active {
            insert_token_in_initiative(st, &tid, roll, max_turns);
        }
        st.selected_id = Some(tid);
        let init_note = if st.combat_active { format!(" · Init {}", roll) } else { String::new() };
        push_log(st, &format!("Imported PC: {}", nm), &format!("Level {} · HP {} · AC {}{}", lv, hp, ac, init_note), "info");
        nm
    });
    ok_state(st, Some(format!("Imported {}!", nm)), None)
}

#[tokio::main]
async fn main() {
    let monsters = load_monsters();
    println!("Loaded {} monsters from data/monsters.json", monsters.len());
    let initial = build_scenario("chapel", &monsters);

    let shared = Arc::new(Mutex::new(AppInner {
        state: initial,
        undo_stack: Vec::new(),
        redo_stack: Vec::new(),
        monsters,
    }));

    let api = Router::new()
        .route("/api/state", get(get_state))
        .route("/api/monsters", get(get_monsters))
        .route("/api/conditions", get(get_conditions))
        .route("/api/scenario", post(post_scenario))
        .route("/api/undo", post(post_undo))
        .route("/api/redo", post(post_redo))
        .route("/api/select", post(post_select))
        .route("/api/combat/toggle", post(post_combat_toggle))
        .route("/api/turn/next", post(post_next_turn))
        .route("/api/initiative/roll", post(post_roll_init))
        .route("/api/move", post(post_move))
        .route("/api/attack/preview", post(post_attack_preview))
        .route("/api/attack/resolve", post(post_attack_resolve))
        .route("/api/attack/apply", post(post_attack_apply))
        .route("/api/aoe/resolve", post(post_aoe_resolve))
        .route("/api/damage", post(post_damage))
        .route("/api/heal", post(post_heal))
        .route("/api/vital", post(post_vital))
        .route("/api/condition/add", post(post_cond_add))
        .route("/api/condition/remove", post(post_cond_remove))
        .route("/api/action/spend", post(post_action_spend))
        .route("/api/monster/drop", post(post_monster_drop))
        .route("/api/token/remove", post(post_token_remove))
        .route("/api/token/hidden", post(post_token_hidden))
        .route("/api/token/permissions", post(post_token_permissions))
        .route("/api/rest", post(post_rest))
        .route("/api/dice", post(post_dice))
        .route("/api/chat", post(post_chat))
        .route("/api/map/wall", post(post_map_wall))
        .route("/api/map/terrain", post(post_map_terrain))
        .route("/api/map/portal", post(post_map_portal))
        .route("/api/map/image", post(post_map_image))
        .route("/api/map/dd2vtt", post(post_map_dd2vtt))
        .route("/api/map/ambient", post(post_map_ambient))
        .route("/api/map/light", post(post_map_light))
        .route("/api/map/darkness", post(post_map_darkness))
        .route("/api/import/state", post(post_import_state))
        .route("/api/import/token", post(post_import_token))
        .layer(DefaultBodyLimit::max(50 * 1024 * 1024))
        .with_state(shared)
        .fallback_service(ServeDir::new("."));

    let addr = "127.0.0.1:4173";
    println!("Sparks of Dynasty Rust VTT listening at http://{}/", addr);
    let listener = tokio::net::TcpListener::bind(addr).await.expect("bind 4173");
    axum::serve(listener, api).await.expect("server error");
}
