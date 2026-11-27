use serde::{Deserialize, Serialize};
use std::collections::HashMap;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StatPair {
    pub score: i32,
    #[serde(rename = "mod")]
    pub modifier: i32,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StatsBlock {
    pub str: StatPair,
    pub fin: StatPair,
    pub fort: StatPair,
    pub int: StatPair,
    pub wits: StatPair,
    pub cha: StatPair,
    #[serde(default)]
    pub mem: Option<StatPair>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Saves {
    pub evasion: i32,
    pub body: i32,
    pub mind: i32,
}

#[derive(Debug, Clone, Serialize, Deserialize, Default)]
pub struct ConditionInstance {
    pub name: String,
    #[serde(default)]
    pub source: String,
    #[serde(default, rename = "expiresAtRound")]
    pub expires_at_round: Option<i32>,
    #[serde(default = "default_one")]
    pub stacks: i32,
    #[serde(default)]
    pub implied: bool,
}

fn default_one() -> i32 {
    1
}

#[derive(Debug, Clone, Serialize, Deserialize, Default)]
pub struct DyingState {
    pub fails: i32,
    pub rounds: i32,
    pub dead: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ExtraDiceSpec {
    pub dice: String,
    #[serde(rename = "type")]
    pub dmg_type: String,
    #[serde(default)]
    pub src: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AttackSpec {
    pub name: String,
    #[serde(default = "default_three")]
    pub ap: i32,
    #[serde(default, rename = "isSpell")]
    pub is_spell: bool,
    #[serde(rename = "atkMod")]
    pub atk_mod: i32,
    pub dice: String,
    #[serde(default)]
    pub flat: i32,
    #[serde(rename = "dmgType")]
    pub dmg_type: String,
    #[serde(default)]
    pub extra: Vec<ExtraDiceSpec>,
    #[serde(default = "default_one")]
    pub range: i32,
    #[serde(default)]
    pub ranged: bool,
    #[serde(default)]
    pub reach: i32,
    #[serde(default)]
    pub deadly: i32,
    #[serde(default)]
    pub enchanted: i32,
    #[serde(default)]
    pub vorpal: bool,
    #[serde(default, rename = "decisiveMult")]
    pub decisive_mult: i32,
    #[serde(default)]
    pub traits: Vec<String>,
    #[serde(default, rename = "magicBonus")]
    pub magic_bonus: i32,
    #[serde(default, rename = "magicTraits")]
    pub magic_traits: Vec<String>,
    #[serde(default)]
    pub note: String,
}

fn default_three() -> i32 {
    3
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ActionSpec {
    pub name: String,
    #[serde(default = "default_three")]
    pub ap: i32,
    #[serde(default, rename = "oncePerRound")]
    pub once_per_round: bool,
    pub dc: Option<i32>,
    pub save: Option<String>,
    pub text: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AbilitySpec {
    pub name: String,
    #[serde(default, rename = "isReaction")]
    pub is_reaction: bool,
    pub text: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct NamedAbility {
    pub name: String,
    #[serde(default)]
    pub school: String,
    pub tier: String,
    #[serde(default)]
    pub notes: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct MonsterTemplate {
    pub id: String,
    pub name: String,
    pub tier: String,
    pub tr: i32,
    pub budget: f64,
    pub size: String,
    #[serde(rename = "type")]
    pub creature_type: String,
    pub alignment: String,
    pub av: i32,
    pub ac: i32,
    pub hp: i32,
    #[serde(rename = "hpDice")]
    pub hp_dice: Option<String>,
    pub speeds: HashMap<String, i32>,
    pub senses: String,
    pub languages: String,
    pub stats: HashMap<String, i32>,
    pub saves: Saves,
    pub skills: HashMap<String, i32>,
    #[serde(rename = "maxTurns")]
    pub max_turns: i32,
    pub resistances: HashMap<String, i32>,
    pub vulnerabilities: Vec<String>,
    pub immunities: Vec<String>,
    #[serde(rename = "condImmunities")]
    pub cond_immunities: Vec<String>,
    pub attacks: Vec<AttackSpec>,
    pub actions: Vec<ActionSpec>,
    pub abilities: Vec<AbilitySpec>,
    pub spells: Option<serde_json::Value>,
    pub maneuvers: Option<serde_json::Value>,
    pub lore: String,
    pub sprite: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Token {
    pub id: String,
    pub kind: String,    // "pc" | "monster"
    pub faction: String, // "party" | "enemy"
    pub name: String,
    #[serde(default, rename = "baseName")]
    pub base_name: String,
    #[serde(default)]
    pub tier: String,
    #[serde(default)]
    pub tr: i32,
    pub size: String,
    #[serde(default, rename = "type")]
    pub creature_type: String,
    pub alignment: String,
    pub level: i32,
    pub x: i32,
    pub y: i32,
    pub hp: i32,
    #[serde(rename = "maxHp")]
    pub max_hp: i32,
    pub pa: i32,
    #[serde(rename = "maxPa")]
    pub max_pa: i32,
    pub ma: i32,
    #[serde(rename = "maxMa")]
    pub max_ma: i32,
    pub ta: i32,
    #[serde(rename = "maxTa")]
    pub max_ta: i32,
    pub av: i32,
    #[serde(rename = "maxAv")]
    pub max_av: i32,
    pub mana: i32,
    #[serde(rename = "maxMana")]
    pub max_mana: i32,
    pub stamina: i32,
    #[serde(rename = "maxStamina")]
    pub max_stamina: i32,
    pub ac: i32,
    pub speed: i32,
    #[serde(rename = "critChance")]
    pub crit_chance: i32,
    #[serde(rename = "initMod")]
    pub init_mod: i32,
    #[serde(default)]
    pub initiative: i32,
    pub vision: String,
    pub saves: Saves,
    pub stats: StatsBlock,
    #[serde(default)]
    pub resistances: HashMap<String, i32>,
    #[serde(default)]
    pub immunities: Vec<String>,
    #[serde(default)]
    pub vulnerabilities: Vec<String>,
    #[serde(default)]
    pub conditions: Vec<ConditionInstance>,
    #[serde(default)]
    pub dying: DyingState,
    pub ap: i32,
    #[serde(rename = "maxAp")]
    pub max_ap: i32,
    #[serde(default, rename = "apOwed")]
    pub ap_owed: i32,
    #[serde(default, rename = "movePool")]
    pub move_pool: i32,
    #[serde(default = "default_true", rename = "reactionAvailable")]
    pub reaction_available: bool,
    #[serde(default = "default_one", rename = "maxTurns")]
    pub max_turns: i32,
    #[serde(default, rename = "secondPhaseTriggered")]
    pub second_phase_triggered: bool,
    #[serde(default, rename = "unbreakableUsedThisRound")]
    pub unbreakable_used_this_round: bool,
    #[serde(default)]
    pub hidden: bool,
    #[serde(default)]
    pub permissions: TokenPermissions,
    #[serde(default)]
    pub race: String,
    pub color: String,
    pub sprite: Option<String>,
    #[serde(default, rename = "maxReach")]
    pub max_reach: i32,
    #[serde(default)]
    pub attacks: Vec<AttackSpec>,
    #[serde(default)]
    pub actions: Vec<ActionSpec>,
    #[serde(default)]
    pub abilities: Vec<AbilitySpec>,
    #[serde(default)]
    pub spells: Vec<NamedAbility>,
    #[serde(default)]
    pub maneuvers: Vec<NamedAbility>,
}

fn default_true() -> bool {
    true
}

#[derive(Debug, Clone, Default, Serialize, Deserialize)]
pub struct TokenPermissions {
    #[serde(default, rename = "allowMove")]
    pub allow_move: bool,
    #[serde(default, rename = "allowRoll")]
    pub allow_roll: bool,
    #[serde(default, rename = "allowActions")]
    pub allow_actions: bool,
    #[serde(default, rename = "extraReactions")]
    pub extra_reactions: i32,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Wall {
    pub x1: f64,
    pub y1: f64,
    pub x2: f64,
    pub y2: f64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Portal {
    pub x1: f64,
    pub y1: f64,
    pub x2: f64,
    pub y2: f64,
    pub closed: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Light {
    pub x: f64,
    pub y: f64,
    pub bright: f64,
    pub dim: f64,
    #[serde(default)]
    pub color: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct MapState {
    pub title: String,
    pub cols: i32,
    pub rows: i32,
    #[serde(rename = "imageDataUrl")]
    pub image_data_url: Option<String>,
    #[serde(rename = "offsetX")]
    pub offset_x: i32,
    #[serde(rename = "offsetY")]
    pub offset_y: i32,
    #[serde(rename = "cellPx")]
    pub cell_px: i32,
    #[serde(default)]
    pub walls: Vec<Wall>,
    #[serde(default)]
    pub portals: Vec<Portal>,
    #[serde(default)]
    pub difficult: Vec<String>,
    #[serde(default)]
    pub lights: Vec<Light>,
    #[serde(default = "default_ambient")]
    pub ambient: String,
    #[serde(default)]
    pub darkness: Vec<String>,
}

fn default_ambient() -> String {
    "bright".into()
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct InitiativeSlot {
    #[serde(rename = "tokenId")]
    pub token_id: String,
    pub roll: i32,
    pub slot: i32,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct LogEntry {
    pub id: String,
    pub kind: String,
    pub title: String,
    pub detail: String,
    #[serde(default)]
    pub round: i32,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct EncounterBudget {
    #[serde(rename = "partyBudget")]
    pub party_budget: i32,
    pub spent: f64,
    pub band: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct GameState {
    pub version: i32,
    pub scenario: String,
    pub map: MapState,
    pub tokens: Vec<Token>,
    #[serde(default, rename = "combatActive")]
    pub combat_active: bool,
    pub initiative: Vec<InitiativeSlot>,
    #[serde(rename = "turnIndex")]
    pub turn_index: usize,
    pub round: i32,
    #[serde(rename = "selectedId")]
    pub selected_id: Option<String>,
    pub log: Vec<LogEntry>,
    #[serde(default)]
    pub budget: Option<EncounterBudget>,
    #[serde(default, rename = "canUndo")]
    pub can_undo: bool,
    #[serde(default, rename = "canRedo")]
    pub can_redo: bool,
}
