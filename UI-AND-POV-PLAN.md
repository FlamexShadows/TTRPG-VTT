# Sparks of Dynasty VTT — UI Declutter & POV View Plan

A design and grouping plan to clean up the VTT screen layout, introduce collapsible drawers, dropdown menus, and sheet sub-tabs, and add DM / Player / Specific-Token Point-of-View (POV) rendering on the battlemap.

---

## 1. Decluttering & Component Groupings

### 1.1 Top Command Bar (4 Grouped Dropdowns + Core Turn Controls)
Instead of 11+ flat buttons across the top leather header, group controls into 4 compact dropdown menus (`popover`) plus Undo/Redo:

| Group | Trigger | Contents |
|---|---|---|
| **Encounter** | `Encounter ▾` | Scenario selector (*Ruined Chapel Ambush*, *Sanctum of the Hydra*) + Reload, Party Rest (Partial 8h / Full 24h), Import PC (Character Sheet JSON), Export State JSON, Load State JSON |
| **Map** | `Map ▾` | Import Image / `.dd2vtt`, Calibrate 1-Square Grid, Reset Procedural Map, Ambient Lighting (`Bright` vs `Dungeon Darkness`), Toggle Grid Lines |
| **POV & View** | `POV ▾` | Switch `DM View` / `Player POV (Party)` / `Token POV: <Token>`, Toggle Left Rail (Initiative), Toggle Right Rail (Inspector), Toggle Bottom Action Dock |
| **History & Help** | Inline compact | `Undo`, `Redo`, `Quick Rules` |

### 1.2 Floating Map HUD Toolbars (Grouped & Minimizable)
- **Top-Left Map Tools:**
  - `Select / Move` (primary default)
  - `Ruler (m)`
  - **`AoE ▾`** dropdown: `Circle AoE`, `Cone AoE`, `Line AoE`
  - **`Edit Map ▾`** dropdown: `Wall Brush`, `Difficult Terrain`, `Light Torch (5m)`, `Darkness Zone`
  - `Pan`
- **Top-Right Map Controls:**
  - Active **POV Pill** (`DM` | `Players` | `Token ▾`) for 1-click switching during play
  - **`Zoom ▾`** / compact `−` `100%` `+` `Fit`
- **Bottom Action Dock:**
  - Collapsible via a `−` / `Actions` toggle pill so the GM can minimize it to just the active combatant's AP pips & name when inspecting the map.

### 1.3 Collapsible Side Panels & Tabbed Token Sheet
- **Left Rail (Initiative & Budget):** Collapse/expand toggle button (`«` / `»`) in the header/rail edge. Collapses down to a narrow strip (or hidden) to reclaim ~270px of map width.
- **Right Rail (Inspector):** Collapse/expand toggle (`»` / `«`) to reclaim ~370px of map width.
- **Token Sheet Sub-Tabs** (replaces the single long vertical stack of cards):
  1. **`Combat`**: Compact Vitals (HP, PA/MA or AV, Mana, Stamina), Quick Damage/Heal bar, Attacks & Special Actions, and Dying tracker (when Dying).
  2. **`Stats`**: 6 Core Statistics, 3 Saves, Speed, Vision type, Resistances/Immunities/Vulnerabilities, and a 1-click **"View Battlemap from This Token's POV"** button.
  3. **`Magic`**: Spells, Martial Maneuvers, Monster Abilities, and Solo Boss Controls (only shown for Solos).
  4. **`Conditions`**: Active condition pills + searchable/grouped 37-condition picker + GM-judgment reminder notes.

---

## 2. DM, Player & Specific-Token POV System

### 2.1 Three POV Modes
1. **DM View (Default)**
   - Shows the full map, all walls/doors, all light sources, and all tokens (including hidden/invisible tokens rendered with a translucent ghost indicator).
2. **Player POV (Combined Party Vision)**
   - Combines raycasted Line-of-Sight (LOS) polygons from every token with `faction === "party"` (`Brannoc`, `Lyra`, `Kaelen`, etc.).
   - Fog of War masks every area blocked by walls, closed `.dd2vtt` portals/doors, or outside sight/light rules.
   - Enemy tokens outside party LOS, concealed in unlit darkness (without Dark Sight / Supernatural / True Vision), or marked `Hidden` / `Invisible` (unless a viewer has `True Vision` or `Blind Sight` in range) are hidden from the canvas.
3. **Specific Token POV (`Token POV`)**
   - View the battlemap strictly from **one chosen token's** eyes (any PC or any Monster, selectable from the top POV menu or via `"Preview POV"` on the Token Sheet / Initiative card).
   - Useful for checking what an archer can target around a ruined pillar, whether a goblin with `Dark Sight` spots the party in a dark hallway, or what an `Ashen Knight` sees from across the chapel.

### 2.2 Sparks Vision & Lighting Rules Applied to POV
- **Raycasted Line of Sight (2D Visibility Polygon):**
  - Walls (`map.walls`) and closed doors (`map.portals` where `closed === true`) block sightlines.
  - Opening a door on the map immediately updates the LOS polygon in real time.
- **Ambient Lighting & Light Sources:**
  - Maps have an ambient lighting mode: `Bright` (outdoor/lit hall) or `Darkness` (dungeon/night, where `lights` create bright & dim pools).
  - Each token's `vision` type from `Sparks Basic Rules.docx` governs what it perceives in Darkness:
    - **Normal:** Sees within bright/dim light sources (and immediate 2 m personal awareness); shrouded beyond light in Darkness.
    - **Dark Sight:** Treats Darkness as bright light up to 30 m (blocked only by walls/closed doors or True Darkness).
    - **Blind Sight:** Perceives tokens within sense range (10 m) through darkness and `Invisible` (still blocked by solid walls).
    - **Witch Sight:** Sees through magical barriers/illusions (renders magical barriers dashed rather than opaque).
    - **Supernatural Vision / True Vision:** Sees through True Darkness and reveals `Invisible` tokens.

### 2.3 Safety Guardrail for the DM
- Whenever `Player POV` or `Token POV` is active, a clear banner sits at the top of the map (`Viewing as: <POV Label>`) with a 1-click **`Return to DM View`** button so the DM never loses track of hidden tokens.
