/* Generated from C:\New Vault\Monsters by tools/build_monsters.mjs */
window.SPARKS_MONSTERS = [
 {
  "id": "abyssal-brine-elemental",
  "name": "Abyssal Brine-Elemental",
  "tier": "elite",
  "tr": 6,
  "budget": 6,
  "size": "Large",
  "type": "Elemental",
  "alignment": "Neutral",
  "av": 70,
  "ac": 22,
  "hp": 79,
  "hpDice": null,
  "speeds": {
   "walk": 4,
   "swim": 9
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 24,
   "fin": 12,
   "fort": 23,
   "int": 12,
   "wits": 13,
   "cha": 12
  },
  "saves": {
   "mind": 5,
   "body": 10,
   "evasion": 5
  },
  "skills": {
   "Overpower": 9,
   "Endurance": 8,
   "Traverse (Str)": 9,
   "Sense Environment": 3,
   "Sneak": 3,
   "Balance": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Cold": 15,
   "Fire": 15
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Riptide Smash",
    "ap": 3,
    "isSpell": false,
    "atkMod": 17,
    "dice": "1d10+11",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Cleave",
     "Hooked"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Chilling"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Salt-Wound Surge",
    "ap": 2,
    "oncePerRound": true,
    "dc": 20,
    "save": "Resistance (Body)",
    "text": "Bleeding creatures within 3 m must save (DC 20 Resistance (Body)) or take 2d6 Poison damage and become Nauseated."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Abyssal Brine-Elemental 8x.png"
 },
 {
  "id": "abyssal-kraken-squid",
  "name": "Abyssal Kraken-Squid",
  "tier": "solo",
  "tr": 8,
  "budget": 16,
  "size": "Giant",
  "type": "Beast",
  "alignment": "Neutral",
  "av": 100,
  "ac": 27,
  "hp": 130,
  "hpDice": null,
  "speeds": {
   "walk": 2,
   "swim": 10
  },
  "senses": "Dark Sight 30 m",
  "languages": "None",
  "stats": {
   "str": 40,
   "fin": 15,
   "fort": 28,
   "int": 15,
   "wits": 17,
   "cha": 15
  },
  "saves": {
   "mind": 8,
   "body": 14,
   "evasion": 7
  },
  "skills": {
   "Overpower": 17,
   "Sneak": 4,
   "Endurance": 11,
   "Sense Environment": 5,
   "Intimidate (Str)": 17,
   "Traverse (Str)": 17,
   "Balance": 4,
   "Survival": 5
  },
  "maxTurns": 2,
  "resistances": {
   "Cold": 10,
   "Bludgeoning": 5
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Barbed Tentacle",
    "ap": 3,
    "isSpell": false,
    "atkMod": 32,
    "dice": "2d8+24",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 3,
    "traits": [
     "Reach III",
     "Hooked",
     "Cleave"
    ],
    "magicBonus": 8,
    "magicTraits": [
     "Ensnaring",
     "Forceful",
     "Freezing"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Ink Cloud",
    "ap": 2,
    "oncePerRound": true,
    "dc": 24,
    "save": "Resistance (Body)",
    "text": "Releases a 6 m radius cloud of ink underwater; creatures inside must save (DC 24 Resistance (Body)) or become Blind until they leave the cloud."
   },
   {
    "name": "Crushing Maelstrom",
    "ap": 4,
    "oncePerRound": true,
    "dc": 30,
    "save": "Evasion",
    "text": "Sweeps all tentacles in a 5 m radius; creatures take 3d10 Bludgeoning damage and are Pinned (save (DC 30 Evasion) for half and no Pinned)."
   }
  ],
  "abilities": [
   {
    "name": "Many Arms",
    "isReaction": false,
    "text": "The kraken grapples up to four creatures at once. A creature grappled by it is [[Pinned]] while underwater."
   },
   {
    "name": "Abyssal Body",
    "isReaction": false,
    "text": "While submerged the kraken has resistance 10 to all damage and regains 10 Health at the start of each of its turns."
   },
   {
    "name": "Second Phase",
    "isReaction": false,
    "text": "At half Health it severs its own wounded arms. The arms thrash as two minions (each uses the Barbed Tentacle attack and has 1 Health) and the kraken gains 4 meters of swim speed."
   },
   {
    "name": "Drag Under",
    "isReaction": true,
    "text": "When a grappled creature tries to escape, the kraken pulls it 5 meters deeper. The creature makes a DC 30 Overpower check or begins to drown."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "Krakens hunt the cold trenches off the Sunken Coast and rise only for ships that ride low with cargo. Sailors paint eyes on their hulls to warn it off. It has never worked.",
  "sprite": "assets/tokens/Abyssal Kraken-Squid 8x.png"
 },
 {
  "id": "abyssal-quasit-skirmisher",
  "name": "Abyssal Quasit-Skirmisher",
  "tier": "minion",
  "tr": 3,
  "budget": 1.5,
  "size": "Small",
  "type": "Fiend",
  "alignment": "Chaotic Evil",
  "av": 20,
  "ac": 15,
  "hp": 11,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 5
  },
  "senses": "Normal Vision",
  "languages": "Infernal, Universal",
  "stats": {
   "str": 9,
   "fin": 15,
   "fort": 10,
   "int": 13,
   "wits": 9,
   "cha": 9
  },
  "saves": {
   "mind": 1,
   "body": 2,
   "evasion": 4
  },
  "skills": {
   "Sneak": 4,
   "Knowledge (Demonic)": 3,
   "Deception": 1
  },
  "maxTurns": 1,
  "resistances": {
   "Poison": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Foul Bolt",
    "ap": 3,
    "isSpell": false,
    "atkMod": 5,
    "dice": "1d6+1",
    "dmgType": "Unholy",
    "extra": [],
    "range": 15,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Ranged (15)"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Skitter",
    "isReaction": false,
    "text": "Gains +2 Evasion against opportunity attacks."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Abyssal Quasit-Skirmisher 8x.png"
 },
 {
  "id": "adamantine-siege-colossus",
  "name": "Adamantine Siege-Colossus",
  "tier": "solo",
  "tr": 15,
  "budget": 30,
  "size": "Giant",
  "type": "Golem",
  "alignment": "Neutral",
  "av": 230,
  "ac": 48,
  "hp": 391,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "Understands creator's language",
  "stats": {
   "str": 55,
   "fin": 22,
   "fort": 54,
   "int": 22,
   "wits": 27,
   "cha": 22
  },
  "saves": {
   "mind": 17,
   "body": 31,
   "evasion": 15
  },
  "skills": {
   "Overpower": 24,
   "Endurance": 24,
   "Heavy Object Interaction": 24,
   "Intimidate (Str)": 24,
   "Balance": 8,
   "Inspect Object": 10,
   "Knowledge (Arcane)": 8,
   "Sense Environment": 10,
   "Traverse (Str)": 24,
   "Teamwork": 8,
   "Survival": 10,
   "Deception": 8,
   "Persuasion": 8,
   "Intuition": 10,
   "Knowledge (History)": 8,
   "Knowledge (Nature)": 8
  },
  "maxTurns": 2,
  "resistances": {
   "Piercing": 25,
   "Fire": 20,
   "Cold": 20
  },
  "vulnerabilities": [
   "Air"
  ],
  "immunities": [],
  "condImmunities": [
   "Poison",
   "Charmed",
   "Fearful"
  ],
  "attacks": [
   {
    "name": "Siege Ram Fist",
    "ap": 3,
    "isSpell": false,
    "atkMod": 49,
    "dice": "2d12+33",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Heavy",
     "Reach II",
     "Cleave"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Vorpal",
     "Forceful",
     "Shattering"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Arc-Cannon Salvo",
    "ap": 4,
    "oncePerRound": true,
    "dc": 41,
    "save": "Evasion",
    "text": "Sweeps a 15 m line of raw force; creatures take 6d8 Magic damage and are Shoved 4 m (save (DC 41 Evasion) for half and no Shoved)."
   },
   {
    "name": "Overdrive Core",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Restores 20 Physical Armor and becomes Hastened until the start of its next turn."
   }
  ],
  "abilities": [
   {
    "name": "Adamantine Plating",
    "isReaction": false,
    "text": "Critical strikes against the Colossus deal normal damage. It ignores the first 20 damage from any single attack."
   },
   {
    "name": "Siege Engine",
    "isReaction": false,
    "text": "The Colossus deals triple damage to structures. Allies may ride on its shoulders and gain three-quarters cover."
   },
   {
    "name": "Shake It Off",
    "isReaction": false,
    "text": "At the start of each of its turns, the Colossus ends one condition on itself."
   },
   {
    "name": "Point Defense",
    "isReaction": true,
    "text": "When a ranged attack or spell targets an ally within 15 meters, the Colossus fires a counter-shot. The attack has disadvantage."
   }
  ],
  "spells": null,
  "maneuvers": {
   "stamina": 87,
   "atk": 39,
   "dc": 41,
   "list": [
    "Battle Stomp",
    "Destroy Armor",
    "Stunning Blow"
   ]
  },
  "lore": "Built by a dynasty that no longer exists to break walls that no longer stand, the Colossus still marches on the coordinates in its core.",
  "sprite": "assets/tokens/Adamantine Siege-Colossus 8x.png"
 },
 {
  "id": "aegis-dawn-valkyrie",
  "name": "Aegis Dawn-Valkyrie",
  "tier": "elite",
  "tr": 9,
  "budget": 9,
  "size": "Medium",
  "type": "Angel",
  "alignment": "Lawful Good",
  "av": 30,
  "ac": 20,
  "hp": 138,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 10
  },
  "senses": "Normal Vision",
  "languages": "Celestial, Universal",
  "stats": {
   "str": 30,
   "fin": 14,
   "fort": 15,
   "int": 14,
   "wits": 26,
   "cha": 14
  },
  "saves": {
   "mind": 13,
   "body": 7,
   "evasion": 7
  },
  "skills": {
   "Overpower": 12,
   "Knowledge (Divine)": 4,
   "Endurance": 4,
   "Teamwork": 4,
   "Intuition": 10,
   "Sense Environment": 10,
   "Traverse (Fin)": 4,
   "Balance": 4,
   "Persuasion": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Holy": 15,
   "Air": 10
  },
  "vulnerabilities": [
   "Unholy"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Spear",
    "ap": 3,
    "isSpell": false,
    "atkMod": 25,
    "dice": "1d6+15",
    "dmgType": "Piercing",
    "extra": [],
    "range": 3,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Thrown (10)",
     "Two Handed"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Holy",
     "Guiding",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Skyward Charge",
    "ap": 4,
    "oncePerRound": true,
    "dc": 25,
    "save": "Evasion",
    "text": "Swoops 8 m and drives the spear down; target takes 4d6 Holy and Piercing damage and is Knocked Down (save (DC 25 Evasion) for half)."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": {
   "stamina": 48,
   "atk": 20,
   "dc": 25,
   "list": []
  },
  "lore": "",
  "sprite": "assets/tokens/Aegis Dawn-Valkyrie 8x.png"
 },
 {
  "id": "aether-horned-unicorn",
  "name": "Aether-Horned Unicorn",
  "tier": "elite",
  "tr": 7,
  "budget": 7,
  "size": "Large",
  "type": "Magical Beast",
  "alignment": "Neutral",
  "av": 30,
  "ac": 23,
  "hp": 94,
  "hpDice": null,
  "speeds": {
   "walk": 10
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 16,
   "fin": 22,
   "fort": 14,
   "int": 12,
   "wits": 14,
   "cha": 25
  },
  "saves": {
   "mind": 6,
   "body": 6,
   "evasion": 10
  },
  "skills": {
   "Knowledge (Nature)": 3,
   "Sense Environment": 4,
   "Persuasion": 9,
   "Traverse (Fin)": 8,
   "Intuition": 4,
   "Balance": 8,
   "Endurance": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Poison": 20,
   "Unholy": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Ivory Horn",
    "ap": 3,
    "isSpell": false,
    "atkMod": 17,
    "dice": "1d10+10",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly II",
     "Piercing"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Holy",
     "Illuminating"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Purifying Touch",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Touches an ally to cure Poisoned, Diseased, or Cursed and restore 2d8 Health."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 39,
   "atk": 15,
   "dc": 21,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Aether-Horned Unicorn 8x.png"
 },
 {
  "id": "alchemical-mercury-vanguard",
  "name": "Alchemical Mercury-Vanguard",
  "tier": "elite",
  "tr": 12,
  "budget": 12,
  "size": "Medium",
  "type": "Golem",
  "alignment": "Neutral",
  "av": 120,
  "ac": 42,
  "hp": 228,
  "hpDice": null,
  "speeds": {
   "walk": 7
  },
  "senses": "Normal Vision",
  "languages": "Understands creator's language",
  "stats": {
   "str": 16,
   "fin": 37,
   "fort": 33,
   "int": 15,
   "wits": 18,
   "cha": 15
  },
  "saves": {
   "mind": 11,
   "body": 18,
   "evasion": 20
  },
  "skills": {
   "Balance": 15,
   "Traverse (Fin)": 15,
   "Overpower": 5,
   "Endurance": 13,
   "Sneak": 15,
   "Sleight of Hand": 15,
   "Sense Environment": 6,
   "Intuition": 6,
   "Inspect Object": 6,
   "Knowledge (Arcane)": 4,
   "Teamwork": 4,
   "Heavy Object Interaction": 5
  },
  "maxTurns": 1,
  "resistances": {
   "Slashing": 20,
   "Piercing": 20,
   "Poison": 20
  },
  "vulnerabilities": [
   "Cold"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Quicksilver Blade",
    "ap": 3,
    "isSpell": false,
    "atkMod": 33,
    "dice": "1d10+20",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Deadly II"
    ],
    "magicBonus": 6,
    "magicTraits": [
     "Phasing",
     "Corrosive",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Liquid Reform",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Slides through gaps up to 4 m and regains 12 Health."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": {
   "stamina": 61,
   "atk": 26,
   "dc": 30,
   "list": []
  },
  "lore": "",
  "sprite": "assets/tokens/Alchemical Mercury-Vanguard 8x.png"
 },
 {
  "id": "arendellian-blade-dancer",
  "name": "Arendellian Blade-Dancer",
  "tier": "elite",
  "tr": 7,
  "budget": 7,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Neutral",
  "av": 30,
  "ac": 24,
  "hp": 87,
  "hpDice": null,
  "speeds": {
   "walk": 8
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 12,
   "fin": 25,
   "fort": 14,
   "int": 12,
   "wits": 14,
   "cha": 22
  },
  "saves": {
   "mind": 6,
   "body": 6,
   "evasion": 11
  },
  "skills": {
   "Balance": 9,
   "Traverse (Fin)": 9,
   "Allure": 8,
   "Sleight of Hand": 9,
   "Intuition": 4,
   "Deception": 8,
   "Sense Environment": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Air": 5
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Tachi",
    "ap": 3,
    "isSpell": false,
    "atkMod": 18,
    "dice": "1d10+11",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Two Handed",
     "Light"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Stormcaller"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Whirling Flourish",
    "ap": 4,
    "oncePerRound": true,
    "dc": 21,
    "save": "Evasion",
    "text": "Dashes 6 m through enemies, slashing each for 3d8 Slashing damage (save (DC 21 Evasion) for half)."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": {
   "stamina": 39,
   "atk": 15,
   "dc": 21,
   "list": []
  },
  "lore": "",
  "sprite": "assets/tokens/Arendellian Blade-Dancer 8x.png"
 },
 {
  "id": "ash-bone-hound",
  "name": "Ash-Bone Hound",
  "tier": "minion",
  "tr": 3,
  "budget": 1.5,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 10,
  "ac": 15,
  "hp": 12,
  "hpDice": null,
  "speeds": {
   "walk": 8
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 13,
   "fin": 15,
   "fort": 10,
   "int": 9,
   "wits": 9,
   "cha": 9
  },
  "saves": {
   "mind": 1,
   "body": 2,
   "evasion": 4
  },
  "skills": {
   "Sense Environment": 1,
   "Sneak": 4,
   "Traverse (Fin)": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [
   "Poison"
  ],
  "attacks": [
   {
    "name": "Cinder Bite",
    "ap": 3,
    "isSpell": false,
    "atkMod": 6,
    "dice": "1d6+1",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly I"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Ash Trail",
    "isReaction": false,
    "text": "Moves 2 m whenever an adjacent enemy misses it."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Ash-Bone Hound 8x.png"
 },
 {
  "id": "ash-viper-demonling",
  "name": "Ash-Viper Demonling",
  "tier": "minion",
  "tr": 4,
  "budget": 2,
  "size": "Medium",
  "type": "Fiend",
  "alignment": "Chaotic Evil",
  "av": 30,
  "ac": 19,
  "hp": 19,
  "hpDice": null,
  "speeds": {
   "walk": 6
  },
  "senses": "Normal Vision",
  "languages": "Infernal, Universal",
  "stats": {
   "str": 10,
   "fin": 17,
   "fort": 15,
   "int": 9,
   "wits": 10,
   "cha": 9
  },
  "saves": {
   "mind": 3,
   "body": 5,
   "evasion": 6
  },
  "skills": {
   "Sneak": 5,
   "Traverse (Fin)": 5,
   "Knowledge (Demonic)": 1,
   "Balance": 5
  },
  "maxTurns": 1,
  "resistances": {
   "Poison": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Venom Fang",
    "ap": 3,
    "isSpell": false,
    "atkMod": 8,
    "dice": "1d6+2",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly I"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Spit Sting",
    "isReaction": false,
    "text": "Applies Bleeding on a Critical Strike."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Ash-Viper Demonling 8x.png"
 },
 {
  "id": "ashen-jersey-devil",
  "name": "Ashen Jersey-Devil",
  "tier": "elite",
  "tr": 9,
  "budget": 9,
  "size": "Large",
  "type": "Cryptid",
  "alignment": "Neutral Evil",
  "av": 30,
  "ac": 28,
  "hp": 138,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 9
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 18,
   "fin": 30,
   "fort": 15,
   "int": 13,
   "wits": 15,
   "cha": 26
  },
  "saves": {
   "mind": 7,
   "body": 7,
   "evasion": 15
  },
  "skills": {
   "Intimidate (Cha)": 10,
   "Sneak": 12,
   "Traverse (Fin)": 12,
   "Survival": 4,
   "Sense Environment": 4,
   "Knowledge (History)": 3,
   "Deception": 10,
   "Overpower": 6,
   "Balance": 12
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 15,
   "Unholy": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Forked Hooves",
    "ap": 3,
    "isSpell": false,
    "atkMod": 25,
    "dice": "1d10+15",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly I",
     "Cleave"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Flaming",
     "Unholy",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Pine-Barrens Shriek",
    "ap": 4,
    "oncePerRound": true,
    "dc": 23,
    "save": "Resistance (Mind)",
    "text": "Shrieks across a 6 m radius; enemies take 3d10 Psychic damage and become Fearful (save (DC 23 Resistance (Mind)) for half and no Fearful)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 44,
   "atk": 18,
   "dc": 23,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Ashen Jersey-Devil 8x.png"
 },
 {
  "id": "ashwood-dire-wolf",
  "name": "Ashwood Dire Wolf",
  "tier": "elite",
  "tr": 5,
  "budget": 5,
  "size": "Large",
  "type": "Beast",
  "alignment": "Neutral",
  "av": 20,
  "ac": 20,
  "hp": 57,
  "hpDice": null,
  "speeds": {
   "walk": 9
  },
  "senses": "Keen Scent, Dark Sight 15 m",
  "languages": "None",
  "stats": {
   "str": 22,
   "fin": 21,
   "fort": 12,
   "int": 11,
   "wits": 12,
   "cha": 11
  },
  "saves": {
   "mind": 4,
   "body": 4,
   "evasion": 8
  },
  "skills": {
   "Sneak": 7,
   "Sense Environment": 3,
   "Overpower": 8,
   "Survival": 3,
   "Endurance": 3
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Throat Ripper",
    "ap": 3,
    "isSpell": false,
    "atkMod": 14,
    "dice": "1d8+9",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked",
     "Deadly I"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Shadow",
     "Guiding"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Hamstring Snap",
    "ap": 2,
    "oncePerRound": true,
    "dc": 18,
    "save": "Resistance (Body)",
    "text": "Target hit this turn makes a save (DC 18 Resistance (Body)) or becomes Slowed until the end of its next turn."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Ashwood Dire Wolf 8x.png"
 },
 {
  "id": "astral-maw-devourer-of-planes",
  "name": "Astral Maw, Devourer of Planes",
  "tier": "solo",
  "tr": 20,
  "budget": 40,
  "size": "Giant",
  "type": "Outsider",
  "alignment": "Chaotic Evil",
  "av": 280,
  "ac": 53,
  "hp": 564,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 12
  },
  "senses": "True Sight 60 m",
  "languages": "Void-Speech, Telepathy",
  "stats": {
   "str": 34,
   "fin": 26,
   "fort": 57,
   "int": 65,
   "wits": 31,
   "cha": 25
  },
  "saves": {
   "mind": 21,
   "body": 34,
   "evasion": 19
  },
  "skills": {
   "Knowledge (Arcane)": 29,
   "Overpower": 14,
   "Endurance": 25,
   "Intimidate (Cha)": 9,
   "Sense Environment": 12,
   "Intuition": 12,
   "Heavy Object Interaction": 14,
   "Deception": 9,
   "Inspect Object": 12,
   "Balance": 10,
   "Traverse (Str)": 14,
   "Knowledge (History)": 29,
   "Knowledge (Divine)": 29,
   "Knowledge (Demonic)": 29,
   "Knowledge (Spiritual)": 29,
   "Survival": 12,
   "Teamwork": 9,
   "Persuasion": 9,
   "Sneak": 10,
   "Allure": 9
  },
  "maxTurns": 2,
  "resistances": {
   "Magic": 30,
   "Psychic": 30,
   "Necrotic": 20
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [
   "Fearful",
   "Charmed",
   "Poison",
   "Exhausted"
  ],
  "attacks": [
   {
    "name": "Reality-Shattering Maw",
    "ap": 3,
    "isSpell": false,
    "atkMod": 43,
    "dice": "2d12+23",
    "dmgType": "True",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 3,
    "traits": [
     "Reach III",
     "Cleave",
     "Deadly III"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Vorpal",
     "Dispelling",
     "Shattering"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Unmake Existence",
    "ap": 4,
    "oncePerRound": true,
    "dc": 48,
    "save": "Resistance (Body)",
    "text": "Tears open the Empty in an 8 m radius; enemies take 8d8 True damage and are Severed and Cursed (save (DC 48 Resistance (Body)) for half)."
   },
   {
    "name": "Consume Light",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Extinguishes all light within 20 m, regains 25 Health, and teleports 10 m."
   }
  ],
  "abilities": [
   {
    "name": "Devourer",
    "isReaction": false,
    "text": "A creature reduced to 0 Health by the Maw is swallowed and removed from existence. Only a Grand spell can return it."
   },
   {
    "name": "Gravity Well",
    "isReaction": false,
    "text": "Creatures within 20 meters must spend 2 extra AP for every 1 AP of movement away from the Maw."
   },
   {
    "name": "Unbreakable Will",
    "isReaction": false,
    "text": "Once per round, when it fails a save, it succeeds instead."
   },
   {
    "name": "Swallow Magic",
    "isReaction": true,
    "text": "When a spell targets the Maw, it makes the caster roll a DC 48 Resistance (Mind) save. Failure: the spell fails and the Maw regains Health equal to twice the Mana spent."
   }
  ],
  "spells": {
   "mana": 105,
   "atk": 48,
   "dc": 48,
   "list": [
    "Minor: Void Calling",
    "Adept: Spatial Slash",
    "Fold Space",
    "Major: Gates of The Abyss",
    "Devour Magic",
    "Grand: Rend Reality",
    "Anagisa"
   ]
  },
  "maneuvers": {
   "stamina": 97,
   "atk": 33,
   "dc": 33,
   "list": [
    "Spell Breaker"
   ]
  },
  "lore": "The Astral Maw drifts between the planes and eats them. Astronomers who notice a star go dark know it is coming, and that there is nothing to do but pray.",
  "sprite": "assets/tokens/Astral Maw, Devourer of Planes 8x.png"
 },
 {
  "id": "astromancer-savant",
  "name": "Astromancer Savant",
  "tier": "elite",
  "tr": 9,
  "budget": 9,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Neutral",
  "av": 110,
  "ac": 20,
  "hp": 129,
  "hpDice": null,
  "speeds": {
   "walk": 6
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 14,
   "fin": 14,
   "fort": 15,
   "int": 30,
   "wits": 26,
   "cha": 14
  },
  "saves": {
   "mind": 13,
   "body": 7,
   "evasion": 7
  },
  "skills": {
   "Knowledge (Arcane)": 12,
   "Knowledge (History)": 12,
   "Inspect Object": 10,
   "Sense Environment": 10,
   "Intuition": 10,
   "Persuasion": 4,
   "Deception": 4,
   "Balance": 4,
   "Endurance": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Magic": 15
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Rapier",
    "ap": 3,
    "isSpell": false,
    "atkMod": 16,
    "dice": "1d6+7",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Deadly"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Arcane",
     "Gravity"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Starfall Singularity",
    "ap": 4,
    "oncePerRound": true,
    "dc": 25,
    "save": "Resistance (Body)",
    "text": "Pulls all creatures within 5 m of a point (20 m range) toward the center, dealing 4d8 Magic damage and Knocked Down (save (DC 25 Resistance (Body)) for half and no Knocked Down)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 48,
   "atk": 20,
   "dc": 25,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Astromancer Savant 8x.png"
 },
 {
  "id": "azadriel",
  "name": "Azadriel",
  "tier": "elite",
  "tr": 28,
  "budget": 28,
  "size": "Large",
  "type": "Fiend",
  "alignment": "Evil",
  "av": 90,
  "ac": 66,
  "hp": 989,
  "hpDice": "28d12+807",
  "speeds": {
   "walk": 8,
   "fly": 15
  },
  "senses": "Dark Sight",
  "languages": "All",
  "stats": {
   "str": 14,
   "fin": 74,
   "fort": 26,
   "int": 20,
   "wits": 26,
   "cha": 90
  },
  "saves": {
   "mind": 23,
   "body": 23,
   "evasion": 47
  },
  "skills": {
   "Allure": 46,
   "Deception": 46,
   "Persuasion": 46,
   "Intimidate (Cha)": 46,
   "Teamwork": 45,
   "Knowledge (Demonic)": 10
  },
  "maxTurns": 3,
  "resistances": {
   "Physical": 40,
   "Magic": 20,
   "Poison": 30
  },
  "vulnerabilities": [
   "Fire (Permafrost)"
  ],
  "immunities": [
   "Unholy",
   "Psychic",
   "Holy",
   "Cold (Permafrost)"
  ],
  "condImmunities": [
   "Charmed",
   "Freezing",
   "Burning",
   "Fearful",
   "Cursed",
   "Possessed"
  ],
  "attacks": [
   {
    "name": "Jealousy",
    "ap": 3,
    "isSpell": false,
    "atkMod": 79,
    "dice": "4d8+56",
    "dmgType": "physical",
    "extra": [
     {
      "dice": "5d12",
      "type": "unholy"
     }
    ],
    "range": 1,
    "ranged": false,
    "reach": 3,
    "traits": [
     "Reach III",
     "Cleave",
     "Skilled. . The attack and damage below include it"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Unholy (ignores 5 resistance",
     "+4d4 vs good-aligned creatures)",
     "Leeching",
     "Mind Piercing",
     "Entropic"
    ],
    "note": ""
   },
   {
    "name": "Draining Touch",
    "ap": 3,
    "isSpell": false,
    "atkMod": 69,
    "dice": "10d6+41",
    "dmgType": "unholy",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   },
   {
    "name": "Touch of Ecstasy",
    "ap": 3,
    "isSpell": false,
    "atkMod": 69,
    "dice": "10d6",
    "dmgType": "psychic",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Lover's Embrace",
    "ap": 3,
    "oncePerRound": false,
    "dc": 57,
    "save": "Overpower",
    "text": ", 1 meter Save: one creature makes a DC 57 Overpower check. Failure: Grappled by Azadriel, and it loses 1d6 Wits at the start of each of its turns, for up to 1 minute or until it escapes."
   },
   {
    "name": "Bind",
    "ap": 4,
    "oncePerRound": false,
    "dc": 57,
    "save": "Evasion",
    "text": ", 10 meters Save: one creature makes a DC 57 Evasion save. Failure: Paralyzed, and it loses 1d6 Fortitude at the start of each of its turns, for 1 minute. It repeats the save at the end of each of its turns, ending the effect on a success."
   }
  ],
  "abilities": [
   {
    "name": "Mistress of Temptation",
    "isReaction": false,
    "text": "At the start of Azadriel's turn, each creature within 20 meters makes a DC 65 Resistance (Mind) save. On a failure it loses any resistance or immunity to the Charmed condition and psychic damage until the start of her next turn."
   },
   {
    "name": "Blessing of Azadriel",
    "isReaction": false,
    "text": "While in an act of passion with a willing creature, Azadriel may grant it her blessing. The creature adds +10 to one stat of its choice and +5 to a different stat, and gains 20 resistance to unholy. While blessed, it counts as Evil, takes a -30 penalty to all rolls made against Azadriel or to resist her, and becomes vulnerable to holy damage. This blessing overrides any given by a temptress or succubus."
   },
   {
    "name": "Shapechanger",
    "isReaction": false,
    "text": "Azadriel changes her form to any creature she has seen while keeping her statistics."
   },
   {
    "name": "Seductress",
    "isReaction": false,
    "text": "Azadriel adds her Intelligence modifier (+6) to all Charisma checks. Her skills above include it."
   },
   {
    "name": "Angelic Blood",
    "isReaction": false,
    "text": "Azadriel has access to the Heavenly spell list."
   },
   {
    "name": "Possession (3/day)",
    "isReaction": false,
    "text": "Azadriel targets a creature within 10 meters of herself or of a shrine to Elesnia. It makes a DC 65 Resistance (Mind) save or becomes Possessed. If she possesses a creature within 10 meters of herself, she turns into black mist, forces herself into its body, and becomes untargetable."
   },
   {
    "name": "Jealousy (Mythic Whip)",
    "isReaction": false,
    "text": "Accuracy +8, Deadly 3, Reach 5, Enchantment 1. A creature hit by Jealousy has its wielder's Charisma modifier added to the next attack roll against it. Jealousy counts as a 100,000 GP material component for Demonology and Enchantment spells, and spells that consume components never consume it."
   },
   {
    "name": "Permafrost (Relic)",
    "isReaction": false,
    "text": "Azadriel carries [[Permafrost]]. Her Hydromancy spells are Violet Ice: their damage is cold, ignores cold resistance and immunity, and each creature damaged makes a DC 65 Resistance (Body) save or becomes Slowed for 1 minute. A Slowed creature that fails again also becomes Freezing, repeating the save at the end of each of its turns. Once per full rest she casts a Hydromancy spell for free, upcast one tier. When she dies, the shard sinks back into the spirit world and can't be looted."
   }
  ],
  "spells": {
   "mana": 146,
   "atk": 69,
   "dc": 65,
   "list": [
    "Minor (5 Mana): Curse",
    "Enhance Body",
    "Heighten Mind",
    "Grasp of the Grave",
    "Celestial Shroud",
    "Rejuvenating Light",
    "Adept (10 Mana): Mimic Life",
    "Whip of Flame",
    "Oil Field",
    "Static Charge",
    "Purge",
    "Major (20 Mana): Vacuum",
    "Enthralling Invitation",
    "Beautiful World",
    "Alter Memories",
    "Resurrection",
    "Finger of Doom",
    "Grand (40 Mana): Enslave",
    "Greater Create Material",
    "Cackling End",
    "Upon a Star",
    "Pillars of Ruin",
    "Hydromancy",
    "from Permafrost: Chilling Touch",
    "Shards of Ice (Minor) · Ice Wall",
    "Undertow (Adept) · Glacial Tomb",
    "Pressure of the Deep (Major) · Tomb of Ice",
    "Blizzard (Grand)"
   ]
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Azadriel 8x.png"
 },
 {
  "id": "barbed-chain-devil",
  "name": "Barbed Chain-Devil",
  "tier": "elite",
  "tr": 7,
  "budget": 7,
  "size": "Medium",
  "type": "Fiend",
  "alignment": "Lawful Evil",
  "av": 30,
  "ac": 23,
  "hp": 94,
  "hpDice": null,
  "speeds": {
   "walk": 6
  },
  "senses": "Normal Vision",
  "languages": "Infernal, Universal",
  "stats": {
   "str": 25,
   "fin": 22,
   "fort": 14,
   "int": 12,
   "wits": 14,
   "cha": 12
  },
  "saves": {
   "mind": 6,
   "body": 6,
   "evasion": 10
  },
  "skills": {
   "Overpower": 9,
   "Intimidate (Str)": 9,
   "Knowledge (Demonic)": 3,
   "Sneak": 8,
   "Endurance": 4,
   "Sense Environment": 4,
   "Balance": 8
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 15,
   "Unholy": 15,
   "Slashing": 5
  },
  "vulnerabilities": [
   "Holy"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Whip",
    "ap": 3,
    "isSpell": false,
    "atkMod": 18,
    "dice": "1d4+11",
    "dmgType": "Slashing",
    "extra": [],
    "range": 4,
    "ranged": false,
    "reach": 3,
    "traits": [
     "Reach III",
     "Light",
     "Cleave",
     "Skilled"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Unholy",
     "Repelling"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Animated Chains",
    "ap": 2,
    "oncePerRound": true,
    "dc": 21,
    "save": "Evasion",
    "text": "Chains lash out up to 5 m; target must save (DC 21 Evasion) or become Pinned and Bleeding."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": {
   "stamina": 39,
   "atk": 15,
   "dc": 21,
   "list": []
  },
  "lore": "",
  "sprite": "assets/tokens/Barbed Chain-Devil 8x.png"
 },
 {
  "id": "baron-of-greed",
  "name": "Baron of Greed",
  "tier": "solo",
  "tr": 10,
  "budget": 20,
  "size": "Medium",
  "type": "Fiend",
  "alignment": "Evil",
  "av": 80,
  "ac": 33,
  "hp": 178,
  "hpDice": null,
  "speeds": {
   "walk": 6
  },
  "senses": "Dark Sight 30 m",
  "languages": "Bellsybabble, Universal",
  "stats": {
   "str": 36,
   "fin": 28,
   "fort": 24,
   "int": 22,
   "wits": 18,
   "cha": 12
  },
  "saves": {
   "mind": 10,
   "body": 13,
   "evasion": 15
  },
  "skills": {
   "Intimidate (Str)": 18,
   "Persuasion": 5,
   "Sleight of Hand": 13
  },
  "maxTurns": 2,
  "resistances": {
   "Fire": 10,
   "Cold": 10
  },
  "vulnerabilities": [],
  "immunities": [
   "Unholy"
  ],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Gilded Claws",
    "ap": 3,
    "isSpell": false,
    "atkMod": 35,
    "dice": "1d10+24",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked",
     "Deadly I",
     "Cleave"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Vampiric (regain Health)",
     "Leeching (regain 2d4 Mana or 1d6 Stamina)",
     "Shattering (-1 AC",
     "movement and attacks)",
     "Accuracy I"
    ],
    "note": ""
   },
   {
    "name": "Dark Bolt",
    "ap": 3,
    "isSpell": false,
    "atkMod": 17,
    "dice": "2d10+7",
    "dmgType": "Unholy",
    "extra": [],
    "range": 10,
    "ranged": true,
    "reach": 0,
    "traits": [],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Mark of Damnation",
    "ap": 3,
    "oncePerRound": false,
    "dc": 22,
    "save": "Resistance (Body)",
    "text": "One creature within 5 meters makes a DC 22 Resistance (Body) save. Failure: [[Cursed]], and it takes 3d8 unholy damage at the start of each of its turns until it saves. Success: 2d8 unholy damage."
   },
   {
    "name": "Greed's Fall",
    "ap": 4,
    "oncePerRound": false,
    "dc": 29,
    "save": "Evasion",
    "text": "When the Baron drops below half Health, he showers the room in cursed gold. Each enemy within 10 meters makes a DC 29 Evasion save. Failure: 4d8 bludgeoning damage and [[Slowed]] by the weight of the gold until the end of its next turn. Success: half damage."
   }
  ],
  "abilities": [
   {
    "name": "All Mine",
    "isReaction": false,
    "text": "All creatures within 5 meters of the Baron are under the effects of the [[Transfer Vitality]] spell."
   },
   {
    "name": "Fast Casting",
    "isReaction": false,
    "text": "Three times per day the Baron casts an Adept or lower spell without spending AP."
   },
   {
    "name": "Unbreakable Will",
    "isReaction": false,
    "text": "Once per round, when he fails a save, he succeeds instead."
   }
  ],
  "spells": {
   "mana": 42,
   "atk": 17,
   "dc": 22,
   "list": [
    "Minor: Curse",
    "Heat Object",
    "Adept: Transfer Vitality",
    "Mark of the Pit",
    "Chains of Sin"
   ]
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Baron of Greed 8x.png"
 },
 {
  "id": "bhaalnuva",
  "name": "Bhaalnuva",
  "tier": "solo",
  "tr": 16,
  "budget": 32,
  "size": "Large",
  "type": "Draconid",
  "alignment": "Chaotic Evil",
  "av": 170,
  "ac": 42,
  "hp": 385,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 14
  },
  "senses": "True Vision 30 m",
  "languages": "Draconic, Universal",
  "stats": {
   "str": 44,
   "fin": 22,
   "fort": 42,
   "int": 20,
   "wits": 32,
   "cha": 38
  },
  "saves": {
   "mind": 20,
   "body": 25,
   "evasion": 15
  },
  "skills": {
   "Intimidate (Str)": 24,
   "Sense Environment": 17,
   "Endurance": 22
  },
  "maxTurns": 2,
  "resistances": {
   "Fire": 20,
   "Piercing": 10,
   "Slashing": 10
  },
  "vulnerabilities": [],
  "immunities": [
   "Fire",
   "Poison"
  ],
  "condImmunities": [
   "[[Charmed]]",
   "[[Fearful]]",
   "[[Poisoned]]"
  ],
  "attacks": [
   {
    "name": "Smoldering Bite",
    "ap": 3,
    "isSpell": false,
    "atkMod": 46,
    "dice": "2d12+28",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Cleave",
     "Deadly II"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Flaming (+1d8 fire)",
     "Vorpal (ignores physical resistance)",
     "Shattering (-1 AC",
     "movement",
     "and attack rolls until end of target's next turn)",
     "Accuracy II"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Smog Breath",
    "ap": 4,
    "oncePerRound": true,
    "dc": 35,
    "save": "Resistance (Body)",
    "text": "A 10 meter cone of burning black smog. Each creature in it makes a DC 35 Resistance (Body) save. Failure: 6d8 fire damage, [[Poisoned]] and [[Blind]] until the end of its next turn. Success: half damage and Poisoned until the end of its next turn. The smog stays for 1 round and blocks sight."
   },
   {
    "name": "Wing Buffet",
    "ap": 2,
    "oncePerRound": false,
    "dc": 36,
    "save": "Evasion",
    "text": "Each creature within 3 meters makes a DC 36 Evasion save. Failure: [[Knocked Down]] and pushed 3 meters. Success: no effect."
   },
   {
    "name": "Tail Lash Reaction, once per round",
    "ap": 3,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "When a creature moves within 3 meters, Bhaalnuva makes one Smoldering Bite attack against it with its tail. The tail deals bludgeoning damage."
   }
  ],
  "abilities": [
   {
    "name": "Smog Shroud",
    "isReaction": false,
    "text": "Bhaalnuva is wreathed in smog. Creatures more than 5 meters away have disadvantage on ranged attacks against it. A creature that starts its turn within 3 meters takes 2d6 fire damage."
   },
   {
    "name": "Unbreakable Will",
    "isReaction": false,
    "text": "Once per round, when it fails a save, it succeeds instead."
   },
   {
    "name": "Second Phase",
    "isReaction": false,
    "text": "At half Health the smog ignites. Smog Shroud deals 4d6 fire damage instead, and Smog Breath recharges at the start of each of its turns."
   },
   {
    "name": "Shake It Off",
    "isReaction": false,
    "text": "At the start of each of its turns, it ends one condition on itself."
   }
  ],
  "spells": {
   "mana": 70,
   "atk": 31,
   "dc": 33,
   "list": [
    "Minor: Smoke Screen",
    "Heat Object",
    "Ignite",
    "Adept: Fireball",
    "Flame Wave",
    "Ashen Shroud",
    "Major: Blinding Flash",
    "Columns of Flame"
   ]
  },
  "maneuvers": null,
  "lore": "An ancient red dragon wreathed in choking black smog. Ash and embers pour from its jaws with every breath, and the sky darkens wherever it lands.",
  "sprite": "assets/tokens/Bhaalnuva 8x.png"
 },
 {
  "id": "blackpowder-musketeer",
  "name": "Blackpowder Musketeer",
  "tier": "minion",
  "tr": 5,
  "budget": 2.5,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Neutral",
  "av": 10,
  "ac": 18,
  "hp": 25,
  "hpDice": null,
  "speeds": {
   "walk": 6
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 10,
   "fin": 19,
   "fort": 10,
   "int": 10,
   "wits": 16,
   "cha": 10
  },
  "saves": {
   "mind": 6,
   "body": 3,
   "evasion": 7
  },
  "skills": {
   "Sense Environment": 5,
   "Inspect Object": 5,
   "Balance": 6,
   "Sneak": 6,
   "Teamwork": 2
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Musket",
    "ap": 3,
    "isSpell": false,
    "atkMod": 10,
    "dice": "2d8+2",
    "dmgType": "Piercing",
    "extra": [],
    "range": 20,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Reload",
     "Ranged (Finesse) (20)",
     "Two Handed",
     "Firearm",
     "Piercing",
     "Exotic",
     "Skilled"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Kneeling Volley",
    "isReaction": false,
    "text": "Ignores half cover when making a ranged attack without moving."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Blackpowder Musketeer 8x.png"
 },
 {
  "id": "blackwater-razor-piranha-swarm",
  "name": "Blackwater Razor-Piranha Swarm",
  "tier": "minion",
  "tr": 2,
  "budget": 1,
  "size": "Medium",
  "type": "Beast",
  "alignment": "Neutral",
  "av": 0,
  "ac": 13,
  "hp": 7,
  "hpDice": null,
  "speeds": {
   "walk": 1,
   "swim": 7
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 9,
   "fin": 13,
   "fort": 9,
   "int": 9,
   "wits": 11,
   "cha": 9
  },
  "saves": {
   "mind": 2,
   "body": 1,
   "evasion": 3
  },
  "skills": {
   "Sense Environment": 2,
   "Traverse (Fin)": 3
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Frenzied Bites",
    "ap": 3,
    "isSpell": false,
    "atkMod": 4,
    "dice": "1d6+1",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Cleave"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Blood Scent",
    "isReaction": false,
    "text": "Gains +2 to hit against any creature that is Bleeding or below half HP."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Blackwater Razor-Piranha Swarm 8x.png"
 },
 {
  "id": "blight-brewer-alchemist",
  "name": "Blight-Brewer Alchemist",
  "tier": "elite",
  "tr": 4,
  "budget": 4,
  "size": "Small",
  "type": "Humanoid",
  "alignment": "Neutral",
  "av": 50,
  "ac": 17,
  "hp": 33,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 11,
   "fin": 16,
   "fort": 11,
   "int": 19,
   "wits": 11,
   "cha": 10
  },
  "saves": {
   "mind": 3,
   "body": 3,
   "evasion": 6
  },
  "skills": {
   "Knowledge (Nature)": 6,
   "Knowledge (Medical)": 6,
   "Sleight of Hand": 5,
   "Inspect Object": 2
  },
  "maxTurns": 1,
  "resistances": {
   "Poison": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Hand Crossbow",
    "ap": 3,
    "isSpell": false,
    "atkMod": 10,
    "dice": "1d4+6",
    "dmgType": "Piercing",
    "extra": [],
    "range": 10,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Light",
     "Ranged (Finesse) (10)",
     "Exotic",
     "Deadly I"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Venomous",
     "Flaming"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Acid Flask",
    "ap": 4,
    "oncePerRound": true,
    "dc": 17,
    "save": "Evasion",
    "text": "Hurls a volatile flask 10 m (3 m radius); creatures take 3d6 Poison damage and are Corroding (save (DC 17 Evasion) for half and no Corroding)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 27,
   "atk": 9,
   "dc": 17,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Blight-Brewer Alchemist 8x.png"
 },
 {
  "id": "blight-root-shambler",
  "name": "Blight-Root Shambler",
  "tier": "elite",
  "tr": 7,
  "budget": 7,
  "size": "Large",
  "type": "Plant",
  "alignment": "Neutral",
  "av": 90,
  "ac": 24,
  "hp": 107,
  "hpDice": null,
  "speeds": {
   "walk": 5,
   "swim": 4
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 26,
   "fin": 13,
   "fort": 26,
   "int": 12,
   "wits": 14,
   "cha": 12
  },
  "saves": {
   "mind": 6,
   "body": 12,
   "evasion": 5
  },
  "skills": {
   "Overpower": 10,
   "Endurance": 10,
   "Sneak": 3,
   "Survival": 4,
   "Knowledge (Nature)": 3,
   "Sense Environment": 4,
   "Heavy Object Interaction": 10
  },
  "maxTurns": 1,
  "resistances": {
   "Air": 15,
   "Fire": 10
  },
  "vulnerabilities": [
   "Cold"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Mire Tendril",
    "ap": 3,
    "isSpell": false,
    "atkMod": 19,
    "dice": "1d10+12",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Hooked"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Corrosive",
     "Shadow"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Lightning Absorption",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Whenever it takes Air damage, converts half into healing instead."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Blight-Root Shambler 8x.png"
 },
 {
  "id": "blight-vein-ochre-jelly",
  "name": "Blight-Vein Ochre Jelly",
  "tier": "minion",
  "tr": 4,
  "budget": 2,
  "size": "Medium",
  "type": "Slime",
  "alignment": "Neutral",
  "av": 40,
  "ac": 17,
  "hp": 22,
  "hpDice": null,
  "speeds": {
   "walk": 4,
   "climb": 4
  },
  "senses": "Blindsight 10 m",
  "languages": "None",
  "stats": {
   "str": 15,
   "fin": 10,
   "fort": 17,
   "int": 9,
   "wits": 10,
   "cha": 9
  },
  "saves": {
   "mind": 3,
   "body": 6,
   "evasion": 3
  },
  "skills": {
   "Endurance": 5,
   "Traverse (Str)": 4,
   "Sneak": 2,
   "Overpower": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Air": 15,
   "Poison": 10
  },
  "vulnerabilities": [
   "Water"
  ],
  "immunities": [],
  "condImmunities": [
   "Blind"
  ],
  "attacks": [
   {
    "name": "Caustic Glob",
    "ap": 3,
    "isSpell": false,
    "atkMod": 7,
    "dice": "1d6+1",
    "dmgType": "Poison",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Lightning Split",
    "isReaction": false,
    "text": "Whenever hit by Slashing or Air damage, heals 3 Health instead of splitting."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Blight-Vein Ochre Jelly 8x.png"
 },
 {
  "id": "blood-priest",
  "name": "Blood Priest",
  "tier": "elite",
  "tr": 5,
  "budget": 5,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Evil",
  "av": 50,
  "ac": 23,
  "hp": 56,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 8,
   "fin": 12,
   "fort": 11,
   "int": 18,
   "wits": 24,
   "cha": 12
  },
  "saves": {
   "mind": 10,
   "body": 3,
   "evasion": 4
  },
  "skills": {
   "Knowledge (Arcane)": 8,
   "Intuition": 10
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Ritual Dagger",
    "ap": 3,
    "isSpell": false,
    "atkMod": 9,
    "dice": "1d4+4",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Hidden"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Life Draining"
    ],
    "note": ""
   },
   {
    "name": "Blood Shard",
    "ap": 3,
    "isSpell": false,
    "atkMod": 13,
    "dice": "1d10+8",
    "dmgType": "Piercing",
    "extra": [],
    "range": 10,
    "ranged": true,
    "reach": 0,
    "traits": [],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Blood Crystal",
    "ap": 4,
    "oncePerRound": true,
    "dc": 20,
    "save": "Evasion",
    "text": "Each creature in a 3 meter radius within 15 meters makes a DC 20 Evasion save. Failure: 3d6 piercing damage. Success: half damage."
   },
   {
    "name": "Blood Manipulation",
    "ap": 3,
    "oncePerRound": false,
    "dc": 20,
    "save": "Resistance (Body)",
    "text": "One creature within 30 meters makes a DC 20 Resistance (Body) save. Failure: it uses its next 3 AP to attack a creature the priest chooses. Success: no effect."
   }
  ],
  "abilities": [
   {
    "name": "Blood's Gift",
    "isReaction": false,
    "text": "The priest adds its Wits modifier to its AC (included above)."
   },
   {
    "name": "Deadly Magic",
    "isReaction": false,
    "text": "The priest rolls for critical strikes with its spell attacks."
   }
  ],
  "spells": {
   "mana": 34,
   "atk": 13,
   "dc": 20,
   "list": [
    "Minor: False Life",
    "Sphere of Agony",
    "Zap"
   ]
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Blood Priest 8x.png"
 },
 {
  "id": "blood-moon-barghest",
  "name": "Blood-Moon Barghest",
  "tier": "elite",
  "tr": 8,
  "budget": 8,
  "size": "Large",
  "type": "Magical Beast",
  "alignment": "Neutral",
  "av": 30,
  "ac": 19,
  "hp": 115,
  "hpDice": null,
  "speeds": {
   "walk": 8
  },
  "senses": "Dark Sight 30 m",
  "languages": "Universal",
  "stats": {
   "str": 32,
   "fin": 13,
   "fort": 14,
   "int": 13,
   "wits": 14,
   "cha": 24
  },
  "saves": {
   "mind": 7,
   "body": 7,
   "evasion": 6
  },
  "skills": {
   "Sneak": 3,
   "Deception": 9,
   "Intimidate (Cha)": 9,
   "Overpower": 13,
   "Sense Environment": 4,
   "Knowledge (Demonic)": 3,
   "Survival": 4,
   "Balance": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Unholy": 10,
   "Fire": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Soul-Tear Jaws",
    "ap": 3,
    "isSpell": false,
    "atkMod": 24,
    "dice": "1d10+16",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly II",
     "Hooked"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Unholy",
     "Life Draining"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Dread Howl",
    "ap": 4,
    "oncePerRound": true,
    "dc": 22,
    "save": "Resistance (Mind)",
    "text": "All enemies within 10 m take 3d8 Psychic damage and become Fearful (save (DC 22 Resistance (Mind)) for half and no Fearful)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 40,
   "atk": 16,
   "dc": 22,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Blood-Moon Barghest 8x.png"
 },
 {
  "id": "blood-moon-gashadokuro",
  "name": "Blood-Moon Gashadokuro",
  "tier": "solo",
  "tr": 15,
  "budget": 30,
  "size": "Giant",
  "type": "Spirit",
  "alignment": "Chaotic Evil",
  "av": 180,
  "ac": 41,
  "hp": 348,
  "hpDice": null,
  "speeds": {
   "walk": 7
  },
  "senses": "Dark Sight 40 m",
  "languages": "Sylvan, Universal",
  "stats": {
   "str": 59,
   "fin": 21,
   "fort": 45,
   "int": 21,
   "wits": 26,
   "cha": 21
  },
  "saves": {
   "mind": 16,
   "body": 25,
   "evasion": 13
  },
  "skills": {
   "Overpower": 26,
   "Intimidate (Str)": 26,
   "Endurance": 19,
   "Heavy Object Interaction": 26,
   "Knowledge (Spiritual)": 7,
   "Sense Environment": 10,
   "Balance": 7,
   "Traverse (Str)": 26,
   "Survival": 10,
   "Sneak": 7,
   "Intuition": 10,
   "Teamwork": 7,
   "Knowledge (History)": 7,
   "Knowledge (Demonic)": 7,
   "Inspect Object": 10
  },
  "maxTurns": 2,
  "resistances": {
   "Piercing": 20,
   "Cold": 20,
   "Necrotic": 20
  },
  "vulnerabilities": [
   "Holy"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Starving Maw",
    "ap": 3,
    "isSpell": false,
    "atkMod": 50,
    "dice": "2d12+35",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 3,
    "traits": [
     "Reach III",
     "Hooked",
     "Deadly II"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Vorpal",
     "Life Draining",
     "Forceful"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Rattling Dread",
    "ap": 2,
    "oncePerRound": true,
    "dc": 42,
    "save": "Resistance (Mind)",
    "text": "Enemies within 12 m must save (DC 42 Resistance (Mind)) or become Fearful and Deaf for 1 round."
   },
   {
    "name": "Famine Crush",
    "ap": 4,
    "oncePerRound": true,
    "dc": 42,
    "save": "Evasion",
    "text": "Sweeps a 6 m arc; enemies take 6d8 Bludgeoning damage and are Knocked Down (save (DC 42 Evasion) for half and no Knocked Down)."
   }
  ],
  "abilities": [
   {
    "name": "Hunger of the Starved",
    "isReaction": false,
    "text": "The Gashadokuro regains Health equal to half the damage it deals with Starving Maw."
   },
   {
    "name": "Silent Approach",
    "isReaction": false,
    "text": "Its bones make no sound until it attacks. It has advantage on initiative and on Sneak checks."
   },
   {
    "name": "Second Phase",
    "isReaction": false,
    "text": "At half Health the blood moon rises. Its attacks deal +3d8 necrotic damage and Rattling Dread affects every creature within 30 meters."
   },
   {
    "name": "Bony Grasp",
    "isReaction": true,
    "text": "When a creature moves away from it, the Gashadokuro grabs at it. The creature makes a DC 42 Overpower check or is [[Grappling|grappled]]."
   }
  ],
  "spells": null,
  "maneuvers": {
   "stamina": 89,
   "atk": 40,
   "dc": 42,
   "list": [
    "Battle Stomp",
    "Stunning Blow",
    "Trembling Rage"
   ]
  },
  "lore": "Gashadokuro gather from the bones of those who starved in famines. They wander under the blood moon, and the ringing in your ears is the only warning you get.",
  "sprite": "assets/tokens/Blood-Moon Gashadokuro 8x.png"
 },
 {
  "id": "blood-orchid-mantrap",
  "name": "Blood-Orchid Mantrap",
  "tier": "elite",
  "tr": 5,
  "budget": 5,
  "size": "Large",
  "type": "Plant",
  "alignment": "Neutral",
  "av": 70,
  "ac": 20,
  "hp": 67,
  "hpDice": null,
  "speeds": {
   "walk": 2
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 22,
   "fin": 11,
   "fort": 22,
   "int": 11,
   "wits": 12,
   "cha": 11
  },
  "saves": {
   "mind": 4,
   "body": 9,
   "evasion": 3
  },
  "skills": {
   "Sneak": 2,
   "Allure": 2,
   "Overpower": 8,
   "Sense Environment": 3,
   "Knowledge (Nature)": 2
  },
  "maxTurns": 1,
  "resistances": {
   "Poison": 15
  },
  "vulnerabilities": [
   "Fire"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Snap-Pod Jaws",
    "ap": 3,
    "isSpell": false,
    "atkMod": 14,
    "dice": "1d10+9",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked",
     "Deadly I"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Corrosive"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Sweet Nectar Lure",
    "ap": 2,
    "oncePerRound": true,
    "dc": 19,
    "save": "Resistance (Mind)",
    "text": "Emits hypnotic pollen in a 6 m radius; creatures must save (DC 19 Resistance (Mind)) or be pulled 3 m toward the Mantrap."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Blood-Orchid Mantrap 8x.png"
 },
 {
  "id": "blooded-consort",
  "name": "Blooded Consort",
  "tier": "elite",
  "tr": 10,
  "budget": 10,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 40,
  "ac": 32,
  "hp": 164,
  "hpDice": "10d10+109",
  "speeds": {
   "walk": 9
  },
  "senses": "Dark Sight",
  "languages": "Universal, Elven",
  "stats": {
   "str": 8,
   "fin": 34,
   "fort": 16,
   "int": 10,
   "wits": 14,
   "cha": 38
  },
  "saves": {
   "mind": 8,
   "body": 9,
   "evasion": 18
  },
  "skills": {
   "Allure": 19,
   "Persuasion": 18,
   "Deception": 18
  },
  "maxTurns": 1,
  "resistances": {
   "Necrotic": 5,
   "Cold": 5
  },
  "vulnerabilities": [],
  "immunities": [
   "Poison"
  ],
  "condImmunities": [
   "Bleeding",
   "Charmed",
   "Poisoned"
  ],
  "attacks": [
   {
    "name": "Stiletto",
    "ap": 3,
    "isSpell": false,
    "atkMod": 28,
    "dice": "1d8+18",
    "dmgType": "piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Hidden",
     "Deadly I. . The attack and damage below include it"
    ],
    "magicBonus": 5,
    "magicTraits": [
     "Venomous (+1d8 poison)",
     "Vampiric"
    ],
    "note": ""
   },
   {
    "name": "Lover's Bite",
    "ap": 3,
    "isSpell": false,
    "atkMod": 23,
    "dice": "1d6+13",
    "dmgType": "piercing",
    "extra": [
     {
      "dice": "3d6",
      "type": "necrotic"
     }
    ],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Beguiling Gaze",
    "ap": 3,
    "oncePerRound": false,
    "dc": 30,
    "save": "Resistance (Mind)",
    "text": ", 10 meters Save: one creature makes a DC 30 Resistance (Mind) save. Failure: Charmed by the consort for 1 minute. It repeats the save at the end of each of its turns and each time it takes damage. Success: immune to this consort's gaze for 1 hour."
   }
  ],
  "abilities": [
   {
    "name": "Cherished Shield",
    "isReaction": false,
    "text": "As a reaction when an attack hits the consort, a creature it has Charmed within 1 meter takes the hit instead."
   },
   {
    "name": "Holy Weakness",
    "isReaction": false,
    "text": "Holy damage hits its Health directly. In direct sunlight it can't regain Health."
   }
  ],
  "spells": {
   "mana": 58,
   "atk": 25,
   "dc": 30,
   "list": [
    "Minor (5 Mana): Calm",
    "Charm",
    "Hypnosis",
    "Adept (10 Mana): Cowardice",
    "Marionette Strings"
   ]
  },
  "maneuvers": null,
  "lore": "The court vampires of the Dracul. Consorts visit the villages near the forest dressed as nobles, promising youth and a seat at Morgana's table. The ones who say yes are rarely seen again. The ones who say no are visited a second time.",
  "sprite": "assets/tokens/Blooded Consort 8x.png"
 },
 {
  "id": "blooded-hemomancer",
  "name": "Blooded Hemomancer",
  "tier": "elite",
  "tr": 12,
  "budget": 12,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 170,
  "ac": 24,
  "hp": 221,
  "hpDice": "12d10+155",
  "speeds": {
   "walk": 7
  },
  "senses": "Dark Sight",
  "languages": "Universal, Elven, Goblin",
  "stats": {
   "str": 8,
   "fin": 14,
   "fort": 18,
   "int": 42,
   "wits": 16,
   "cha": 36
  },
  "saves": {
   "mind": 10,
   "body": 11,
   "evasion": 9
  },
  "skills": {
   "Knowledge (Arcane)": 23,
   "Persuasion": 20
  },
  "maxTurns": 1,
  "resistances": {
   "Necrotic": 10,
   "Cold": 10
  },
  "vulnerabilities": [],
  "immunities": [
   "Poison"
  ],
  "condImmunities": [
   "Bleeding",
   "Charmed",
   "Poisoned"
  ],
  "attacks": [
   {
    "name": "Blood Bolt",
    "ap": 3,
    "isSpell": false,
    "atkMod": 29,
    "dice": "2d10+17",
    "dmgType": "necrotic",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Crimson Lance",
    "ap": 4,
    "oncePerRound": false,
    "dc": 33,
    "save": "Resistance (Body)",
    "text": ", 20 meters Save: one creature makes a DC 33 Resistance (Body) save. Failure: 6d10 necrotic damage and Bleeding. Success: half damage, no bleeding."
   },
   {
    "name": "Boil Blood",
    "ap": 4,
    "oncePerRound": false,
    "dc": 33,
    "save": "Resistance (Body)",
    "text": ", 20 meters Save: each creature in a 5 meter radius makes a DC 33 Resistance (Body) save. Failure: 5d8 fire damage. A Bleeding creature takes an extra 2d8. Success: half damage."
   }
  ],
  "abilities": [
   {
    "name": "Blood Shield",
    "isReaction": false,
    "text": "As a reaction when an attack would hit it, the Hemomancer spends 10 Health to gain +5 AC against that attack."
   },
   {
    "name": "Holy Weakness",
    "isReaction": false,
    "text": "Holy damage hits its Health directly. In direct sunlight it can't regain Health."
   }
  ],
  "spells": {
   "mana": 66,
   "atk": 29,
   "dc": 33,
   "list": [
    "Minor (5 Mana): Curse",
    "Sever Life",
    "Adept (10 Mana): Grave Chill",
    "Mark of the Pit",
    "Umbral Tether"
   ]
  },
  "maneuvers": null,
  "lore": "Blooded mages like Ester who study blood as a school of its own. Hemomancers run the rituals at the Crimson Font and teach the young mages. In a fight they open wounds first and boil them second.",
  "sprite": "assets/tokens/Blooded Hemomancer 8x.png"
 },
 {
  "id": "blooded-huntmaster",
  "name": "Blooded Huntmaster",
  "tier": "elite",
  "tr": 11,
  "budget": 11,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Lawful Evil",
  "av": 50,
  "ac": 35,
  "hp": 192,
  "hpDice": "11d10+132",
  "speeds": {
   "walk": 9
  },
  "senses": "Dark Sight",
  "languages": "Universal",
  "stats": {
   "str": 16,
   "fin": 39,
   "fort": 18,
   "int": 8,
   "wits": 35,
   "cha": 11
  },
  "saves": {
   "mind": 18,
   "body": 10,
   "evasion": 20
  },
  "skills": {
   "Survival": 17,
   "Animal Handling": 5,
   "Sense Environment": 16
  },
  "maxTurns": 1,
  "resistances": {
   "Necrotic": 5,
   "Cold": 5
  },
  "vulnerabilities": [],
  "immunities": [
   "Poison"
  ],
  "condImmunities": [
   "Bleeding",
   "Charmed",
   "Poisoned"
  ],
  "attacks": [
   {
    "name": "Heavy Crossbow",
    "ap": 3,
    "isSpell": false,
    "atkMod": 33,
    "dice": "1d10+20",
    "dmgType": "piercing",
    "extra": [],
    "range": 30,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Reload",
     "Ranged (Finesse) (30)",
     "Heavy",
     "Piercing. . The attack and damage below include it",
     "plus +2 attack from Accuracy"
    ],
    "magicBonus": 5,
    "magicTraits": [
     "Homing",
     "Accuracy II (+2 attack)"
    ],
    "note": ""
   },
   {
    "name": "Hunting Spear",
    "ap": 3,
    "isSpell": false,
    "atkMod": 26,
    "dice": "1d8+15",
    "dmgType": "piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Mark the Prey",
    "ap": 2,
    "oncePerRound": false,
    "dc": null,
    "save": null,
    "text": ", 30 meters For 1 minute, the Huntmaster and every Crimson Hound deal an extra 1d8 damage to one creature and always know where it is."
   },
   {
    "name": "Loose the Hounds",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "One Crimson Hound within 30 meters takes a 3 AP action outside its turn. Once per round."
   }
  ],
  "abilities": [
   {
    "name": "Blood Trail",
    "isReaction": false,
    "text": "The Huntmaster knows the location of any creature it hit in the last hour, out to 1 kilometer."
   },
   {
    "name": "Holy Weakness",
    "isReaction": false,
    "text": "Holy damage hits its Health directly. In direct sunlight it can't regain Health."
   }
  ],
  "spells": null,
  "maneuvers": {
   "stamina": 61,
   "atk": 26,
   "dc": 30,
   "list": [
    "Barbed Arrow",
    "Tripping Strike"
   ]
  },
  "lore": "Huntmasters run the kennels and lead the hunts when a captive escapes the forest. They usually travel with two Crimson Hounds and never come in close until the prey is bleeding.",
  "sprite": "assets/tokens/Blooded Huntmaster 8x.png"
 },
 {
  "id": "blooded-mistwalker",
  "name": "Blooded Mistwalker",
  "tier": "elite",
  "tr": 11,
  "budget": 11,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 50,
  "ac": 35,
  "hp": 192,
  "hpDice": "11d10+132",
  "speeds": {
   "walk": 9
  },
  "senses": "Dark Sight",
  "languages": "Universal",
  "stats": {
   "str": 11,
   "fin": 39,
   "fort": 18,
   "int": 8,
   "wits": 16,
   "cha": 35
  },
  "saves": {
   "mind": 9,
   "body": 10,
   "evasion": 20
  },
  "skills": {
   "Sneak": 21,
   "Deception": 18
  },
  "maxTurns": 1,
  "resistances": {
   "Necrotic": 5,
   "Cold": 5
  },
  "vulnerabilities": [],
  "immunities": [
   "Poison"
  ],
  "condImmunities": [
   "Bleeding",
   "Charmed",
   "Poisoned"
  ],
  "attacks": [
   {
    "name": "Rapier",
    "ap": 3,
    "isSpell": false,
    "atkMod": 32,
    "dice": "1d6+20",
    "dmgType": "piercing",
    "extra": [
     {
      "dice": "1d6",
      "type": "cold"
     }
    ],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Deadly I. . The attack and damage below include it",
     "plus +1 attack from Accuracy"
    ],
    "magicBonus": 5,
    "magicTraits": [
     "Phasing",
     "Shadow",
     "Accuracy I (+1 attack)"
    ],
    "note": ""
   },
   {
    "name": "Strike from the Fog",
    "ap": 3,
    "isSpell": false,
    "atkMod": 31,
    "dice": "1d6+15",
    "dmgType": "piercing",
    "extra": [
     {
      "dice": "1d6",
      "type": "cold"
     },
     {
      "dice": "2d6",
      "type": "necrotic"
     }
    ],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Mist Form",
    "ap": 2,
    "oncePerRound": false,
    "dc": null,
    "save": null,
    "text": "Until the start of its next turn, the Mistwalker becomes mist. It gains Fly 9, passes through any gap a coin fits through, takes half damage from physical attacks, and can't attack."
   },
   {
    "name": "Choking Mist",
    "ap": 4,
    "oncePerRound": true,
    "dc": 30,
    "save": "Resistance (Body)",
    "text": ", once per round Save: each creature within 5 meters makes a DC 30 Resistance (Body) save. Failure: 4d6 cold damage, and it can't speak until the end of its next turn, so it can't use spells that need Words of Power. Success: half damage and can speak."
   }
  ],
  "abilities": [
   {
    "name": "Fog Bound",
    "isReaction": false,
    "text": "In fog or mist, the Mistwalker is Invisible to creatures more than 5 meters away."
   },
   {
    "name": "Holy Weakness",
    "isReaction": false,
    "text": "Holy damage hits its Health directly. In direct sunlight it can't regain Health."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "Blooded who mastered the mist form so fully they barely leave it. Mistwalkers carry messages between the manors and silence anyone who learns too much. A cold fog rolling in on a still night is often the only warning.",
  "sprite": "assets/tokens/Blooded Mistwalker 8x.png"
 },
 {
  "id": "blooded-warden",
  "name": "Blooded Warden",
  "tier": "elite",
  "tr": 12,
  "budget": 12,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Lawful Evil",
  "av": 170,
  "ac": 38,
  "hp": 233,
  "hpDice": "12d10+167",
  "speeds": {
   "walk": 7
  },
  "senses": "Dark Sight",
  "languages": "Universal",
  "stats": {
   "str": 40,
   "fin": 18,
   "fort": 42,
   "int": 8,
   "wits": 16,
   "cha": 10
  },
  "saves": {
   "mind": 10,
   "body": 23,
   "evasion": 11
  },
  "skills": {
   "Overpower": 22,
   "Intimidate (Str)": 22
  },
  "maxTurns": 1,
  "resistances": {
   "Necrotic": 10,
   "Cold": 10
  },
  "vulnerabilities": [],
  "immunities": [
   "Poison"
  ],
  "condImmunities": [
   "Bleeding",
   "Charmed",
   "Poisoned"
  ],
  "attacks": [
   {
    "name": "Blood Halberd",
    "ap": 3,
    "isSpell": false,
    "atkMod": 34,
    "dice": "2d10+22",
    "dmgType": "slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Heavy",
     "Deadly I",
     "Reach II",
     "Skilled. . The attack and damage below include it"
    ],
    "magicBonus": 6,
    "magicTraits": [
     "Unholy (ignores 5 resistance",
     "+4d4 vs good-aligned creatures)",
     "Life Draining",
     "Shattering"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Sweep",
    "ap": 4,
    "oncePerRound": false,
    "dc": 32,
    "save": "Evasion",
    "text": "Save: each creature within 2 meters makes a DC 32 Evasion save. Failure: 3d10+16 slashing damage and Knocked Down. Success: half damage, stays standing."
   }
  ],
  "abilities": [
   {
    "name": "Hold the Line",
    "isReaction": false,
    "text": "As a reaction when a creature moves within the Warden's reach, the Warden makes a Blood Halberd attack against it. On a hit, the creature's speed becomes 0 until the end of its turn."
   },
   {
    "name": "Sanguine Aegis",
    "isReaction": false,
    "text": "Once per round, the Warden spends 15 Health to gain 30 Physical Armor until the start of its next turn."
   },
   {
    "name": "Warden's Oath",
    "isReaction": false,
    "text": "Allies within 2 meters of the Warden gain +2 AC."
   },
   {
    "name": "Holy Weakness",
    "isReaction": false,
    "text": "Holy damage hits its Health directly. In direct sunlight it can't regain Health."
   }
  ],
  "spells": null,
  "maneuvers": {
   "stamina": 66,
   "atk": 29,
   "dc": 33,
   "list": [
    "Tripping Strike",
    "Iron Body"
   ]
  },
  "lore": "Wardens guard the manor gates, the blood cellars, and the Crimson Font. They take oaths to one Elder and keep them for centuries. A Warden will stand in a doorway until it is destroyed.",
  "sprite": "assets/tokens/Blooded Warden 8x.png"
 },
 {
  "id": "bog-crown-bunyip",
  "name": "Bog-Crown Bunyip",
  "tier": "elite",
  "tr": 6,
  "budget": 6,
  "size": "Large",
  "type": "Cryptid",
  "alignment": "Neutral Evil",
  "av": 60,
  "ac": 21,
  "hp": 78,
  "hpDice": null,
  "speeds": {
   "walk": 4,
   "swim": 7
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 27,
   "fin": 12,
   "fort": 20,
   "int": 12,
   "wits": 13,
   "cha": 12
  },
  "saves": {
   "mind": 5,
   "body": 9,
   "evasion": 5
  },
  "skills": {
   "Sneak": 3,
   "Overpower": 10,
   "Intimidate (Str)": 10,
   "Sense Environment": 3,
   "Survival": 3,
   "Endurance": 7
  },
  "maxTurns": 1,
  "resistances": {
   "Slashing": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Tusked Maw",
    "ap": 3,
    "isSpell": false,
    "atkMod": 18,
    "dice": "1d10+12",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked",
     "Deadly I"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Forceful"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Booming Bellow",
    "ap": 2,
    "oncePerRound": true,
    "dc": 19,
    "save": "Resistance (Body)",
    "text": "Creatures within 8 m must save (DC 19 Resistance (Body)) or become Deaf until the end of their next turn."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Bog-Crown Bunyip 8x.png"
 },
 {
  "id": "bog-lurker-hydra",
  "name": "Bog-Lurker Hydra",
  "tier": "solo",
  "tr": 10,
  "budget": 20,
  "size": "Giant",
  "type": "Magical Beast",
  "alignment": "Neutral",
  "av": 140,
  "ac": 33,
  "hp": 184,
  "hpDice": null,
  "speeds": {
   "walk": 5,
   "swim": 6
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 40,
   "fin": 17,
   "fort": 37,
   "int": 17,
   "wits": 20,
   "cha": 17
  },
  "saves": {
   "mind": 11,
   "body": 19,
   "evasion": 9
  },
  "skills": {
   "Overpower": 17,
   "Endurance": 15,
   "Sense Environment": 7,
   "Intimidate (Str)": 17,
   "Survival": 7,
   "Traverse (Str)": 17,
   "Balance": 5,
   "Knowledge (Nature)": 5,
   "Heavy Object Interaction": 17,
   "Intuition": 7
  },
  "maxTurns": 2,
  "resistances": {
   "Poison": 15,
   "Cold": 10
  },
  "vulnerabilities": [
   "Fire"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Multi-Headed Snap",
    "ap": 3,
    "isSpell": false,
    "atkMod": 36,
    "dice": "2d8+26",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Cleave",
     "Hooked"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Corrosive",
     "Vampiric",
     "Shattering",
     "Enchanted II"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Regrowing Heads",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Regains 15 Health at the start of its turn unless it took Fire damage since its last turn."
   },
   {
    "name": "Acidic Deluge",
    "ap": 4,
    "oncePerRound": true,
    "dc": 29,
    "save": "Evasion",
    "text": "All heads exhale acid in a 6 m cone; creatures take 4d8 Poison damage and lose 10 Physical Armor (save (DC 29 Evasion) for half)."
   }
  ],
  "abilities": [
   {
    "name": "Many Heads",
    "isReaction": false,
    "text": "The hydra starts with five heads. Each head lost reduces the damage of Multi-Headed Snap by 4. A head is lost when a single hit deals 25 or more damage to it."
   },
   {
    "name": "Swamp Hide",
    "isReaction": false,
    "text": "While in water or mud, the hydra has +2 AC and attacks against it from range have disadvantage."
   },
   {
    "name": "Second Phase",
    "isReaction": false,
    "text": "At half Health every remaining head screams. Each creature within 10 meters makes a DC 29 Resistance (Mind) save or is [[Fearful]] for 1 minute."
   },
   {
    "name": "Snap Back",
    "isReaction": true,
    "text": "When a creature moves within 3 meters, one head makes a Multi-Headed Snap attack against it that deals half damage."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "The hydra of the fens grows a new head for every season it survives. Hunters measure its age by counting necks, and the oldest have nine.",
  "sprite": "assets/tokens/Bog-Lurker Hydra 8x.png"
 },
 {
  "id": "bog-mist-kelpie",
  "name": "Bog-Mist Kelpie",
  "tier": "elite",
  "tr": 5,
  "budget": 5,
  "size": "Large",
  "type": "Cryptid",
  "alignment": "Neutral Evil",
  "av": 20,
  "ac": 15,
  "hp": 57,
  "hpDice": null,
  "speeds": {
   "walk": 8,
   "swim": 8
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 22,
   "fin": 11,
   "fort": 12,
   "int": 11,
   "wits": 12,
   "cha": 21
  },
  "saves": {
   "mind": 4,
   "body": 4,
   "evasion": 3
  },
  "skills": {
   "Deception": 7,
   "Allure": 7,
   "Overpower": 8,
   "Sneak": 2,
   "Traverse (Str)": 8
  },
  "maxTurns": 1,
  "resistances": {
   "Cold": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Adhesive Hooves",
    "ap": 3,
    "isSpell": false,
    "atkMod": 14,
    "dice": "1d8+9",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked",
     "Deadly I"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Shadow",
     "Guiding"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Siren Bridle",
    "ap": 2,
    "oncePerRound": true,
    "dc": 18,
    "save": "Resistance (Mind)",
    "text": "Target within 8 m must save (DC 18 Resistance (Mind)) or move 4 m toward the Kelpie to touch its mane."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Bog-Mist Kelpie 8x.png"
 },
 {
  "id": "bone-colossus",
  "name": "Bone Colossus",
  "tier": "elite",
  "tr": 17,
  "budget": 17,
  "size": "Giant",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 230,
  "ac": 41,
  "hp": 431,
  "hpDice": "17d12+321",
  "speeds": {
   "walk": 8
  },
  "senses": "Dark Sight",
  "languages": "Understands Universal, speaks none",
  "stats": {
   "str": 61,
   "fin": 8,
   "fort": 55,
   "int": 8,
   "wits": 22,
   "cha": 23
  },
  "saves": {
   "mind": 15,
   "body": 31,
   "evasion": 8
  },
  "skills": {
   "Overpower": 32,
   "Intimidate (Str)": 32,
   "Sense Environment": 12
  },
  "maxTurns": 1,
  "resistances": {
   "Piercing": 15,
   "Slashing": 10,
   "Necrotic": 15,
   "Cold": 10
  },
  "vulnerabilities": [],
  "immunities": [
   "Poison"
  ],
  "condImmunities": [
   "Bleeding",
   "Charmed",
   "Fearful",
   "Poisoned",
   "Tired"
  ],
  "attacks": [
   {
    "name": "Spine Flail",
    "ap": 3,
    "isSpell": false,
    "atkMod": 51,
    "dice": "2d12+34",
    "dmgType": "bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 1,
    "traits": [
     "Reach",
     "Cleave",
     "Heavy. . The attack and damage below include it"
    ],
    "magicBonus": 8,
    "magicTraits": [
     "Vorpal (ignores resistance and immunity to physical damage)",
     "Shattering",
     "Entropic"
    ],
    "note": ""
   },
   {
    "name": "Grasping Claw",
    "ap": 3,
    "isSpell": false,
    "atkMod": 43,
    "dice": "2d8+26",
    "dmgType": "slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Sweeping Spine",
    "ap": 4,
    "oncePerRound": false,
    "dc": 44,
    "save": "Evasion",
    "text": "Save: each creature within 3 meters makes a DC 44 Evasion save. Failure: 6d10+26 bludgeoning damage and Knocked Down. Success: half damage, stays standing."
   },
   {
    "name": "Chorus of the Dead",
    "ap": 3,
    "oncePerRound": true,
    "dc": 25,
    "save": "Resistance (Mind)",
    "text": ", once per round The skulls on its shoulders scream with the voices of the soldiers they belonged to. Save: each creature within 15 meters makes a DC 25 Resistance (Mind) save. Failure: Fearful for 1 minute. A creature already Fearful becomes Hopeless instead. Success: immune to the Chorus for 1 hour."
   }
  ],
  "abilities": [
   {
    "name": "Ossuary",
    "isReaction": false,
    "text": "When a creature dies within 15 meters, the colossus pulls its bones into its body and regains 25 Health."
   },
   {
    "name": "Collapse and Reform",
    "isReaction": false,
    "text": "The first time the colossus drops to 0 Health, it falls into a pile of bones. At the end of its next turn it rises with 60 Health. A creature stops this by spending 4 AP next to the pile to scatter the skull cluster, or by dealing holy damage to the pile."
   },
   {
    "name": "Siege Body",
    "isReaction": false,
    "text": "It deals double damage to objects and structures."
   },
   {
    "name": "Brittle Bones",
    "isReaction": false,
    "text": "Bludgeoning damage ignores its resistances. Holy damage hits its Health directly."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "The Undying Legions build colossi from old battlefields. Every bone in its body belonged to a soldier, and the skulls on its shoulders still remember their names. Colossi march at the front of the Legions and guard their dead in the long war against the Dracul.",
  "sprite": "assets/tokens/Bone Colossus 8x.png"
 },
 {
  "id": "bramble-boar",
  "name": "Bramble Boar",
  "tier": "minion",
  "tr": 2,
  "budget": 1,
  "size": "Medium",
  "type": "Beast",
  "alignment": "Neutral",
  "av": 10,
  "ac": 12,
  "hp": 8,
  "hpDice": null,
  "speeds": {
   "walk": 6
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 13,
   "fin": 9,
   "fort": 11,
   "int": 9,
   "wits": 9,
   "cha": 9
  },
  "saves": {
   "mind": 1,
   "body": 2,
   "evasion": 1
  },
  "skills": {
   "Overpower": 3,
   "Endurance": 2
  },
  "maxTurns": 1,
  "resistances": {
   "Piercing": 5
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Tusk Gore",
    "ap": 3,
    "isSpell": false,
    "atkMod": 4,
    "dice": "1d6+1",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly I"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Momentum Charge",
    "isReaction": false,
    "text": "Deals +2 damage if it moved at least 3 meters before attacking this turn."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Bramble Boar 8x.png"
 },
 {
  "id": "bramble-thornling",
  "name": "Bramble Thornling",
  "tier": "minion",
  "tr": 1,
  "budget": 0.5,
  "size": "Small",
  "type": "Plant",
  "alignment": "Neutral",
  "av": 10,
  "ac": 13,
  "hp": 3,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 8,
   "fin": 12,
   "fort": 10,
   "int": 8,
   "wits": 9,
   "cha": 8
  },
  "saves": {
   "mind": 0,
   "body": 1,
   "evasion": 2
  },
  "skills": {
   "Sneak": 3
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [
   "Fire"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Thorn Lash",
    "ap": 3,
    "isSpell": false,
    "atkMod": 3,
    "dice": "1d4+1",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 1,
    "traits": [
     "Reach I"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Snagging Roots",
    "isReaction": false,
    "text": "Targets hit lose 1 m of movement until the end of their next turn."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Bramble Thornling 8x.png"
 },
 {
  "id": "brass-gear-artillery-walker",
  "name": "Brass-Gear Artillery Walker",
  "tier": "elite",
  "tr": 8,
  "budget": 8,
  "size": "Large",
  "type": "Golem",
  "alignment": "Neutral",
  "av": 80,
  "ac": 27,
  "hp": 115,
  "hpDice": null,
  "speeds": {
   "walk": 4
  },
  "senses": "Normal Vision",
  "languages": "Understands creator's language",
  "stats": {
   "str": 17,
   "fin": 28,
   "fort": 14,
   "int": 24,
   "wits": 14,
   "cha": 13
  },
  "saves": {
   "mind": 7,
   "body": 7,
   "evasion": 14
  },
  "skills": {
   "Inspect Object": 4,
   "Sense Environment": 4,
   "Balance": 11,
   "Endurance": 4,
   "Knowledge (Arcane)": 9,
   "Overpower": 5,
   "Heavy Object Interaction": 5,
   "Teamwork": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 15,
   "Piercing": 10
  },
  "vulnerabilities": [
   "Air"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Musket",
    "ap": 3,
    "isSpell": false,
    "atkMod": 23,
    "dice": "2d8+14",
    "dmgType": "Piercing",
    "extra": [],
    "range": 20,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Reload",
     "Ranged (Finesse) (20)",
     "Two Handed",
     "Firearm",
     "Piercing",
     "Exotic",
     "Skilled"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Homing",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Mortar Barrage",
    "ap": 4,
    "oncePerRound": true,
    "dc": 22,
    "save": "Evasion",
    "text": "Lobs an explosive shell up to 25 m (4 m radius) for 3d10 Fire and Bludgeoning damage (save (DC 22 Evasion) for half)."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Brass-Gear Artillery Walker 8x.png"
 },
 {
  "id": "brenchisca-frost-guard",
  "name": "Brenchisca Frost-Guard",
  "tier": "elite",
  "tr": 6,
  "budget": 6,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Lawful Neutral",
  "av": 70,
  "ac": 22,
  "hp": 79,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 20,
   "fin": 12,
   "fort": 23,
   "int": 12,
   "wits": 13,
   "cha": 12
  },
  "saves": {
   "mind": 5,
   "body": 10,
   "evasion": 5
  },
  "skills": {
   "Endurance": 8,
   "Overpower": 7,
   "Heavy Object Interaction": 7,
   "Survival": 3,
   "Teamwork": 3,
   "Balance": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Cold": 15,
   "Slashing": 5
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "War Hammer",
    "ap": 3,
    "isSpell": false,
    "atkMod": 16,
    "dice": "1d8+9",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Piercing"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Freezing",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Shield Wall Bash",
    "ap": 2,
    "oncePerRound": true,
    "dc": 19,
    "save": "Resistance (Body)",
    "text": "Bashes an adjacent enemy; target makes a save (DC 19 Resistance (Body)) or is Shoved 2 m and Slowed."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": {
   "stamina": 35,
   "atk": 12,
   "dc": 19,
   "list": []
  },
  "lore": "",
  "sprite": "assets/tokens/Brenchisca Frost-Guard 8x.png"
 },
 {
  "id": "briar-faerie-trickster",
  "name": "Briar Faerie Trickster",
  "tier": "minion",
  "tr": 3,
  "budget": 1.5,
  "size": "Tiny",
  "type": "Spirit",
  "alignment": "Chaotic Neutral",
  "av": 10,
  "ac": 15,
  "hp": 11,
  "hpDice": null,
  "speeds": {
   "walk": 3,
   "fly": 8
  },
  "senses": "Normal Vision",
  "languages": "Sylvan, Universal",
  "stats": {
   "str": 9,
   "fin": 15,
   "fort": 10,
   "int": 9,
   "wits": 9,
   "cha": 13
  },
  "saves": {
   "mind": 1,
   "body": 2,
   "evasion": 4
  },
  "skills": {
   "Sneak": 4,
   "Deception": 3,
   "Sleight of Hand": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Magic": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Rapier",
    "ap": 3,
    "isSpell": false,
    "atkMod": 6,
    "dice": "1d6+1",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Deadly"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Fey Jink",
    "isReaction": false,
    "text": "Gains +2 AC against the first attack against it each round."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Briar Faerie Trickster 8x.png"
 },
 {
  "id": "briar-horned-jackalope",
  "name": "Briar-Horned Jackalope",
  "tier": "minion",
  "tr": 2,
  "budget": 1,
  "size": "Tiny",
  "type": "Cryptid",
  "alignment": "Neutral",
  "av": 0,
  "ac": 13,
  "hp": 6,
  "hpDice": null,
  "speeds": {
   "walk": 8
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 9,
   "fin": 13,
   "fort": 9,
   "int": 9,
   "wits": 9,
   "cha": 11
  },
  "saves": {
   "mind": 1,
   "body": 1,
   "evasion": 3
  },
  "skills": {
   "Sneak": 3,
   "Balance": 3
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Needle Antlers",
    "ap": 3,
    "isSpell": false,
    "atkMod": 4,
    "dice": "1d4+1",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly I"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Briar Hop",
    "isReaction": false,
    "text": "Ignores difficult terrain caused by undergrowth."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Briar-Horned Jackalope 8x.png"
 },
 {
  "id": "brimstone-hellhound",
  "name": "Brimstone Hellhound",
  "tier": "elite",
  "tr": 4,
  "budget": 4,
  "size": "Medium",
  "type": "Fiend",
  "alignment": "Chaotic Evil",
  "av": 40,
  "ac": 17,
  "hp": 44,
  "hpDice": null,
  "speeds": {
   "walk": 8
  },
  "senses": "Dark Sight 25 m",
  "languages": "Infernal, Universal",
  "stats": {
   "str": 19,
   "fin": 11,
   "fort": 16,
   "int": 11,
   "wits": 11,
   "cha": 10
  },
  "saves": {
   "mind": 3,
   "body": 6,
   "evasion": 3
  },
  "skills": {
   "Sense Environment": 2,
   "Overpower": 6,
   "Endurance": 5,
   "Intimidate (Str)": 6
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 15,
   "Unholy": 10
  },
  "vulnerabilities": [
   "Cold",
   "Holy"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Hellfire Bite",
    "ap": 3,
    "isSpell": false,
    "atkMod": 11,
    "dice": "1d8+7",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked",
     "Deadly I"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Flaming",
     "Shadow"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Cinder Breath",
    "ap": 4,
    "oncePerRound": true,
    "dc": 16,
    "save": "Evasion",
    "text": "Exhales a 4 m cone of hellfire; creatures take 3d6 Fire damage and become Burning (save (DC 16 Evasion) for half and no Burning)."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Brimstone Hellhound 8x.png"
 },
 {
  "id": "brimstone-knight",
  "name": "Brimstone Knight",
  "tier": "elite",
  "tr": 9,
  "budget": 9,
  "size": "Large",
  "type": "Fiend",
  "alignment": "Lawful Evil",
  "av": 90,
  "ac": 26,
  "hp": 144,
  "hpDice": null,
  "speeds": {
   "walk": 6
  },
  "senses": "Normal Vision",
  "languages": "Infernal, Universal",
  "stats": {
   "str": 34,
   "fin": 14,
   "fort": 26,
   "int": 14,
   "wits": 15,
   "cha": 14
  },
  "saves": {
   "mind": 7,
   "body": 13,
   "evasion": 7
  },
  "skills": {
   "Overpower": 14,
   "Intimidate (Str)": 14,
   "Endurance": 10,
   "Knowledge (Demonic)": 4,
   "Teamwork": 4,
   "Balance": 4,
   "Heavy Object Interaction": 14,
   "Sense Environment": 4,
   "Traverse (Str)": 14
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 20,
   "Unholy": 15,
   "Slashing": 10
  },
  "vulnerabilities": [
   "Holy"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Halberd",
    "ap": 3,
    "isSpell": false,
    "atkMod": 27,
    "dice": "1d10+17",
    "dmgType": "Slashing",
    "extra": [],
    "range": 2,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Heavy",
     "Deadly I",
     "Reach II",
     "Skilled"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Unholy",
     "Flaming",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Hellfire Cleave",
    "ap": 4,
    "oncePerRound": true,
    "dc": 27,
    "save": "Evasion",
    "text": "Sweeps a 4 m arc of fire; creatures take 3d10 Fire damage and become Burning (save (DC 27 Evasion) for half and no Burning)."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": {
   "stamina": 52,
   "atk": 22,
   "dc": 27,
   "list": []
  },
  "lore": "",
  "sprite": "assets/tokens/Brimstone Knight 8x.png"
 },
 {
  "id": "canopy-silk-widow",
  "name": "Canopy Silk-Widow",
  "tier": "elite",
  "tr": 3,
  "budget": 3,
  "size": "Medium",
  "type": "Beast",
  "alignment": "Neutral",
  "av": 10,
  "ac": 16,
  "hp": 25,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "climb": 6
  },
  "senses": "Tremorsense 10 m",
  "languages": "None",
  "stats": {
   "str": 10,
   "fin": 17,
   "fort": 10,
   "int": 10,
   "wits": 14,
   "cha": 10
  },
  "saves": {
   "mind": 4,
   "body": 2,
   "evasion": 5
  },
  "skills": {
   "Sneak": 5,
   "Traverse (Fin)": 5,
   "Sense Environment": 4
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Venom Fangs",
    "ap": 3,
    "isSpell": false,
    "atkMod": 8,
    "dice": "1d6+5",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Deadly I"
    ],
    "magicBonus": 1,
    "magicTraits": [
     "Venomous"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Web Snare",
    "ap": 2,
    "oncePerRound": true,
    "dc": 15,
    "save": "Evasion",
    "text": "Fires sticky webbing up to 10 m. Target makes a save (DC 15 Evasion) or becomes Pinned until it spends 2 AP to break free."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Canopy Silk-Widow 8x.png"
 },
 {
  "id": "canyon-sabre-cat",
  "name": "Canyon Sabre-Cat",
  "tier": "elite",
  "tr": 6,
  "budget": 6,
  "size": "Large",
  "type": "Beast",
  "alignment": "Neutral",
  "av": 20,
  "ac": 22,
  "hp": 74,
  "hpDice": null,
  "speeds": {
   "walk": 9,
   "climb": 5
  },
  "senses": "Dark Sight 15 m",
  "languages": "None",
  "stats": {
   "str": 24,
   "fin": 23,
   "fort": 13,
   "int": 12,
   "wits": 13,
   "cha": 11
  },
  "saves": {
   "mind": 5,
   "body": 5,
   "evasion": 10
  },
  "skills": {
   "Sneak": 8,
   "Traverse (Fin)": 8,
   "Sense Environment": 3,
   "Overpower": 9,
   "Balance": 8,
   "Survival": 3
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Sabre Fangs",
    "ap": 3,
    "isSpell": false,
    "atkMod": 19,
    "dice": "1d10+11",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly II",
     "Hooked"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Accuracy II",
     "Shadow"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Pounce",
    "ap": 4,
    "oncePerRound": true,
    "dc": 21,
    "save": "Evasion",
    "text": "Leaps up to 6 m and strikes; target makes a save (DC 21 Evasion) or is Knocked Down and takes 3d8 Slashing damage (half on save)."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Canyon Sabre-Cat 8x.png"
 },
 {
  "id": "carrion-bloom-corpse-flower",
  "name": "Carrion-Bloom Corpse-Flower",
  "tier": "elite",
  "tr": 8,
  "budget": 8,
  "size": "Large",
  "type": "Plant",
  "alignment": "Neutral",
  "av": 100,
  "ac": 26,
  "hp": 130,
  "hpDice": null,
  "speeds": {
   "walk": 2
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 17,
   "fin": 13,
   "fort": 29,
   "int": 13,
   "wits": 25,
   "cha": 13
  },
  "saves": {
   "mind": 12,
   "body": 14,
   "evasion": 6
  },
  "skills": {
   "Endurance": 11,
   "Sense Environment": 9,
   "Knowledge (Nature)": 3,
   "Intimidate (Str)": 5,
   "Overpower": 5,
   "Survival": 9,
   "Sneak": 3,
   "Balance": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Poison": 20,
   "Necrotic": 15
  },
  "vulnerabilities": [
   "Fire"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Rotting Tendril",
    "ap": 3,
    "isSpell": false,
    "atkMod": 16,
    "dice": "1d10+8",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Cleave"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Corrosive",
     "Life Draining"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Putrid Stench",
    "ap": 4,
    "oncePerRound": true,
    "dc": 24,
    "save": "Resistance (Body)",
    "text": "All living creatures within 5 m take 3d8 Poison damage and become Nauseated (save (DC 24 Resistance (Body)) for half and no Nauseated)."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Carrion-Bloom Corpse-Flower 8x.png"
 },
 {
  "id": "cecylla-river-lung",
  "name": "Cecylla River-Lung",
  "tier": "elite",
  "tr": 9,
  "budget": 9,
  "size": "Large",
  "type": "Draconid",
  "alignment": "Lawful Neutral",
  "av": 30,
  "ac": 20,
  "hp": 138,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 10,
   "swim": 10
  },
  "senses": "Normal Vision",
  "languages": "Draconic, Universal",
  "stats": {
   "str": 18,
   "fin": 14,
   "fort": 15,
   "int": 14,
   "wits": 30,
   "cha": 26
  },
  "saves": {
   "mind": 15,
   "body": 7,
   "evasion": 7
  },
  "skills": {
   "Knowledge (Nature)": 4,
   "Knowledge (Spiritual)": 4,
   "Persuasion": 10,
   "Sense Environment": 12,
   "Intuition": 12,
   "Traverse (Fin)": 4,
   "Survival": 12,
   "Endurance": 4,
   "Teamwork": 10
  },
  "maxTurns": 1,
  "resistances": {
   "Cold": 20,
   "Air": 15
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Jade Claw",
    "ap": 3,
    "isSpell": false,
    "atkMod": 18,
    "dice": "1d10+9",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 1,
    "traits": [
     "Reach I",
     "Deadly I"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Harmony",
     "Guiding"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Monsoon Breath",
    "ap": 4,
    "oncePerRound": true,
    "dc": 25,
    "save": "Resistance (Body)",
    "text": "Exhales a 6 m cone of storm rain; enemies take 4d6 Cold and Air damage and are Shoved 4 m (save (DC 25 Resistance (Body)) for half)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 48,
   "atk": 20,
   "dc": 25,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Cecylla River-Lung 8x.png"
 },
 {
  "id": "cecylla-stag-kami",
  "name": "Cecylla Stag-Kami",
  "tier": "solo",
  "tr": 12,
  "budget": 24,
  "size": "Large",
  "type": "Spirit",
  "alignment": "Neutral Good",
  "av": 70,
  "ac": 28,
  "hp": 235,
  "hpDice": null,
  "speeds": {
   "walk": 9,
   "fly": 9
  },
  "senses": "Normal Vision",
  "languages": "Sylvan, Universal",
  "stats": {
   "str": 23,
   "fin": 18,
   "fort": 22,
   "int": 18,
   "wits": 43,
   "cha": 38
  },
  "saves": {
   "mind": 23,
   "body": 13,
   "evasion": 11
  },
  "skills": {
   "Knowledge (Spiritual)": 6,
   "Knowledge (Nature)": 6,
   "Sense Environment": 18,
   "Intuition": 18,
   "Persuasion": 16,
   "Traverse (Fin)": 6,
   "Endurance": 8,
   "Overpower": 8,
   "Survival": 18,
   "Balance": 6,
   "Teamwork": 16,
   "Knowledge (History)": 6
  },
  "maxTurns": 2,
  "resistances": {
   "Magic": 20,
   "Poison": 20,
   "Holy": 15
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Sacred Antlers",
    "ap": 3,
    "isSpell": false,
    "atkMod": 31,
    "dice": "2d8+17",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Cleave",
     "Deadly I"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Harmony",
     "Holy",
     "Forceful",
     "Accuracy II"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Grove Awakening",
    "ap": 4,
    "oncePerRound": true,
    "dc": 33,
    "save": "Evasion",
    "text": "Calls spirit roots in a 6 m radius; enemies take 5d8 Earth damage and are Pinned (save (DC 33 Evasion) for half and no Pinned)."
   },
   {
    "name": "Spirit Sanctuary",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Restores 18 Health to all allies within 8 m."
   }
  ],
  "abilities": [
   {
    "name": "Sacred Grove",
    "isReaction": false,
    "text": "Within 20 meters of the Stag-Kami, allies regain 5 Health at the start of their turns and poison and disease are suppressed."
   },
   {
    "name": "Spirit Step",
    "isReaction": false,
    "text": "The Stag-Kami teleports up to 10 meters to any space touched by plants as part of its movement."
   },
   {
    "name": "Unbreakable Will",
    "isReaction": false,
    "text": "Once per round, when it fails a save, it succeeds instead."
   },
   {
    "name": "Antler Ward",
    "isReaction": true,
    "text": "When an ally within 10 meters is hit, the Stag-Kami lowers its antlers. The attack deals half damage."
   }
  ],
  "spells": {
   "mana": 67,
   "atk": 29,
   "dc": 33,
   "list": [
    "Minor: Verdant Pulse",
    "Rejuvenating Light",
    "Thorn Snare",
    "Adept: Bark of the Ancient",
    "Mercy's Touch",
    "Call of the Wild",
    "Major: Rebirth",
    "Heartwood Sanctum"
   ]
  },
  "maneuvers": null,
  "lore": "The Stag-Kami is a herald of Cecylla, goddess of the wild. It appears to hunters who take more than they need, and it gives them one chance to stop.",
  "sprite": "assets/tokens/Cecylla Stag-Kami 8x.png"
 },
 {
  "id": "cecylla-verdant-herald",
  "name": "Cecylla Verdant-Herald",
  "tier": "elite",
  "tr": 11,
  "budget": 11,
  "size": "Medium",
  "type": "Angel",
  "alignment": "Lawful Good",
  "av": 40,
  "ac": 22,
  "hp": 191,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 9
  },
  "senses": "Normal Vision",
  "languages": "Celestial, Universal",
  "stats": {
   "str": 15,
   "fin": 15,
   "fort": 17,
   "int": 15,
   "wits": 35,
   "cha": 30
  },
  "saves": {
   "mind": 18,
   "body": 9,
   "evasion": 8
  },
  "skills": {
   "Knowledge (Nature)": 4,
   "Knowledge (Divine)": 4,
   "Knowledge (Spiritual)": 4,
   "Persuasion": 12,
   "Sense Environment": 14,
   "Intuition": 14,
   "Survival": 14,
   "Endurance": 5,
   "Allure": 12,
   "Knowledge (Medical)": 4,
   "Teamwork": 12
  },
  "maxTurns": 1,
  "resistances": {
   "Holy": 20,
   "Poison": 15
  },
  "vulnerabilities": [
   "Unholy"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Heavy Bow",
    "ap": 3,
    "isSpell": false,
    "atkMod": 19,
    "dice": "1d10+8",
    "dmgType": "Piercing",
    "extra": [],
    "range": 30,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Ranged (30)",
     "Two Handed",
     "Skilled"
    ],
    "magicBonus": 5,
    "magicTraits": [
     "Holy",
     "Homing"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Briar Sanctuary",
    "ap": 4,
    "oncePerRound": true,
    "dc": 28,
    "save": "Evasion",
    "text": "Summons thorny vines in a 5 m radius within 20 m; enemies take 4d8 Piercing damage and are Pinned (save (DC 28 Evasion) for half and no Pinned)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 57,
   "atk": 24,
   "dc": 28,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Cecylla Verdant-Herald 8x.png"
 },
 {
  "id": "charnel-wraith",
  "name": "Charnel Wraith",
  "tier": "elite",
  "tr": 8,
  "budget": 8,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 30,
  "ac": 27,
  "hp": 107,
  "hpDice": null,
  "speeds": {
   "walk": 8,
   "fly": 8
  },
  "senses": "Dark Sight 30 m",
  "languages": "Universal",
  "stats": {
   "str": 13,
   "fin": 28,
   "fort": 14,
   "int": 13,
   "wits": 14,
   "cha": 24
  },
  "saves": {
   "mind": 7,
   "body": 7,
   "evasion": 14
  },
  "skills": {
   "Sneak": 11,
   "Intimidate (Cha)": 9,
   "Sense Environment": 4,
   "Traverse (Fin)": 11,
   "Knowledge (Demonic)": 3,
   "Intuition": 4,
   "Deception": 9,
   "Balance": 11
  },
  "maxTurns": 1,
  "resistances": {
   "Slashing": 15,
   "Cold": 15
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [
   "Poison",
   "Pinned",
   "Knocked Down"
  ],
  "attacks": [
   {
    "name": "Life Drain",
    "ap": 3,
    "isSpell": false,
    "atkMod": 22,
    "dice": "1d8+14",
    "dmgType": "Necrotic",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Piercing"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Vampiric"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Soul Chill",
    "ap": 4,
    "oncePerRound": true,
    "dc": 22,
    "save": "Resistance (Body)",
    "text": "Pulses dread cold in a 4 m radius; creatures take 3d10 Necrotic damage and become Tired (save (DC 22 Resistance (Body)) for half)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 40,
   "atk": 16,
   "dc": 22,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Charnel Wraith 8x.png"
 },
 {
  "id": "chittering-void-chorus",
  "name": "Chittering Void-Chorus",
  "tier": "elite",
  "tr": 9,
  "budget": 9,
  "size": "Large",
  "type": "Outsider",
  "alignment": "Chaotic Evil",
  "av": 30,
  "ac": 20,
  "hp": 138,
  "hpDice": null,
  "speeds": {
   "walk": 5,
   "fly": 7
  },
  "senses": "Normal Vision",
  "languages": "Void-Speech, Telepathy",
  "stats": {
   "str": 18,
   "fin": 14,
   "fort": 15,
   "int": 14,
   "wits": 26,
   "cha": 30
  },
  "saves": {
   "mind": 13,
   "body": 7,
   "evasion": 7
  },
  "skills": {
   "Intimidate (Cha)": 12,
   "Deception": 12,
   "Knowledge (Arcane)": 4,
   "Sense Environment": 10,
   "Intuition": 10,
   "Persuasion": 12,
   "Sneak": 4,
   "Allure": 12,
   "Balance": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Psychic": 25,
   "Magic": 15
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Discordant Lash",
    "ap": 3,
    "isSpell": false,
    "atkMod": 18,
    "dice": "1d10+9",
    "dmgType": "Psychic",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Cleave"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Mind Piercing"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Maddening Babble",
    "ap": 4,
    "oncePerRound": true,
    "dc": 25,
    "save": "Resistance (Mind)",
    "text": "All enemies within 8 m take 3d10 Psychic damage and become Nauseated (save (DC 25 Resistance (Mind)) for half and no Nauseated)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 48,
   "atk": 20,
   "dc": 25,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Chittering Void-Chorus 8x.png"
 },
 {
  "id": "choir-cherub",
  "name": "Choir Cherub",
  "tier": "minion",
  "tr": 4,
  "budget": 2,
  "size": "Small",
  "type": "Angel",
  "alignment": "Lawful Good",
  "av": 10,
  "ac": 13,
  "hp": 16,
  "hpDice": null,
  "speeds": {
   "walk": 3,
   "fly": 8
  },
  "senses": "Normal Vision",
  "languages": "Celestial, Universal",
  "stats": {
   "str": 10,
   "fin": 9,
   "fort": 10,
   "int": 9,
   "wits": 15,
   "cha": 17
  },
  "saves": {
   "mind": 5,
   "body": 3,
   "evasion": 2
  },
  "skills": {
   "Knowledge (Divine)": 1,
   "Persuasion": 5,
   "Sense Environment": 4,
   "Intuition": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Holy": 15
  },
  "vulnerabilities": [
   "Unholy"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Luminous Dart",
    "ap": 3,
    "isSpell": false,
    "atkMod": 8,
    "dice": "1d6+2",
    "dmgType": "Holy",
    "extra": [],
    "range": 15,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Ranged (15)"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Choir Harmony",
    "isReaction": false,
    "text": "Allies within 5 m gain +1 to Resistance (Mind) checks."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Choir Cherub 8x.png"
 },
 {
  "id": "chrono-moth",
  "name": "Chrono-Moth",
  "tier": "minion",
  "tr": 5,
  "budget": 2.5,
  "size": "Small",
  "type": "Magical Beast",
  "alignment": "Neutral",
  "av": 40,
  "ac": 18,
  "hp": 23,
  "hpDice": null,
  "speeds": {
   "walk": 2,
   "fly": 7
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 10,
   "fin": 19,
   "fort": 10,
   "int": 16,
   "wits": 10,
   "cha": 10
  },
  "saves": {
   "mind": 3,
   "body": 3,
   "evasion": 7
  },
  "skills": {
   "Sneak": 6,
   "Traverse (Fin)": 6,
   "Knowledge (Arcane)": 5,
   "Sense Environment": 2,
   "Intuition": 2
  },
  "maxTurns": 1,
  "resistances": {
   "Magic": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Temporal Dust",
    "ap": 3,
    "isSpell": false,
    "atkMod": 9,
    "dice": "1d6+2",
    "dmgType": "Magic",
    "extra": [],
    "range": 10,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Ranged (10)"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Stutter Wing",
    "isReaction": false,
    "text": "Whenever missed by a melee attack, shifts 1 m without provoking opportunity attacks."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Chrono-Moth 8x.png"
 },
 {
  "id": "cinder-imp",
  "name": "Cinder Imp",
  "tier": "minion",
  "tr": 2,
  "budget": 1,
  "size": "Tiny",
  "type": "Fiend",
  "alignment": "Chaotic Evil",
  "av": 0,
  "ac": 13,
  "hp": 6,
  "hpDice": null,
  "speeds": {
   "walk": 4,
   "fly": 7
  },
  "senses": "Normal Vision",
  "languages": "Infernal, Universal",
  "stats": {
   "str": 9,
   "fin": 13,
   "fort": 9,
   "int": 9,
   "wits": 9,
   "cha": 11
  },
  "saves": {
   "mind": 1,
   "body": 1,
   "evasion": 3
  },
  "skills": {
   "Sneak": 3,
   "Deception": 2
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 10
  },
  "vulnerabilities": [
   "Holy"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Barbed Stinger",
    "ap": 3,
    "isSpell": false,
    "atkMod": 4,
    "dice": "1d4+1",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Goading Cackle",
    "isReaction": false,
    "text": "Distracts an adjacent enemy, granting the next ally attack against it +1 to hit."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Cinder Imp 8x.png"
 },
 {
  "id": "cinder-ash-dust-devil",
  "name": "Cinder-Ash Dust Devil",
  "tier": "minion",
  "tr": 4,
  "budget": 2,
  "size": "Medium",
  "type": "Elemental",
  "alignment": "Neutral",
  "av": 10,
  "ac": 17,
  "hp": 18,
  "hpDice": null,
  "speeds": {
   "walk": 8,
   "fly": 8
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 14,
   "fin": 17,
   "fort": 10,
   "int": 10,
   "wits": 10,
   "cha": 9
  },
  "saves": {
   "mind": 3,
   "body": 3,
   "evasion": 6
  },
  "skills": {
   "Sneak": 5,
   "Traverse (Fin)": 5,
   "Balance": 5,
   "Sense Environment": 2
  },
  "maxTurns": 1,
  "resistances": {
   "Air": 10,
   "Fire": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Abrasive Gust",
    "ap": 3,
    "isSpell": false,
    "atkMod": 8,
    "dice": "1d6+2",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Cleave"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Ash Cloud",
    "isReaction": false,
    "text": "Attackers more than 3 m away take -2 to hit it."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Cinder-Ash Dust Devil 8x.png"
 },
 {
  "id": "cinder-hulk-bone-devil",
  "name": "Cinder-Hulk Bone-Devil",
  "tier": "elite",
  "tr": 11,
  "budget": 11,
  "size": "Large",
  "type": "Fiend",
  "alignment": "Lawful Evil",
  "av": 110,
  "ac": 22,
  "hp": 191,
  "hpDice": null,
  "speeds": {
   "walk": 7,
   "fly": 7
  },
  "senses": "Normal Vision",
  "languages": "Infernal, Universal",
  "stats": {
   "str": 38,
   "fin": 15,
   "fort": 17,
   "int": 30,
   "wits": 17,
   "cha": 14
  },
  "saves": {
   "mind": 9,
   "body": 9,
   "evasion": 8
  },
  "skills": {
   "Overpower": 16,
   "Knowledge (Demonic)": 12,
   "Intimidate (Str)": 16,
   "Endurance": 5,
   "Sense Environment": 5,
   "Intuition": 5,
   "Deception": 4,
   "Balance": 4,
   "Traverse (Str)": 16,
   "Teamwork": 4,
   "Heavy Object Interaction": 16
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 20,
   "Poison": 15,
   "Unholy": 15
  },
  "vulnerabilities": [
   "Holy"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Scorpion Sting",
    "ap": 3,
    "isSpell": false,
    "atkMod": 31,
    "dice": "1d10+20",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Deadly II"
    ],
    "magicBonus": 5,
    "magicTraits": [
     "Unholy",
     "Chilling"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Wall of Hellbone",
    "ap": 4,
    "oncePerRound": true,
    "dc": 26,
    "save": "Evasion",
    "text": "Raises a 6 m wall of jagged burning bone; adjacent creatures take 4d8 Fire and Piercing damage (save (DC 26 Evasion) for half)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 52,
   "atk": 22,
   "dc": 26,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Cinder-Hulk Bone-Devil 8x.png"
 },
 {
  "id": "cinder-scale-salamander",
  "name": "Cinder-Scale Salamander",
  "tier": "elite",
  "tr": 5,
  "budget": 5,
  "size": "Large",
  "type": "Magical Beast",
  "alignment": "Neutral",
  "av": 50,
  "ac": 18,
  "hp": 60,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "climb": 5
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 26,
   "fin": 11,
   "fort": 18,
   "int": 11,
   "wits": 12,
   "cha": 11
  },
  "saves": {
   "mind": 4,
   "body": 7,
   "evasion": 3
  },
  "skills": {
   "Overpower": 10,
   "Endurance": 6,
   "Traverse (Str)": 10,
   "Sense Environment": 3,
   "Intimidate (Str)": 10
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 20
  },
  "vulnerabilities": [
   "Cold"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Magma Tail",
    "ap": 3,
    "isSpell": false,
    "atkMod": 17,
    "dice": "1d10+11",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Cleave"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Flaming",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Molten Spit",
    "ap": 4,
    "oncePerRound": true,
    "dc": 17,
    "save": "Evasion",
    "text": "Spits a 3 m pool of lava within 10 m; creatures take 3d6 Fire damage and become Burning (save (DC 17 Evasion) for half and no Burning)."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Cinder-Scale Salamander 8x.png"
 },
 {
  "id": "cinder-slag-lava-slime",
  "name": "Cinder-Slag Lava Slime",
  "tier": "elite",
  "tr": 7,
  "budget": 7,
  "size": "Large",
  "type": "Slime",
  "alignment": "Neutral",
  "av": 90,
  "ac": 24,
  "hp": 107,
  "hpDice": null,
  "speeds": {
   "walk": 4
  },
  "senses": "Blindsight 15 m",
  "languages": "None",
  "stats": {
   "str": 26,
   "fin": 13,
   "fort": 26,
   "int": 12,
   "wits": 14,
   "cha": 12
  },
  "saves": {
   "mind": 6,
   "body": 12,
   "evasion": 5
  },
  "skills": {
   "Endurance": 10,
   "Overpower": 10,
   "Heavy Object Interaction": 10,
   "Intimidate (Str)": 10,
   "Traverse (Str)": 10,
   "Sense Environment": 4,
   "Balance": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 25,
   "Bludgeoning": 10
  },
  "vulnerabilities": [
   "Water",
   "Cold"
  ],
  "immunities": [],
  "condImmunities": [
   "Blind"
  ],
  "attacks": [
   {
    "name": "Magma Pseudopod",
    "ap": 3,
    "isSpell": false,
    "atkMod": 19,
    "dice": "1d10+12",
    "dmgType": "Fire",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Cleave",
     "Heavy"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Flaming",
     "Shattering"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Slag Split",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "When reduced below half Health, splits off a Small Cinder-Slag fragment with 25 Health."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Cinder-Slag Lava Slime 8x.png"
 },
 {
  "id": "cinder-wolf-black-shuck",
  "name": "Cinder-Wolf Black Shuck",
  "tier": "elite",
  "tr": 6,
  "budget": 6,
  "size": "Large",
  "type": "Cryptid",
  "alignment": "Neutral Evil",
  "av": 60,
  "ac": 26,
  "hp": 78,
  "hpDice": null,
  "speeds": {
   "walk": 9
  },
  "senses": "Dark Sight 30 m",
  "languages": "Universal",
  "stats": {
   "str": 16,
   "fin": 23,
   "fort": 20,
   "int": 12,
   "wits": 13,
   "cha": 12
  },
  "saves": {
   "mind": 5,
   "body": 9,
   "evasion": 10
  },
  "skills": {
   "Sneak": 8,
   "Intimidate (Str)": 5,
   "Sense Environment": 3,
   "Endurance": 7,
   "Survival": 3,
   "Knowledge (History)": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Necrotic": 15,
   "Fire": 10
  },
  "vulnerabilities": [
   "Holy"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Grave-Fire Bite",
    "ap": 3,
    "isSpell": false,
    "atkMod": 16,
    "dice": "1d10+10",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly II",
     "Hooked"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Shadow",
     "Unholy"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Harbinger Bay",
    "ap": 4,
    "oncePerRound": true,
    "dc": 19,
    "save": "Resistance (Mind)",
    "text": "Howls across 15 m; enemies take 3d8 Psychic damage and become Cursed (save (DC 19 Resistance (Mind)) for half and no Cursed)."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Cinder-Wolf Black Shuck 8x.png"
 },
 {
  "id": "clay-crusher-golem",
  "name": "Clay Crusher Golem",
  "tier": "elite",
  "tr": 5,
  "budget": 5,
  "size": "Large",
  "type": "Golem",
  "alignment": "Neutral",
  "av": 50,
  "ac": 18,
  "hp": 65,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "Understands creator's language",
  "stats": {
   "str": 26,
   "fin": 11,
   "fort": 18,
   "int": 11,
   "wits": 12,
   "cha": 11
  },
  "saves": {
   "mind": 4,
   "body": 7,
   "evasion": 3
  },
  "skills": {
   "Overpower": 10,
   "Heavy Object Interaction": 10,
   "Endurance": 6,
   "Balance": 2,
   "Intimidate (Str)": 10
  },
  "maxTurns": 1,
  "resistances": {
   "Piercing": 10,
   "Poison": 15
  },
  "vulnerabilities": [
   "Cold"
  ],
  "immunities": [],
  "condImmunities": [
   "Charmed",
   "Fearful"
  ],
  "attacks": [
   {
    "name": "Malleable Fist",
    "ap": 3,
    "isSpell": false,
    "atkMod": 16,
    "dice": "1d10+11",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Heavy",
     "Cleave"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Shattering"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Haste Gear",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Gains +1 AP on its next turn (does not stack)."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Clay Crusher Golem 8x.png"
 },
 {
  "id": "cliffside-roc-hatchling",
  "name": "Cliffside Roc Hatchling",
  "tier": "minion",
  "tr": 3,
  "budget": 1.5,
  "size": "Medium",
  "type": "Beast",
  "alignment": "Neutral",
  "av": 10,
  "ac": 15,
  "hp": 12,
  "hpDice": null,
  "speeds": {
   "walk": 3,
   "fly": 8
  },
  "senses": "Sharp Sight",
  "languages": "None",
  "stats": {
   "str": 13,
   "fin": 15,
   "fort": 10,
   "int": 9,
   "wits": 9,
   "cha": 9
  },
  "saves": {
   "mind": 1,
   "body": 2,
   "evasion": 4
  },
  "skills": {
   "Sense Environment": 1,
   "Traverse (Fin)": 4,
   "Sneak": 4
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Talon Rake",
    "ap": 3,
    "isSpell": false,
    "atkMod": 6,
    "dice": "1d6+1",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Swoop",
    "isReaction": false,
    "text": "Does not provoke opportunity attacks when flying out of a target's reach after attacking."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Cliffside Roc Hatchling 8x.png"
 },
 {
  "id": "clockwork-hound",
  "name": "Clockwork Hound",
  "tier": "minion",
  "tr": 2,
  "budget": 1,
  "size": "Small",
  "type": "Golem",
  "alignment": "Neutral",
  "av": 0,
  "ac": 13,
  "hp": 6,
  "hpDice": null,
  "speeds": {
   "walk": 8
  },
  "senses": "Normal Vision",
  "languages": "Understands creator's language",
  "stats": {
   "str": 9,
   "fin": 13,
   "fort": 9,
   "int": 9,
   "wits": 11,
   "cha": 9
  },
  "saves": {
   "mind": 2,
   "body": 1,
   "evasion": 3
  },
  "skills": {
   "Sense Environment": 2,
   "Traverse (Fin)": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Poison": 15
  },
  "vulnerabilities": [
   "Air"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Gear-Jaw Snap",
    "ap": 3,
    "isSpell": false,
    "atkMod": 4,
    "dice": "1d4+1",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Wind-Up Lock",
    "isReaction": false,
    "text": "Deals +2 damage on attacks against targets it is flanking."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Clockwork Hound 8x.png"
 },
 {
  "id": "crag-bear",
  "name": "Crag Bear",
  "tier": "elite",
  "tr": 5,
  "budget": 5,
  "size": "Large",
  "type": "Beast",
  "alignment": "Neutral",
  "av": 50,
  "ac": 18,
  "hp": 65,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "climb": 4
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 26,
   "fin": 11,
   "fort": 18,
   "int": 11,
   "wits": 12,
   "cha": 11
  },
  "saves": {
   "mind": 4,
   "body": 7,
   "evasion": 3
  },
  "skills": {
   "Overpower": 10,
   "Endurance": 6,
   "Intimidate (Str)": 10,
   "Sense Environment": 3,
   "Survival": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Cold": 5
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Mauling Claws",
    "ap": 3,
    "isSpell": false,
    "atkMod": 17,
    "dice": "1d10+11",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Cleave",
     "Hooked"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Accuracy I",
     "Repelling"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Bear Hug",
    "ap": 2,
    "oncePerRound": true,
    "dc": 21,
    "save": "Resistance (Body)",
    "text": "Crushes a grappled target; target makes a save (DC 21 Resistance (Body)) or takes 2d8 Bludgeoning damage and becomes Tired."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Crag Bear 8x.png"
 },
 {
  "id": "crag-shell-ankheg",
  "name": "Crag-Shell Ankheg",
  "tier": "elite",
  "tr": 5,
  "budget": 5,
  "size": "Large",
  "type": "Magical Beast",
  "alignment": "Neutral",
  "av": 50,
  "ac": 18,
  "hp": 65,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "burrow": 4
  },
  "senses": "Tremorsense 15 m",
  "languages": "Universal",
  "stats": {
   "str": 26,
   "fin": 11,
   "fort": 18,
   "int": 11,
   "wits": 12,
   "cha": 11
  },
  "saves": {
   "mind": 4,
   "body": 7,
   "evasion": 3
  },
  "skills": {
   "Overpower": 10,
   "Traverse (Str)": 10,
   "Endurance": 6,
   "Sense Environment": 3,
   "Heavy Object Interaction": 10
  },
  "maxTurns": 1,
  "resistances": {
   "Earth": 10,
   "Poison": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Acid Mandibles",
    "ap": 3,
    "isSpell": false,
    "atkMod": 16,
    "dice": "1d10+11",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked",
     "Piercing"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Corrosive"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Burrow Ambush",
    "ap": 2,
    "oncePerRound": true,
    "dc": 21,
    "save": "Evasion",
    "text": "Erupts from beneath a target within 4 m; target must save (DC 21 Evasion) or be Knocked Down."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Crag-Shell Ankheg 8x.png"
 },
 {
  "id": "crested-ember-drake",
  "name": "Crested Ember-Drake",
  "tier": "minion",
  "tr": 2,
  "budget": 1,
  "size": "Small",
  "type": "Draconid",
  "alignment": "Chaotic Evil",
  "av": 0,
  "ac": 13,
  "hp": 6,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 6
  },
  "senses": "Normal Vision",
  "languages": "Draconic",
  "stats": {
   "str": 11,
   "fin": 13,
   "fort": 9,
   "int": 9,
   "wits": 9,
   "cha": 9
  },
  "saves": {
   "mind": 1,
   "body": 1,
   "evasion": 3
  },
  "skills": {
   "Sense Environment": 1,
   "Traverse (Fin)": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 10
  },
  "vulnerabilities": [
   "Cold"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Spark Bite",
    "ap": 3,
    "isSpell": false,
    "atkMod": 4,
    "dice": "1d4+1",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly I"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Hot Scales",
    "isReaction": false,
    "text": "Deals +1 Fire damage on melee hits."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Crested Ember-Drake 8x.png"
 },
 {
  "id": "crimson-behemoth",
  "name": "Crimson Behemoth",
  "tier": "elite",
  "tr": 14,
  "budget": 14,
  "size": "Large",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 180,
  "ac": 41,
  "hp": 312,
  "hpDice": "14d12+221",
  "speeds": {
   "walk": 10
  },
  "senses": "Dark Sight",
  "languages": "None",
  "stats": {
   "str": 52,
   "fin": 20,
   "fort": 44,
   "int": 8,
   "wits": 16,
   "cha": 12
  },
  "saves": {
   "mind": 11,
   "body": 25,
   "evasion": 13
  },
  "skills": {
   "Overpower": 29,
   "Intimidate (Str)": 29
  },
  "maxTurns": 1,
  "resistances": {
   "Necrotic": 10,
   "Cold": 10
  },
  "vulnerabilities": [],
  "immunities": [
   "Poison"
  ],
  "condImmunities": [
   "Bleeding",
   "Fearful",
   "Poisoned"
  ],
  "attacks": [
   {
    "name": "Maul",
    "ap": 3,
    "isSpell": false,
    "atkMod": 43,
    "dice": "2d12+29",
    "dmgType": "bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Cleave",
     "Deadly I. . The attack and damage below include it"
    ],
    "magicBonus": 7,
    "magicTraits": [
     "Forceful",
     "Shattering",
     "Unholy (ignores 5 resistance",
     "+4d4 vs good-aligned creatures)"
    ],
    "note": ""
   },
   {
    "name": "Savage Bite",
    "ap": 4,
    "isSpell": false,
    "atkMod": 36,
    "dice": "2d8+22",
    "dmgType": "piercing",
    "extra": [
     {
      "dice": "4d6",
      "type": "necrotic"
     }
    ],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Trample",
    "ap": 4,
    "oncePerRound": false,
    "dc": 39,
    "save": "Evasion",
    "text": "The Behemoth moves up to its speed through creatures' spaces. Save: each creature it moves through makes a DC 39 Evasion save. Failure: 4d10+22 bludgeoning damage and Knocked Down. Success: half damage, stays standing."
   }
  ],
  "abilities": [
   {
    "name": "Siege Beast",
    "isReaction": false,
    "text": "It deals double damage to objects and structures."
   },
   {
    "name": "Blood Frenzy",
    "isReaction": false,
    "text": "The first time it drops below half Health (156), it becomes Hastened until the end of its next turn."
   },
   {
    "name": "Holy Weakness",
    "isReaction": false,
    "text": "Holy damage hits its Health directly. In direct sunlight it can't regain Health."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "A war beast grown from a bear, a wolf and too much Elder blood. The Dracul keep a few chained beneath the forest for sieges. One Behemoth can break a village gate in a single charge.",
  "sprite": "assets/tokens/Crimson Behemoth 8x.png"
 },
 {
  "id": "crimson-hound",
  "name": "Crimson Hound",
  "tier": "elite",
  "tr": 9,
  "budget": 9,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 40,
  "ac": 29,
  "hp": 139,
  "hpDice": "9d10+90",
  "speeds": {
   "walk": 12
  },
  "senses": "Dark Sight",
  "languages": "None",
  "stats": {
   "str": 35,
   "fin": 31,
   "fort": 17,
   "int": 8,
   "wits": 14,
   "cha": 8
  },
  "saves": {
   "mind": 7,
   "body": 8,
   "evasion": 15
  },
  "skills": {
   "Survival": 8,
   "Sense Environment": 7
  },
  "maxTurns": 1,
  "resistances": {
   "Necrotic": 5,
   "Cold": 5
  },
  "vulnerabilities": [],
  "immunities": [
   "Poison"
  ],
  "condImmunities": [
   "Bleeding",
   "Poisoned"
  ],
  "attacks": [
   {
    "name": "Rending Bite",
    "ap": 3,
    "isSpell": false,
    "atkMod": 26,
    "dice": "1d10+17",
    "dmgType": "piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked",
     "Deadly I. . The attack and damage below include it"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Life Draining",
     "Unholy (ignores 5 resistance",
     "+4d4 vs good-aligned creatures)"
    ],
    "note": ""
   },
   {
    "name": "Tear",
    "ap": 3,
    "isSpell": false,
    "atkMod": 22,
    "dice": "2d6+13",
    "dmgType": "slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Blood Scent",
    "isReaction": false,
    "text": "The hound knows where every creature below half Health is within 30 meters, even if it is Invisible."
   },
   {
    "name": "Pack Hunter",
    "isReaction": false,
    "text": "The hound deals an extra 1d6 damage to a creature that another Dracul vampire hit since the hound's last turn."
   },
   {
    "name": "Holy Weakness",
    "isReaction": false,
    "text": "Holy damage hits its Health directly. In direct sunlight it can't regain Health."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "Forest wolves fed on vampire blood until their fur went the color of rust. Huntmasters breed them in kennels beneath the manors. They never tire, never bark, and follow a blood trail for days.",
  "sprite": "assets/tokens/Crimson Hound 8x.png"
 },
 {
  "id": "crimson-marauder",
  "name": "Crimson Marauder",
  "tier": "elite",
  "tr": 5,
  "budget": 5,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Neutral Evil",
  "av": 50,
  "ac": 18,
  "hp": 60,
  "hpDice": null,
  "speeds": {
   "walk": 6
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 22,
   "fin": 11,
   "fort": 18,
   "int": 11,
   "wits": 12,
   "cha": 11
  },
  "saves": {
   "mind": 4,
   "body": 7,
   "evasion": 3
  },
  "skills": {
   "Intimidate (Str)": 8,
   "Overpower": 8,
   "Endurance": 6,
   "Survival": 3,
   "Traverse (Str)": 8
  },
  "maxTurns": 1,
  "resistances": {
   "Slashing": 5
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "War Axe",
    "ap": 3,
    "isSpell": false,
    "atkMod": 14,
    "dice": "2d4+9",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Two Handed",
     "Deadly I"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Flaming",
     "Repelling"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Reckless Cleave",
    "ap": 4,
    "oncePerRound": true,
    "dc": 19,
    "save": "Evasion",
    "text": "Sweeps all adjacent enemies; each takes 3d6 Slashing damage (save (DC 19 Evasion) for half)."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": {
   "stamina": 32,
   "atk": 12,
   "dc": 19,
   "list": []
  },
  "lore": "",
  "sprite": "assets/tokens/Crimson Marauder 8x.png"
 },
 {
  "id": "crimson-court-vampire",
  "name": "Crimson-Court Vampire",
  "tier": "elite",
  "tr": 10,
  "budget": 10,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 40,
  "ac": 29,
  "hp": 164,
  "hpDice": null,
  "speeds": {
   "walk": 8,
   "climb": 5
  },
  "senses": "Dark Sight 30 m",
  "languages": "Universal",
  "stats": {
   "str": 14,
   "fin": 28,
   "fort": 16,
   "int": 14,
   "wits": 16,
   "cha": 32
  },
  "saves": {
   "mind": 9,
   "body": 9,
   "evasion": 15
  },
  "skills": {
   "Allure": 13,
   "Deception": 13,
   "Persuasion": 13,
   "Sneak": 11,
   "Traverse (Fin)": 11,
   "Intuition": 5,
   "Sense Environment": 5,
   "Knowledge (History)": 4,
   "Intimidate (Cha)": 13,
   "Balance": 11
  },
  "maxTurns": 1,
  "resistances": {
   "Necrotic": 15,
   "Piercing": 10
  },
  "vulnerabilities": [
   "Holy",
   "Fire"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Rapier",
    "ap": 3,
    "isSpell": false,
    "atkMod": 25,
    "dice": "1d6+15",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Deadly"
    ],
    "magicBonus": 5,
    "magicTraits": [
     "Vampiric",
     "Shadow"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Beguiling Gaze",
    "ap": 2,
    "oncePerRound": true,
    "dc": 27,
    "save": "Resistance (Mind)",
    "text": "Target within 10 m must save (DC 27 Resistance (Mind)) or become Charmed until the end of its next turn."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 52,
   "atk": 22,
   "dc": 27,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Crimson-Court Vampire 8x.png"
 },
 {
  "id": "crypt-ghoul",
  "name": "Crypt Ghoul",
  "tier": "minion",
  "tr": 3,
  "budget": 1.5,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 10,
  "ac": 15,
  "hp": 12,
  "hpDice": null,
  "speeds": {
   "walk": 7
  },
  "senses": "Dark Sight 20 m",
  "languages": "None",
  "stats": {
   "str": 13,
   "fin": 15,
   "fort": 10,
   "int": 9,
   "wits": 9,
   "cha": 9
  },
  "saves": {
   "mind": 1,
   "body": 2,
   "evasion": 4
  },
  "skills": {
   "Sneak": 4,
   "Traverse (Fin)": 4,
   "Sense Environment": 1
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [
   "Poison"
  ],
  "attacks": [
   {
    "name": "Paralytic Claws",
    "ap": 3,
    "isSpell": false,
    "atkMod": 6,
    "dice": "1d6+1",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly I"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Carrion Feast",
    "isReaction": false,
    "text": "Regains 4 Health when it hits a Knocked Down or Unconscious creature."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Crypt Ghoul 8x.png"
 },
 {
  "id": "crystal-prism-sentinel",
  "name": "Crystal Prism-Sentinel",
  "tier": "elite",
  "tr": 6,
  "budget": 6,
  "size": "Medium",
  "type": "Golem",
  "alignment": "Neutral",
  "av": 70,
  "ac": 21,
  "hp": 78,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "Understands creator's language",
  "stats": {
   "str": 12,
   "fin": 12,
   "fort": 20,
   "int": 23,
   "wits": 13,
   "cha": 12
  },
  "saves": {
   "mind": 5,
   "body": 9,
   "evasion": 5
  },
  "skills": {
   "Knowledge (Arcane)": 8,
   "Sense Environment": 3,
   "Inspect Object": 3,
   "Endurance": 7,
   "Intuition": 3,
   "Balance": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Magic": 15,
   "Cold": 10
  },
  "vulnerabilities": [
   "Bludgeoning"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Refracted Beam",
    "ap": 3,
    "isSpell": false,
    "atkMod": 11,
    "dice": "1d8+5",
    "dmgType": "Magic",
    "extra": [],
    "range": 15,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Ranged (15)",
     "Piercing"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Illuminating",
     "Blinding"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Prismatic Flash",
    "ap": 4,
    "oncePerRound": true,
    "dc": 20,
    "save": "Evasion",
    "text": "Fires beams in a 4 m radius; creatures take 3d8 Magic damage and are Blind (save (DC 20 Evasion) for half and no Blind)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 35,
   "atk": 13,
   "dc": 20,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Crystal Prism-Sentinel 8x.png"
 },
 {
  "id": "cult-acolyte",
  "name": "Cult Acolyte",
  "tier": "minion",
  "tr": 2,
  "budget": 1,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Neutral Evil",
  "av": 20,
  "ac": 11,
  "hp": 7,
  "hpDice": null,
  "speeds": {
   "walk": 6
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 9,
   "fin": 9,
   "fort": 9,
   "int": 13,
   "wits": 9,
   "cha": 11
  },
  "saves": {
   "mind": 1,
   "body": 1,
   "evasion": 1
  },
  "skills": {
   "Knowledge (Demonic)": 3,
   "Deception": 2
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Dark Bolt",
    "ap": 3,
    "isSpell": false,
    "atkMod": 4,
    "dice": "1d6+1",
    "dmgType": "Unholy",
    "extra": [],
    "range": 15,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Ranged (15)"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Zealous Chant",
    "isReaction": false,
    "text": "Grants +1 to hit to an adjacent Cult ally until the start of its next turn."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Cult Acolyte 8x.png"
 },
 {
  "id": "cult-caster-demonic",
  "name": "Cult Caster (Demonic)",
  "tier": "minion",
  "tr": 2,
  "budget": 1,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Evil",
  "av": 0,
  "ac": 11,
  "hp": 6,
  "hpDice": "minion: half of 2d6+5",
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "Universal, Bellsybabble",
  "stats": {
   "str": 12,
   "fin": 8,
   "fort": 9,
   "int": 8,
   "wits": 8,
   "cha": 15
  },
  "saves": {
   "mind": 1,
   "body": 1,
   "evasion": 1
  },
  "skills": {
   "Deception": 5
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Longsword",
    "ap": 3,
    "isSpell": false,
    "atkMod": 4,
    "dice": "1d10+1",
    "dmgType": "slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Two Handed"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Dark Devotion",
    "isReaction": false,
    "text": "Devoted to a dark deity, the caster gains +2 on saves against being [[Cursed|cursed]]."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Cult Caster (Demonic) 8x.png"
 },
 {
  "id": "cultist",
  "name": "Cultist",
  "tier": "minion",
  "tr": 1,
  "budget": 0.5,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Evil",
  "av": 0,
  "ac": 14,
  "hp": 3,
  "hpDice": "minion: half of 1d8+2",
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 12,
   "fin": 8,
   "fort": 8,
   "int": 9,
   "wits": 8,
   "cha": 10
  },
  "saves": {
   "mind": 0,
   "body": 0,
   "evasion": 0
  },
  "skills": {
   "Deception": 2
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Longsword",
    "ap": 3,
    "isSpell": false,
    "atkMod": 3,
    "dice": "1d10+1",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Two Handed"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Dark Devotion",
    "isReaction": false,
    "text": "The cultist gains +2 on saves against being [[Cursed]]."
   },
   {
    "name": "Armored",
    "isReaction": false,
    "text": "The cultist wears scavenged armor and gains +4 AC (included above)."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Cultist 8x.png"
 },
 {
  "id": "dame-ysolde-carmine",
  "name": "Dame Ysolde Carmine",
  "tier": "elite",
  "tr": 12,
  "budget": 12,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Lawful Evil",
  "av": 50,
  "ac": 37,
  "hp": 221,
  "hpDice": "12d10+155",
  "speeds": {
   "walk": 9
  },
  "senses": "Dark Sight",
  "languages": "Universal, Elven, Goblin",
  "stats": {
   "str": 18,
   "fin": 40,
   "fort": 18,
   "int": 8,
   "wits": 12,
   "cha": 38
  },
  "saves": {
   "mind": 8,
   "body": 11,
   "evasion": 22
  },
  "skills": {
   "Intuition": 6,
   "Persuasion": 19,
   "Intimidate (Cha)": 19
  },
  "maxTurns": 2,
  "resistances": {
   "Necrotic": 10,
   "Cold": 10
  },
  "vulnerabilities": [],
  "immunities": [
   "Poison"
  ],
  "condImmunities": [
   "Bleeding",
   "Charmed",
   "Poisoned"
  ],
  "attacks": [
   {
    "name": "Sword of Leeching",
    "ap": 3,
    "isSpell": false,
    "atkMod": 35,
    "dice": "1d10+22",
    "dmgType": "slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly I",
     "Secured. . The attack and damage below include it",
     "plus +1 attack from Accuracy"
    ],
    "magicBonus": 6,
    "magicTraits": [
     "Leeching",
     "Unholy (ignores 5 resistance",
     "+4d4 vs good-aligned creatures)",
     "Accuracy I (+1 attack)"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Command the Beast",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Vespera immediately takes one 3 or 4 AP action of Ysolde's choice, outside her turn. Usable once per round."
   },
   {
    "name": "Crimson Lance",
    "ap": 4,
    "oncePerRound": false,
    "dc": 31,
    "save": "Resistance (Body)",
    "text": "Save: one creature within 20 meters makes a DC 31 Resistance (Body) save. Failure: 6d10 necrotic damage and Bleeding. Success: half damage, no bleeding."
   },
   {
    "name": "Elesnia's Breath",
    "ap": 2,
    "oncePerRound": false,
    "dc": 20,
    "save": "Resistance (Mind)",
    "text": ", 1 dose Ysolde inhales her dose of [[Elesnia's Breath]], usually on her first turn after the party refuses her deal. For 1 minute she can't become Fearful, Hopeless or Tired, each time she takes damage her next hit deals an extra 2d6 unholy damage (stacking to 6d6), and once per turn a creature she hits makes a DC 20 Resistance (Mind) save or becomes Nauseated until the end of its next turn. When it ends she takes 4d10 psychic damage that ignores armor and becomes Tired."
   },
   {
    "name": "Mist Step",
    "ap": 2,
    "oncePerRound": false,
    "dc": null,
    "save": null,
    "text": "Ysolde turns to mist and reappears within 10 meters. She does not provoke opportunity attacks."
   }
  ],
  "abilities": [
   {
    "name": "Blood Bond",
    "isReaction": false,
    "text": "As a reaction when Vespera takes damage, Ysolde takes half of it instead. As a reaction when Ysolde takes damage, Vespera takes half of it instead. Splitting the bosses up shuts this off: it only works within 15 meters."
   },
   {
    "name": "Sanguine Aegis",
    "isReaction": false,
    "text": "Once per round, Ysolde spends 15 Health to gain 30 Physical Armor until the start of her next turn."
   },
   {
    "name": "Knight's Word",
    "isReaction": false,
    "text": "Ysolde keeps her bargains. If the party accepts her deal, she will not attack them that night, even if ordered."
   },
   {
    "name": "Retreat",
    "isReaction": false,
    "text": "Below 50 Health she uses Mist Step and flees into the forest. She returns at the Night of the Crimson Font."
   },
   {
    "name": "Holy Weakness",
    "isReaction": false,
    "text": "Holy damage hits her Health directly. In direct sunlight she can't use Blood Bond or Sanguine Aegis."
   }
  ],
  "spells": {
   "mana": 62,
   "atk": 27,
   "dc": 31,
   "list": []
  },
  "maneuvers": {
   "stamina": 64,
   "atk": 28,
   "dc": 32,
   "list": []
  },
  "lore": "A Blooded knight sworn to Morgana Dracul, and one of the few who can hold Vespera's leash. Ysolde is polite, exact and tired of cleaning up after the forest's hunger. She would rather bargain than fight, but she has never lost a duel she chose to start. She could be swapped for [[Yule]] if you'd rather use an existing knight.",
  "sprite": "assets/tokens/Dame Ysolde Carmine 8x.png"
 },
 {
  "id": "deep-trench-leviathan-serpent",
  "name": "Deep-Trench Leviathan-Serpent",
  "tier": "solo",
  "tr": 16,
  "budget": 32,
  "size": "Giant",
  "type": "Cryptid",
  "alignment": "Neutral Evil",
  "av": 190,
  "ac": 44,
  "hp": 387,
  "hpDice": null,
  "speeds": {
   "walk": 2,
   "swim": 12
  },
  "senses": "Blindsight 30 m",
  "languages": "Universal",
  "stats": {
   "str": 62,
   "fin": 22,
   "fort": 47,
   "int": 22,
   "wits": 27,
   "cha": 22
  },
  "saves": {
   "mind": 17,
   "body": 27,
   "evasion": 15
  },
  "skills": {
   "Overpower": 28,
   "Endurance": 20,
   "Sneak": 8,
   "Sense Environment": 10,
   "Intimidate (Str)": 28,
   "Traverse (Str)": 28,
   "Survival": 10,
   "Balance": 8,
   "Heavy Object Interaction": 28,
   "Knowledge (History)": 8,
   "Knowledge (Nature)": 8,
   "Intuition": 10,
   "Teamwork": 8,
   "Deception": 8,
   "Inspect Object": 10,
   "Persuasion": 8
  },
  "maxTurns": 2,
  "resistances": {
   "Cold": 25,
   "Piercing": 15
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Abyssal Jaws",
    "ap": 3,
    "isSpell": false,
    "atkMod": 53,
    "dice": "2d12+37",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 3,
    "traits": [
     "Reach III",
     "Hooked",
     "Deadly II"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Vorpal",
     "Chilling",
     "Shattering"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Whirlpool Coil",
    "ap": 4,
    "oncePerRound": true,
    "dc": 45,
    "save": "Evasion",
    "text": "Creates a 7 m radius maelstrom; creatures take 6d8 Bludgeoning damage and are pulled 4 m toward the center (save (DC 45 Evasion) for half)."
   },
   {
    "name": "Tidal Breach",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Surges 8 m through water and gains +3 AC until its next turn."
   }
  ],
  "abilities": [
   {
    "name": "Abyssal Coils",
    "isReaction": false,
    "text": "The Leviathan grapples any number of creatures in its coils. A creature in its coils takes 4d8 bludgeoning damage at the start of its turn."
   },
   {
    "name": "Pressure Born",
    "isReaction": false,
    "text": "The Leviathan ignores water pressure and darkness. While submerged it has resistance 10 to all damage."
   },
   {
    "name": "Second Phase",
    "isReaction": false,
    "text": "At half Health it dives and surfaces in a tidal wave. Each creature within 20 meters makes a DC 45 Resistance (Body) save or is swept 20 meters and [[Knocked Down]]."
   },
   {
    "name": "Capsize",
    "isReaction": true,
    "text": "When a vessel or creature on the surface moves within 10 meters, the Leviathan rises. Boats of Large size or smaller capsize unless their pilot makes a DC 45 Balance check."
   }
  ],
  "spells": null,
  "maneuvers": {
   "stamina": 94,
   "atk": 43,
   "dc": 45,
   "list": [
    "Bull Rush",
    "Battle Stomp",
    "Trembling Rage"
   ]
  },
  "lore": "Sailors tell of a serpent long enough to circle an island. The Leviathan sleeps in the deepest trench of the sea and wakes when a ship drops anchor over it.",
  "sprite": "assets/tokens/Deep-Trench Leviathan-Serpent 8x.png"
 },
 {
  "id": "demonoiad",
  "name": "Demonoiad",
  "tier": "solo",
  "tr": 5,
  "budget": 10,
  "size": "Large",
  "type": "Fiend",
  "alignment": "Chaotic Evil",
  "av": 40,
  "ac": 17,
  "hp": 59,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "climb": 6
  },
  "senses": "Dark Sight 30 m, Web Sense",
  "languages": "Bellsybabble",
  "stats": {
   "str": 29,
   "fin": 10,
   "fort": 16,
   "int": 14,
   "wits": 20,
   "cha": 10
  },
  "saves": {
   "mind": 8,
   "body": 6,
   "evasion": 3
  },
  "skills": {
   "Overpower": 12,
   "Sense Environment": 8,
   "Balance": 2
  },
  "maxTurns": 2,
  "resistances": {
   "Poison": 5
  },
  "vulnerabilities": [],
  "immunities": [
   "Unholy"
  ],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Bite",
    "ap": 3,
    "isSpell": false,
    "atkMod": 20,
    "dice": "1d8+15",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked",
     "Deadly I",
     "Piercing"
    ],
    "magicBonus": 5,
    "magicTraits": [
     "Venomous (+1d8 poison)",
     "Ensnaring (Pinned on a critical strike)",
     "Entropic"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Elemental Web",
    "ap": 4,
    "oncePerRound": true,
    "dc": 16,
    "save": "Evasion",
    "text": "Each creature in a 3 meter radius within 15 meters makes a DC 16 Evasion save. Failure: 3d8 fire, cold, poison or air damage (the Demonoiad picks) and [[Pinned]]. Success: half damage."
   }
  ],
  "abilities": [
   {
    "name": "Web Sense",
    "isReaction": false,
    "text": "The Demonoiad knows when a creature touches a web it stands on."
   },
   {
    "name": "Wall Walker",
    "isReaction": false,
    "text": "The Demonoiad climbs walls and walks on ceilings."
   },
   {
    "name": "Unbreakable Will",
    "isReaction": false,
    "text": "Once per round, when it fails a save, it succeeds instead."
   }
  ],
  "spells": null,
  "maneuvers": {
   "stamina": 39,
   "atk": 15,
   "dc": 22,
   "list": [
    "Ambusher"
   ]
  },
  "lore": "",
  "sprite": "assets/tokens/Demonoiad 8x.png"
 },
 {
  "id": "devouring-gelatinous-cube",
  "name": "Devouring Gelatinous Cube",
  "tier": "elite",
  "tr": 5,
  "budget": 5,
  "size": "Large",
  "type": "Slime",
  "alignment": "Neutral",
  "av": 70,
  "ac": 20,
  "hp": 67,
  "hpDice": null,
  "speeds": {
   "walk": 3
  },
  "senses": "Blindsight 15 m",
  "languages": "None",
  "stats": {
   "str": 22,
   "fin": 11,
   "fort": 22,
   "int": 11,
   "wits": 12,
   "cha": 11
  },
  "saves": {
   "mind": 4,
   "body": 9,
   "evasion": 3
  },
  "skills": {
   "Sneak": 2,
   "Overpower": 8,
   "Endurance": 8,
   "Heavy Object Interaction": 8,
   "Sense Environment": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Poison": 20,
   "Slashing": 10
  },
  "vulnerabilities": [
   "Water"
  ],
  "immunities": [],
  "condImmunities": [
   "Blind",
   "Deaf",
   "Knocked Down"
  ],
  "attacks": [
   {
    "name": "Engulfing Wall",
    "ap": 3,
    "isSpell": false,
    "atkMod": 14,
    "dice": "1d10+9",
    "dmgType": "Poison",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Cleave",
     "Hooked"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Corrosive"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Engulf",
    "ap": 4,
    "oncePerRound": true,
    "dc": 19,
    "save": "Evasion",
    "text": "Moves up to 3 m over Medium or smaller creatures; targets must save (DC 19 Evasion) or be Pinned inside it and take 3d6 Poison damage per turn."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Devouring Gelatinous Cube 8x.png"
 },
 {
  "id": "dracul-fledgling",
  "name": "Dracul Fledgling",
  "tier": "elite",
  "tr": 6,
  "budget": 6,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 30,
  "ac": 26,
  "hp": 75,
  "hpDice": "6d10+42",
  "speeds": {
   "walk": 8
  },
  "senses": "Dark Sight",
  "languages": "Universal",
  "stats": {
   "str": 24,
   "fin": 28,
   "fort": 14,
   "int": 8,
   "wits": 8,
   "cha": 10
  },
  "saves": {
   "mind": 3,
   "body": 6,
   "evasion": 13
  },
  "skills": {
   "Sneak": 13,
   "Traverse (Fin)": 13
  },
  "maxTurns": 1,
  "resistances": {
   "Necrotic": 5,
   "Cold": 5
  },
  "vulnerabilities": [],
  "immunities": [
   "Poison"
  ],
  "condImmunities": [
   "Bleeding",
   "Poisoned"
  ],
  "attacks": [
   {
    "name": "Claws",
    "ap": 3,
    "isSpell": false,
    "atkMod": 19,
    "dice": "1d8+13",
    "dmgType": "slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Deadly I. . The attack and damage below include it"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Life Draining",
     "Shadow"
    ],
    "note": ""
   },
   {
    "name": "Hungry Bite",
    "ap": 3,
    "isSpell": false,
    "atkMod": 16,
    "dice": "1d6+10",
    "dmgType": "piercing",
    "extra": [
     {
      "dice": "2d6",
      "type": "necrotic"
     }
    ],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Pack Hunter",
    "isReaction": false,
    "text": "The fledgling deals an extra 1d6 damage to a creature that another Dracul vampire hit since the fledgling's last turn."
   },
   {
    "name": "Eager to Please",
    "isReaction": false,
    "text": "While [[Dame Ysolde Carmine]] is within 30 meters, the fledgling is immune to Fearful."
   },
   {
    "name": "Holy Weakness",
    "isReaction": false,
    "text": "Holy damage hits its Health directly. In direct sunlight it can't regain Health."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "The lowest rank of the Dracul. Fledglings are freshly turned, always hungry, and desperate to earn a higher rank. Elder vampires send them in pairs to prove themselves.",
  "sprite": "assets/tokens/Dracul Fledgling 8x.png"
 },
 {
  "id": "dragonkin-archer",
  "name": "Dragonkin Archer",
  "tier": "minion",
  "tr": 1,
  "budget": 0.5,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Evil",
  "av": 0,
  "ac": 12,
  "hp": 3,
  "hpDice": "minion: half of 1d8+2",
  "speeds": {
   "walk": 5
  },
  "senses": "Dark Sight 10 m",
  "languages": "Universal, Draconic",
  "stats": {
   "str": 8,
   "fin": 12,
   "fort": 8,
   "int": 9,
   "wits": 10,
   "cha": 8
  },
  "saves": {
   "mind": 1,
   "body": 0,
   "evasion": 2
  },
  "skills": {
   "Sneak": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 5
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Heavy Crossbow",
    "ap": 3,
    "isSpell": false,
    "atkMod": 3,
    "dice": "1d10+1",
    "dmgType": "Piercing",
    "extra": [],
    "range": 30,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Reload",
     "Ranged (Finesse) (30)",
     "Heavy",
     "Piercing"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Nightstalker",
    "isReaction": false,
    "text": "The dragonkin gains +2 on Evasion saves. Taking the Sneak action costs it 1 AP less."
   },
   {
    "name": "Precision",
    "isReaction": false,
    "text": "Three times per day, when it lands a critical strike, it deals +1d4 damage, or +2d4 on a decisive strike."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Dragonkin Archer 8x.png"
 },
 {
  "id": "dragonkin-mage",
  "name": "Dragonkin Mage",
  "tier": "minion",
  "tr": 2,
  "budget": 1,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Evil",
  "av": 30,
  "ac": 12,
  "hp": 7,
  "hpDice": "minion: half of 2d8+6",
  "speeds": {
   "walk": 5
  },
  "senses": "Dark Sight 10 m",
  "languages": "Universal, Draconic",
  "stats": {
   "str": 8,
   "fin": 8,
   "fort": 10,
   "int": 14,
   "wits": 12,
   "cha": 8
  },
  "saves": {
   "mind": 3,
   "body": 2,
   "evasion": 1
  },
  "skills": {
   "Knowledge (Arcane)": 5
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 5
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Scale-Flare",
    "ap": 3,
    "isSpell": false,
    "atkMod": 5,
    "dice": "2d6+3",
    "dmgType": "Fire",
    "extra": [],
    "range": 15,
    "ranged": true,
    "reach": 0,
    "traits": [],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Nightstalker",
    "isReaction": false,
    "text": "The dragonkin gains +2 on Evasion saves. Taking the Sneak action costs it 1 AP less."
   }
  ],
  "spells": {
   "mana": 18,
   "atk": 5,
   "dc": 14,
   "list": [
    "Unique: Scale-Flare"
   ]
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Dragonkin Mage 8x.png"
 },
 {
  "id": "dragonkin-warrior",
  "name": "Dragonkin Warrior",
  "tier": "minion",
  "tr": 1,
  "budget": 0.5,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Evil",
  "av": 10,
  "ac": 11,
  "hp": 4,
  "hpDice": "minion: half of 1d10+2",
  "speeds": {
   "walk": 5
  },
  "senses": "Dark Sight 10 m",
  "languages": "Universal, Draconic",
  "stats": {
   "str": 12,
   "fin": 8,
   "fort": 10,
   "int": 9,
   "wits": 8,
   "cha": 8
  },
  "saves": {
   "mind": 0,
   "body": 1,
   "evasion": 0
  },
  "skills": {
   "Sneak": 1
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 5
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Flyssa",
    "ap": 3,
    "isSpell": false,
    "atkMod": 3,
    "dice": "1d6+1",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly II"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Nightstalker",
    "isReaction": false,
    "text": "The dragonkin gains +2 on Evasion saves. Taking the Sneak action costs it 1 AP less."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Dragonkin Warrior 8x.png"
 },
 {
  "id": "dread-coven-blood-witch",
  "name": "Dread-Coven Blood-Witch",
  "tier": "solo",
  "tr": 10,
  "budget": 20,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Neutral Evil",
  "av": 140,
  "ac": 24,
  "hp": 155,
  "hpDice": null,
  "speeds": {
   "walk": 6
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 17,
   "fin": 16,
   "fort": 19,
   "int": 37,
   "wits": 19,
   "cha": 32
  },
  "saves": {
   "mind": 10,
   "body": 10,
   "evasion": 9
  },
  "skills": {
   "Knowledge (Arcane)": 15,
   "Knowledge (Demonic)": 15,
   "Deception": 13,
   "Intimidate (Cha)": 13,
   "Intuition": 6,
   "Sense Environment": 6,
   "Knowledge (Medical)": 15,
   "Persuasion": 13,
   "Sneak": 5,
   "Allure": 13
  },
  "maxTurns": 2,
  "resistances": {
   "Unholy": 15,
   "Psychic": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Kusarigama",
    "ap": 3,
    "isSpell": false,
    "atkMod": 25,
    "dice": "1d4+14",
    "dmgType": "Slashing",
    "extra": [],
    "range": 3,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Light",
     "Exotic",
     "Skilled"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Vampiric",
     "Unholy",
     "Life Draining",
     "Shadow",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Crimson Tether",
    "ap": 2,
    "oncePerRound": true,
    "dc": 29,
    "save": "Resistance (Body)",
    "text": "Links to a target within 15 m; target saves (DC 29 Resistance (Body)) or takes 2d8 Necrotic damage and heals the Witch for half."
   },
   {
    "name": "Sanguine Nova",
    "ap": 4,
    "oncePerRound": true,
    "dc": 29,
    "save": "Resistance (Body)",
    "text": "Erupts in a 5 m radius; enemies take 4d8 Necrotic damage and become Bleeding (save (DC 29 Resistance (Body)) for half and no Bleeding)."
   }
  ],
  "abilities": [
   {
    "name": "Coven Bond",
    "isReaction": false,
    "text": "The witch shares her senses with every other Blood-Witch within 1 kilometer. Allies of the coven within 10 meters gain +2 on spell attacks."
   },
   {
    "name": "Blood Price",
    "isReaction": false,
    "text": "The witch may spend 10 Health instead of 5 Mana to cast a Minor spell, or 20 Health for an Adept spell."
   },
   {
    "name": "Unbreakable Will",
    "isReaction": false,
    "text": "Once per round, when she fails a save, she succeeds instead."
   },
   {
    "name": "Hex Mirror",
    "isReaction": true,
    "text": "When a creature targets her with a spell, she makes it roll a DC 29 Resistance (Mind) save. Failure: it is [[Cursed]] until the end of its next turn."
   }
  ],
  "spells": {
   "mana": 57,
   "atk": 24,
   "dc": 29,
   "list": [
    "Minor: Curse",
    "Sever Life",
    "Sphere of Agony",
    "Adept: Mark of the Pit",
    "Chains of Sin",
    "Grave Chill",
    "Major: Leech Positive Energy",
    "Price of Pride"
   ]
  },
  "maneuvers": null,
  "lore": "Blood-Witches of the Dread Coven trade years of their lives for power and steal the years back from their victims. Each coven keeps a cauldron that never cools.",
  "sprite": "assets/tokens/Dread-Coven Blood-Witch 8x.png"
 },
 {
  "id": "dread-horned-pit-fiend",
  "name": "Dread-Horned Pit Fiend",
  "tier": "solo",
  "tr": 16,
  "budget": 32,
  "size": "Giant",
  "type": "Fiend",
  "alignment": "Chaotic Evil",
  "av": 90,
  "ac": 34,
  "hp": 377,
  "hpDice": null,
  "speeds": {
   "walk": 7,
   "fly": 9
  },
  "senses": "Dark Sight 40 m",
  "languages": "Infernal, Universal",
  "stats": {
   "str": 61,
   "fin": 22,
   "fort": 26,
   "int": 21,
   "wits": 26,
   "cha": 46
  },
  "saves": {
   "mind": 17,
   "body": 17,
   "evasion": 15
  },
  "skills": {
   "Intimidate (Cha)": 20,
   "Overpower": 27,
   "Endurance": 10,
   "Knowledge (Demonic)": 7,
   "Deception": 20,
   "Persuasion": 20,
   "Intuition": 10,
   "Sense Environment": 10,
   "Heavy Object Interaction": 27,
   "Teamwork": 20,
   "Balance": 8,
   "Traverse (Str)": 27,
   "Knowledge (Arcane)": 7,
   "Knowledge (History)": 7,
   "Knowledge (Divine)": 7,
   "Survival": 10
  },
  "maxTurns": 2,
  "resistances": {
   "Fire": 25,
   "Unholy": 25,
   "Slashing": 15
  },
  "vulnerabilities": [
   "Holy"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Claymore",
    "ap": 3,
    "isSpell": false,
    "atkMod": 52,
    "dice": "2d10+36",
    "dmgType": "Slashing",
    "extra": [],
    "range": 2,
    "ranged": false,
    "reach": 1,
    "traits": [
     "Heavy",
     "Cleave",
     "Reach I",
     "Skilled"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Vorpal",
     "Unholy",
     "Flaming",
     "Shattering"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Inferno Meteor",
    "ap": 4,
    "oncePerRound": true,
    "dc": 37,
    "save": "Evasion",
    "text": "Drops a meteor within 25 m (6 m radius) dealing 6d10 Fire and Unholy damage and Knocked Down (save (DC 37 Evasion) for half)."
   },
   {
    "name": "Aura of Torment",
    "ap": 2,
    "oncePerRound": true,
    "dc": 37,
    "save": "Resistance (Mind)",
    "text": "Enemies within 5 m must save (DC 37 Resistance (Mind)) or become Fearful and take 2d6 Fire damage."
   }
  ],
  "abilities": [
   {
    "name": "Infernal Commander",
    "isReaction": false,
    "text": "The Pit Fiend summons 2d4 lesser fiends (TR 4) once per day for 4 AP. They arrive at the start of its next turn."
   },
   {
    "name": "Fear Aura",
    "isReaction": false,
    "text": "Enemies that start their turn within 10 meters make a DC 37 Resistance (Mind) save or are [[Fearful]] until the start of their next turn."
   },
   {
    "name": "Unbreakable Will",
    "isReaction": false,
    "text": "Once per round, when it fails a save, it succeeds instead."
   },
   {
    "name": "Tail Constrict",
    "isReaction": true,
    "text": "When a creature moves within 4 meters, the fiend wraps it in its tail. The creature makes a DC 44 Overpower check or is [[Grappling|grappled]] and takes 2d10 bludgeoning damage."
   }
  ],
  "spells": {
   "mana": 78,
   "atk": 35,
   "dc": 37,
   "list": [
    "Minor: Curse",
    "Vile Ray",
    "Adept: Fireball",
    "Chains of Sin",
    "Conjure Fiend",
    "Major: Hellgate",
    "Price of Pride",
    "Grand: Catastrophe"
   ]
  },
  "maneuvers": {
   "stamina": 93,
   "atk": 42,
   "dc": 44,
   "list": [
    "Overhead Cleave",
    "Trembling Rage",
    "Mark of Retribution"
   ]
  },
  "lore": "Pit Fiends are the generals of the Underworld. Each one keeps a ledger of every soul it owns and knows the exact day each debt comes due.",
  "sprite": "assets/tokens/Dread-Horned Pit Fiend 8x.png"
 },
 {
  "id": "dread-knight-revenant",
  "name": "Dread-Knight Revenant",
  "tier": "elite",
  "tr": 8,
  "budget": 8,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 80,
  "ac": 24,
  "hp": 120,
  "hpDice": null,
  "speeds": {
   "walk": 6
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 28,
   "fin": 13,
   "fort": 24,
   "int": 13,
   "wits": 15,
   "cha": 13
  },
  "saves": {
   "mind": 7,
   "body": 12,
   "evasion": 6
  },
  "skills": {
   "Overpower": 11,
   "Endurance": 9,
   "Intimidate (Str)": 11,
   "Sense Environment": 4,
   "Teamwork": 3,
   "Balance": 3,
   "Knowledge (History)": 3,
   "Survival": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Necrotic": 15,
   "Cold": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [
   "Poison",
   "Fearful"
  ],
  "attacks": [
   {
    "name": "Glaive",
    "ap": 3,
    "isSpell": false,
    "atkMod": 22,
    "dice": "1d10+14",
    "dmgType": "Slashing",
    "extra": [],
    "range": 3,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Heavy",
     "Reach II",
     "Cleave"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Unholy",
     "Shattering"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Unholy Smite",
    "ap": 4,
    "oncePerRound": true,
    "dc": 22,
    "save": "Resistance (Body)",
    "text": "Strikes with necrotic wrath in a 3 m line for 3d8 Necrotic damage and Cursed (save (DC 22 Resistance (Body)) for half and no Cursed)."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": {
   "stamina": 44,
   "atk": 18,
   "dc": 24,
   "list": []
  },
  "lore": "",
  "sprite": "assets/tokens/Dread-Knight Revenant 8x.png"
 },
 {
  "id": "dread-tusked-behemoth",
  "name": "Dread-Tusked Behemoth",
  "tier": "solo",
  "tr": 14,
  "budget": 28,
  "size": "Giant",
  "type": "Magical Beast",
  "alignment": "Neutral",
  "av": 200,
  "ac": 43,
  "hp": 314,
  "hpDice": null,
  "speeds": {
   "walk": 7
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 51,
   "fin": 20,
   "fort": 49,
   "int": 20,
   "wits": 24,
   "cha": 20
  },
  "saves": {
   "mind": 15,
   "body": 27,
   "evasion": 13
  },
  "skills": {
   "Overpower": 22,
   "Endurance": 21,
   "Heavy Object Interaction": 22,
   "Intimidate (Str)": 22,
   "Balance": 7,
   "Survival": 9,
   "Sense Environment": 9,
   "Traverse (Str)": 22,
   "Knowledge (Nature)": 7,
   "Intuition": 9,
   "Teamwork": 7,
   "Deception": 7,
   "Allure": 7,
   "Inspect Object": 9
  },
  "maxTurns": 2,
  "resistances": {
   "Bludgeoning": 15,
   "Fire": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Colossal Gore",
    "ap": 3,
    "isSpell": false,
    "atkMod": 45,
    "dice": "2d12+31",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Heavy",
     "Reach II",
     "Cleave"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Vorpal",
     "Forceful",
     "Shattering"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Cataclysmic Quake",
    "ap": 4,
    "oncePerRound": true,
    "dc": 38,
    "save": "Evasion",
    "text": "Stomps to shatter the earth in a 6 m radius; creatures take 6d8 Bludgeoning damage and are Knocked Down (save (DC 38 Evasion) for half and no Knocked Down)."
   },
   {
    "name": "Unstoppable Bulk",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Ends Pinned or Slowed on itself and moves up to 4 m."
   }
  ],
  "abilities": [
   {
    "name": "Living Siege",
    "isReaction": false,
    "text": "The behemoth deals double damage to structures and objects. Walls that are not magical cannot stop its movement."
   },
   {
    "name": "Thick Hide",
    "isReaction": false,
    "text": "Critical strikes against the behemoth deal normal damage unless the attacker has Deadly II or higher."
   },
   {
    "name": "Shake It Off",
    "isReaction": false,
    "text": "At the start of each of its turns, the behemoth ends one condition on itself."
   },
   {
    "name": "Trample",
    "isReaction": true,
    "text": "When a creature ends its turn under the behemoth, it takes 4d8 bludgeoning damage and is [[Pinned]] until it moves away."
   }
  ],
  "spells": null,
  "maneuvers": {
   "stamina": 79,
   "atk": 35,
   "dc": 38,
   "list": [
    "Bull Rush",
    "Battle Stomp",
    "Trembling Rage"
   ]
  },
  "lore": "Behemoths walk the badlands in a straight line and do not turn for anything. Old armies used them as battering rams until one turned on its handlers.",
  "sprite": "assets/tokens/Dread-Tusked Behemoth 8x.png"
 },
 {
  "id": "drowned-mariner",
  "name": "Drowned Mariner",
  "tier": "minion",
  "tr": 2,
  "budget": 1,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 10,
  "ac": 12,
  "hp": 8,
  "hpDice": null,
  "speeds": {
   "walk": 5,
   "swim": 6
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 13,
   "fin": 9,
   "fort": 11,
   "int": 9,
   "wits": 9,
   "cha": 9
  },
  "saves": {
   "mind": 1,
   "body": 2,
   "evasion": 1
  },
  "skills": {
   "Traverse (Str)": 3,
   "Overpower": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Cold": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [
   "Poison"
  ],
  "attacks": [
   {
    "name": "Spear",
    "ap": 3,
    "isSpell": false,
    "atkMod": 4,
    "dice": "1d6+1",
    "dmgType": "Piercing",
    "extra": [],
    "range": 3,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Thrown (10)",
     "Two Handed"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Waterlogged Weight",
    "isReaction": false,
    "text": "Gains +2 on Overpower checks to drag targets into water."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Drowned Mariner 8x.png"
 },
 {
  "id": "dune-courier-camel",
  "name": "Dune Courier Camel",
  "tier": "minion",
  "tr": 2,
  "budget": 1,
  "size": "Large",
  "type": "Beast",
  "alignment": "Neutral",
  "av": 20,
  "ac": 13,
  "hp": 9,
  "hpDice": null,
  "speeds": {
   "walk": 7
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 15,
   "fin": 9,
   "fort": 13,
   "int": 9,
   "wits": 9,
   "cha": 9
  },
  "saves": {
   "mind": 1,
   "body": 3,
   "evasion": 1
  },
  "skills": {
   "Endurance": 3,
   "Survival": 1
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 5
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Heavy Kick",
    "ap": 3,
    "isSpell": false,
    "atkMod": 5,
    "dice": "1d6+1",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Brittle"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Desert Stride",
    "isReaction": false,
    "text": "Ignores difficult terrain caused by sand or loose gravel."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Dune Courier Camel 8x.png"
 },
 {
  "id": "dune-strider-manticore",
  "name": "Dune-Strider Manticore",
  "tier": "solo",
  "tr": 7,
  "budget": 14,
  "size": "Large",
  "type": "Magical Beast",
  "alignment": "Neutral",
  "av": 40,
  "ac": 25,
  "hp": 102,
  "hpDice": null,
  "speeds": {
   "walk": 7,
   "fly": 8
  },
  "senses": "Dark Sight 20 m",
  "languages": "Universal",
  "stats": {
   "str": 32,
   "fin": 25,
   "fort": 16,
   "int": 14,
   "wits": 16,
   "cha": 14
  },
  "saves": {
   "mind": 7,
   "body": 7,
   "evasion": 11
  },
  "skills": {
   "Sense Environment": 5,
   "Intimidate (Str)": 13,
   "Overpower": 13,
   "Traverse (Fin)": 9,
   "Survival": 5,
   "Endurance": 5,
   "Balance": 9
  },
  "maxTurns": 2,
  "resistances": {
   "Poison": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Iron Tail Spikes",
    "ap": 3,
    "isSpell": false,
    "atkMod": 27,
    "dice": "1d10+19",
    "dmgType": "Piercing",
    "extra": [],
    "range": 15,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Ranged (15)",
     "Deadly I",
     "Piercing"
    ],
    "magicBonus": 7,
    "magicTraits": [
     "Duplicating",
     "Venomous",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Spike Volley",
    "ap": 4,
    "oncePerRound": true,
    "dc": 21,
    "save": "Evasion",
    "text": "Hurls tail spikes in a 4 m radius within 15 m for 3d8 Piercing damage and Poisoned (save (DC 21 Evasion) for half and no Poisoned)."
   },
   {
    "name": "Predator's Roar",
    "ap": 2,
    "oncePerRound": true,
    "dc": 25,
    "save": "Resistance (Mind)",
    "text": "All enemies within 10 m must save (DC 25 Resistance (Mind)) or become Fearful until the end of their next turn."
   }
  ],
  "abilities": [
   {
    "name": "Desert Stalker",
    "isReaction": false,
    "text": "The manticore ignores difficult terrain from sand and gains +5 on Sneak checks in deserts."
   },
   {
    "name": "Venom Spikes",
    "isReaction": false,
    "text": "A creature hit by Iron Tail Spikes makes a DC 17 Resistance (Body) save or is [[Poisoned]] for 1 minute."
   },
   {
    "name": "Shake It Off",
    "isReaction": false,
    "text": "At the start of each of its turns, the manticore ends one condition on itself."
   },
   {
    "name": "Spiteful Lash",
    "isReaction": true,
    "text": "When a creature within 3 meters misses it, the manticore lashes that creature with its tail for 2d6 piercing damage."
   }
  ],
  "spells": null,
  "maneuvers": {
   "stamina": 46,
   "atk": 19,
   "dc": 25,
   "list": [
    "Trickshot",
    "Power Shots",
    "Piercing Shots"
   ]
  },
  "lore": "A lion with bat wings and a tail of iron spikes, the manticore follows caravans for days before it strikes. It speaks a little Universal and uses it to taunt its prey.",
  "sprite": "assets/tokens/Dune-Strider Manticore 8x.png"
 },
 {
  "id": "dusk-ridge-chupacabra",
  "name": "Dusk-Ridge Chupacabra",
  "tier": "minion",
  "tr": 3,
  "budget": 1.5,
  "size": "Small",
  "type": "Cryptid",
  "alignment": "Neutral Evil",
  "av": 10,
  "ac": 15,
  "hp": 11,
  "hpDice": null,
  "speeds": {
   "walk": 7,
   "climb": 5
  },
  "senses": "Dark Sight 20 m",
  "languages": "Universal",
  "stats": {
   "str": 9,
   "fin": 15,
   "fort": 10,
   "int": 9,
   "wits": 13,
   "cha": 9
  },
  "saves": {
   "mind": 3,
   "body": 2,
   "evasion": 4
  },
  "skills": {
   "Sneak": 4,
   "Sense Environment": 3,
   "Traverse (Fin)": 4
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Needle Fangs",
    "ap": 3,
    "isSpell": false,
    "atkMod": 6,
    "dice": "1d4+1",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Vein Latch",
    "isReaction": false,
    "text": "Deals +2 damage to creatures that are already Bleeding."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Dusk-Ridge Chupacabra 8x.png"
 },
 {
  "id": "dynasty-banner-lord",
  "name": "Dynasty Banner-Lord",
  "tier": "solo",
  "tr": 11,
  "budget": 22,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Lawful Neutral",
  "av": 60,
  "ac": 25,
  "hp": 193,
  "hpDice": null,
  "speeds": {
   "walk": 6
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 40,
   "fin": 17,
   "fort": 20,
   "int": 17,
   "wits": 20,
   "cha": 35
  },
  "saves": {
   "mind": 11,
   "body": 11,
   "evasion": 9
  },
  "skills": {
   "Teamwork": 14,
   "Intimidate (Cha)": 14,
   "Overpower": 17,
   "Endurance": 7,
   "Persuasion": 14,
   "Knowledge (History)": 5,
   "Intuition": 7,
   "Sense Environment": 7,
   "Balance": 5,
   "Traverse (Str)": 17,
   "Heavy Object Interaction": 17
  },
  "maxTurns": 2,
  "resistances": {
   "Slashing": 10,
   "Psychic": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Claymore",
    "ap": 3,
    "isSpell": false,
    "atkMod": 39,
    "dice": "2d10+26",
    "dmgType": "Slashing",
    "extra": [],
    "range": 2,
    "ranged": false,
    "reach": 1,
    "traits": [
     "Heavy",
     "Cleave",
     "Reach I",
     "Skilled"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Vorpal",
     "Resonating",
     "Guiding",
     "Accuracy II"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Rallying Cry",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "All allies within 10 m become Motivated and gain +2 AC until the Banner-Lord's next turn."
   },
   {
    "name": "Sovereign Tempest",
    "ap": 4,
    "oncePerRound": true,
    "dc": 31,
    "save": "Evasion",
    "text": "Whirls the Claymore in a 3 m radius, dealing 4d8 Slashing damage and Shoved 3 m (save (DC 31 Evasion) for half and no Shoved)."
   }
  ],
  "abilities": [
   {
    "name": "Banner of the Dynasty",
    "isReaction": false,
    "text": "Allies within 15 meters of the Banner-Lord gain +2 to attack rolls and saves. The banner is planted for 2 AP and must be carried to move it."
   },
   {
    "name": "Command Presence",
    "isReaction": false,
    "text": "Allied minions within 15 meters cannot become Fearful or Hopeless."
   },
   {
    "name": "Second Phase",
    "isReaction": false,
    "text": "At half Health the Banner-Lord raises the banner high. Each ally within 15 meters regains Health equal to the Banner-Lord's Charisma modifier and gains 3 AP."
   },
   {
    "name": "Shield the Standard",
    "isReaction": true,
    "text": "When an ally within 3 meters is hit, the Banner-Lord swaps places with it and takes the hit instead."
   }
  ],
  "spells": null,
  "maneuvers": {
   "stamina": 62,
   "atk": 27,
   "dc": 31,
   "list": [
    "Overhead Cleave",
    "Polearm Mastery",
    "Hero's Rally"
   ]
  },
  "lore": "The Banner-Lords carry the dynasty's colors into every war it fights. Soldiers say no battle is lost while the banner still stands, and the Banner-Lords make sure of it.",
  "sprite": "assets/tokens/Dynasty Banner-Lord 8x.png"
 },
 {
  "id": "elaine",
  "name": "Elaine",
  "tier": "solo",
  "tr": 13,
  "budget": 26,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Lawful Evil",
  "av": 100,
  "ac": 32,
  "hp": 257,
  "hpDice": null,
  "speeds": {
   "walk": 5,
   "swim": 10
  },
  "senses": "Dark Sight 30 m",
  "languages": "Universal, Aquarian, Bellsybabble",
  "stats": {
   "str": 31,
   "fin": 20,
   "fort": 28,
   "int": 28,
   "wits": 22,
   "cha": 38
  },
  "saves": {
   "mind": 13,
   "body": 16,
   "evasion": 12
  },
  "skills": {
   "Persuasion": 19,
   "Intimidate (Cha)": 19,
   "Knowledge (Demonic)": 15
  },
  "maxTurns": 2,
  "resistances": {
   "Cold": 10,
   "Bludgeoning": 10
  },
  "vulnerabilities": [],
  "immunities": [
   "Unholy"
  ],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Dead Sea",
    "ap": 3,
    "isSpell": false,
    "atkMod": 34,
    "dice": "1d10+21",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Thrown (10)"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Enchanted II (ignores 10 resistance)",
     "Unholy (+4d4 vs good-aligned creatures)",
     "Recalling",
     "Chilling",
     "Vortex (pull 5 meters)"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Waves of Styx",
    "ap": 4,
    "oncePerRound": true,
    "dc": 31,
    "save": "Resistance (Body)",
    "text": "A wave of black water fills a 10 meter cone. Each creature in it makes a DC 31 Resistance (Body) save. Failure: 5d8 cold damage, [[Knocked Down]], and pushed 5 meters. Success: half damage."
   }
  ],
  "abilities": [
   {
    "name": "Unbreakable Will",
    "isReaction": false,
    "text": "Once per round, when she fails a save, she succeeds instead."
   },
   {
    "name": "Shake It Off",
    "isReaction": false,
    "text": "At the start of each of her turns, she ends one condition on herself."
   }
  ],
  "spells": {
   "mana": 64,
   "atk": 28,
   "dc": 31,
   "list": [
    "Minor: Shards of Ice",
    "Water Tentacle",
    "Chilling Touch",
    "Adept: Undertow",
    "Ice Spikes",
    "Shatter",
    "Major: Riptide Serpent",
    "Pressure of the Deep"
   ]
  },
  "maneuvers": {
   "stamina": 57,
   "atk": 24,
   "dc": 27,
   "list": [
    "Impale",
    "Polearm Expertise"
   ]
  },
  "lore": "",
  "sprite": "assets/tokens/Elaine 8x.png"
 },
 {
  "id": "elder-bloodreaver",
  "name": "Elder Bloodreaver",
  "tier": "elite",
  "tr": 13,
  "budget": 13,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 60,
  "ac": 37,
  "hp": 253,
  "hpDice": "13d10+182",
  "speeds": {
   "walk": 9
  },
  "senses": "Dark Sight",
  "languages": "Universal, Elven",
  "stats": {
   "str": 45,
   "fin": 39,
   "fort": 20,
   "int": 8,
   "wits": 16,
   "cha": 13
  },
  "saves": {
   "mind": 10,
   "body": 12,
   "evasion": 21
  },
  "skills": {
   "Overpower": 25,
   "Intimidate (Str)": 24
  },
  "maxTurns": 1,
  "resistances": {
   "Necrotic": 10,
   "Cold": 10
  },
  "vulnerabilities": [],
  "immunities": [
   "Poison"
  ],
  "condImmunities": [
   "Bleeding",
   "Charmed",
   "Fearful",
   "Poisoned"
  ],
  "attacks": [
   {
    "name": "Greatsword",
    "ap": 3,
    "isSpell": false,
    "atkMod": 37,
    "dice": "2d10+24",
    "dmgType": "slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Two Handed",
     "Heavy",
     "Deadly I. . The attack and damage below include it"
    ],
    "magicBonus": 6,
    "magicTraits": [
     "Vampiric",
     "Unholy (ignores 5 resistance",
     "+4d4 vs good-aligned creatures)"
    ],
    "note": ""
   },
   {
    "name": "Reaping Bite",
    "ap": 3,
    "isSpell": false,
    "atkMod": 31,
    "dice": "1d8+18",
    "dmgType": "piercing",
    "extra": [
     {
      "dice": "3d6",
      "type": "necrotic"
     }
    ],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Crimson Whirl",
    "ap": 4,
    "oncePerRound": false,
    "dc": 34,
    "save": "Evasion",
    "text": "Save: each creature within 2 meters makes a DC 34 Evasion save. Failure: 4d10+18 slashing damage. Success: half damage."
   }
  ],
  "abilities": [
   {
    "name": "Blood Rage",
    "isReaction": false,
    "text": "Each time the Bloodreaver takes damage, its next hit deals an extra 1d6 damage, stacking to 4d6."
   },
   {
    "name": "Elder Blood",
    "isReaction": false,
    "text": "At the start of its turn it regains 10 Health, unless it took holy damage since its last turn."
   },
   {
    "name": "Holy Weakness",
    "isReaction": false,
    "text": "Holy damage hits its Health directly. In direct sunlight it can't regain Health."
   }
  ],
  "spells": null,
  "maneuvers": {
   "stamina": 71,
   "atk": 31,
   "dc": 34,
   "list": [
    "Whirlwind",
    "Vital Strike"
   ]
  },
  "lore": "Elders who spent their centuries at war. Bloodreavers led the Dracul against the Undying Legions and still carry the old grudge. They fight in the front line and get stronger the more they bleed.",
  "sprite": "assets/tokens/Elder Bloodreaver 8x.png"
 },
 {
  "id": "elder-cataclysm-red-dragon",
  "name": "Elder Cataclysm Red-Dragon",
  "tier": "solo",
  "tr": 20,
  "budget": 40,
  "size": "Giant",
  "type": "Draconid",
  "alignment": "Chaotic Evil",
  "av": 110,
  "ac": 39,
  "hp": 551,
  "hpDice": null,
  "speeds": {
   "walk": 8,
   "fly": 14
  },
  "senses": "True Sight 60 m, Blindsight 30 m",
  "languages": "Draconic, Universal",
  "stats": {
   "str": 72,
   "fin": 25,
   "fort": 30,
   "int": 25,
   "wits": 30,
   "cha": 56
  },
  "saves": {
   "mind": 21,
   "body": 21,
   "evasion": 18
  },
  "skills": {
   "Intimidate (Cha)": 25,
   "Overpower": 33,
   "Endurance": 12,
   "Sense Environment": 12,
   "Knowledge (History)": 9,
   "Knowledge (Arcane)": 9,
   "Intuition": 12,
   "Persuasion": 25,
   "Deception": 25,
   "Heavy Object Interaction": 33,
   "Balance": 9,
   "Traverse (Str)": 33,
   "Survival": 12,
   "Inspect Object": 12,
   "Teamwork": 25,
   "Allure": 25,
   "Knowledge (Demonic)": 9,
   "Knowledge (Divine)": 9,
   "Knowledge (Nature)": 9,
   "Sneak": 9
  },
  "maxTurns": 2,
  "resistances": {
   "Fire": 30,
   "Piercing": 20,
   "Magic": 15
  },
  "vulnerabilities": [
   "Cold"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Doomsday Jaws",
    "ap": 3,
    "isSpell": false,
    "atkMod": 63,
    "dice": "2d12+42",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 3,
    "traits": [
     "Reach III",
     "Deadly III",
     "Cleave"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Vorpal",
     "Flaming",
     "Forceful",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Apocalyptic Fire Breath",
    "ap": 4,
    "oncePerRound": true,
    "dc": 44,
    "save": "Evasion",
    "text": "Exhales a 10 m cone of white-hot dragonfire; creatures take 8d8 Fire damage and become Burning (save (DC 44 Evasion) for half and no Burning)."
   },
   {
    "name": "Tyrant's Roar",
    "ap": 2,
    "oncePerRound": true,
    "dc": 44,
    "save": "Resistance (Mind)",
    "text": "All enemies within 20 m must save (DC 44 Resistance (Mind)) or become Fearful (or Hopeless if already Fearful)."
   }
  ],
  "abilities": [
   {
    "name": "Lord of Flame",
    "isReaction": false,
    "text": "Fire damage ignores resistance within 30 meters of the dragon. Creatures immune to fire are only resistant."
   },
   {
    "name": "Ancient Hoard",
    "isReaction": false,
    "text": "In its lair, the dragon knows the location of every intruder and may cause lava to erupt in a 5 meter radius once per round for 0 AP."
   },
   {
    "name": "Second Phase",
    "isReaction": false,
    "text": "At half Health the dragon takes to the sky. It gains a third Max Turn and Apocalyptic Fire Breath recharges at the start of each of its turns."
   },
   {
    "name": "Tail Sweep",
    "isReaction": true,
    "text": "When a creature moves behind it, the dragon sweeps its tail. The creature makes a DC 52 Evasion save or takes 6d8 bludgeoning damage and is [[Knocked Down]]."
   }
  ],
  "spells": {
   "mana": 96,
   "atk": 44,
   "dc": 44,
   "list": [
    "Minor: Hurl Fire",
    "Heat Object",
    "Adept: Fireball",
    "Explosion",
    "Columns of Fire",
    "Major: Blinding Flash",
    "Create Magma Golem",
    "Grand: Catastrophe",
    "Caldera"
   ]
  },
  "maneuvers": {
   "stamina": 112,
   "atk": 52,
   "dc": 52,
   "list": [
    "Battle Stomp",
    "Flame Weapon",
    "Skyfall"
   ]
  },
  "lore": "The oldest red dragons outlive the kingdoms they burn. Each one is a disaster with a name, and the maps of Sol Inos still mark the scars they left.",
  "sprite": "assets/tokens/Elder Cataclysm Red-Dragon 8x.png"
 },
 {
  "id": "elder-hemarch",
  "name": "Elder Hemarch",
  "tier": "elite",
  "tr": 14,
  "budget": 14,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Lawful Evil",
  "av": 200,
  "ac": 27,
  "hp": 286,
  "hpDice": "14d10+209",
  "speeds": {
   "walk": 7
  },
  "senses": "Dark Sight",
  "languages": "Universal, Elven, Goblin",
  "stats": {
   "str": 8,
   "fin": 16,
   "fort": 20,
   "int": 48,
   "wits": 42,
   "cha": 14
  },
  "saves": {
   "mind": 24,
   "body": 13,
   "evasion": 11
  },
  "skills": {
   "Knowledge (Arcane)": 27,
   "Intuition": 24
  },
  "maxTurns": 1,
  "resistances": {
   "Necrotic": 10,
   "Cold": 10
  },
  "vulnerabilities": [],
  "immunities": [
   "Poison"
  ],
  "condImmunities": [
   "Bleeding",
   "Charmed",
   "Fearful",
   "Poisoned"
  ],
  "attacks": [],
  "actions": [
   {
    "name": "Crimson Lance",
    "ap": 4,
    "oncePerRound": false,
    "dc": 37,
    "save": "Resistance (Body)",
    "text": ", 20 meters Save: one creature makes a DC 37 Resistance (Body) save. Failure: 7d10 necrotic damage and Bleeding. Success: half damage, no bleeding."
   },
   {
    "name": "Blood Tide",
    "ap": 5,
    "oncePerRound": true,
    "dc": 37,
    "save": "Resistance (Body)",
    "text": ", once per round Save: each creature in a 10 meter cone makes a DC 37 Resistance (Body) save. Failure: 8d8 necrotic damage and Bleeding. Success: half damage, no bleeding."
   },
   {
    "name": "Drink Deep",
    "ap": 3,
    "oncePerRound": false,
    "dc": null,
    "save": null,
    "text": ", 20 meters One Bleeding creature takes 4d6 necrotic damage with no save. The Hemarch regains Health equal to the damage."
   }
  ],
  "abilities": [
   {
    "name": "Elder Blood",
    "isReaction": false,
    "text": "At the start of its turn it regains 10 Health, unless it took holy damage since its last turn."
   },
   {
    "name": "Holy Weakness",
    "isReaction": false,
    "text": "Holy damage hits its Health directly. In direct sunlight it can't regain Health."
   }
  ],
  "spells": {
   "mana": 76,
   "atk": 34,
   "dc": 37,
   "list": [
    "Minor (5 Mana): Curse",
    "Adept (10 Mana): Grave Chill",
    "Mark of the Pit",
    "Marionette Strings",
    "Night's Mantle",
    "Shadow Leap"
   ]
  },
  "maneuvers": null,
  "lore": "The oldest blood mages of the forest and Morgana's advisors. A Hemarch rarely leaves the manors. When one does, it comes to collect something the Dracul are owed.",
  "sprite": "assets/tokens/Elder Hemarch 8x.png"
 },
 {
  "id": "elder-matron",
  "name": "Elder Matron",
  "tier": "elite",
  "tr": 15,
  "budget": 15,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Lawful Evil",
  "av": 170,
  "ac": 27,
  "hp": 321,
  "hpDice": "15d10+239",
  "speeds": {
   "walk": 8
  },
  "senses": "Dark Sight",
  "languages": "Universal, Elven, Goblin",
  "stats": {
   "str": 8,
   "fin": 17,
   "fort": 20,
   "int": 43,
   "wits": 16,
   "cha": 51
  },
  "saves": {
   "mind": 11,
   "body": 13,
   "evasion": 11
  },
  "skills": {
   "Persuasion": 26,
   "Allure": 26,
   "Intimidate (Cha)": 26
  },
  "maxTurns": 1,
  "resistances": {
   "Necrotic": 15,
   "Cold": 10
  },
  "vulnerabilities": [],
  "immunities": [
   "Poison"
  ],
  "condImmunities": [
   "Bleeding",
   "Charmed",
   "Fearful",
   "Poisoned"
  ],
  "attacks": [
   {
    "name": "Withering Touch",
    "ap": 3,
    "isSpell": false,
    "atkMod": 43,
    "dice": "3d8+28",
    "dmgType": "necrotic",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hidden",
     "Deadly I. . The attack and damage below include it"
    ],
    "magicBonus": 7,
    "magicTraits": [
     "Entropic",
     "Life Draining",
     "Enchanted IV (ignores 20 resistance)"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Command",
    "ap": 3,
    "oncePerRound": false,
    "dc": 38,
    "save": "Resistance (Mind)",
    "text": ", 20 meters Save: one creature makes a DC 38 Resistance (Mind) save. Failure: Dominated by the Matron until the end of its next turn. Success: no effect."
   },
   {
    "name": "Call the Brood",
    "ap": 2,
    "oncePerRound": false,
    "dc": null,
    "save": null,
    "text": "Each Dracul ally within 30 meters moves up to its speed. This movement does not provoke opportunity attacks."
   }
  ],
  "abilities": [
   {
    "name": "Brood Mother",
    "isReaction": false,
    "text": "Dracul allies within 30 meters gain +2 to all saves."
   },
   {
    "name": "Elder Blood",
    "isReaction": false,
    "text": "At the start of its turn it regains 10 Health, unless it took holy damage since its last turn."
   },
   {
    "name": "Holy Weakness",
    "isReaction": false,
    "text": "Holy damage hits its Health directly. In direct sunlight it can't regain Health."
   }
  ],
  "spells": {
   "mana": 81,
   "atk": 36,
   "dc": 38,
   "list": [
    "Minor (5 Mana): Charm",
    "Adept (10 Mana): Cowardice",
    "Marionette Strings",
    "Major (20 Mana): Leech Positive Energy",
    "Mass Beguile"
   ]
  },
  "maneuvers": null,
  "lore": "An Elder who has turned more vampires than she can count. Matrons rule a manor and every village within a day's ride of it. Her children answer when she calls, and the villages send her tithes of blood without being asked.",
  "sprite": "assets/tokens/Elder Matron 8x.png"
 },
 {
  "id": "ember-mane-lynx",
  "name": "Ember-Mane Lynx",
  "tier": "minion",
  "tr": 3,
  "budget": 1.5,
  "size": "Medium",
  "type": "Magical Beast",
  "alignment": "Neutral",
  "av": 10,
  "ac": 15,
  "hp": 12,
  "hpDice": null,
  "speeds": {
   "walk": 8
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 9,
   "fin": 15,
   "fort": 10,
   "int": 9,
   "wits": 13,
   "cha": 9
  },
  "saves": {
   "mind": 3,
   "body": 2,
   "evasion": 4
  },
  "skills": {
   "Sneak": 4,
   "Sense Environment": 3,
   "Traverse (Fin)": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 10
  },
  "vulnerabilities": [
   "Cold"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Scorching Claws",
    "ap": 3,
    "isSpell": false,
    "atkMod": 6,
    "dice": "1d6+1",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Cinder Step",
    "isReaction": false,
    "text": "Leaves a brief trail of sparks; melee attackers take +1 Fire damage if they miss it."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Ember-Mane Lynx 8x.png"
 },
 {
  "id": "empty-void-mite",
  "name": "Empty Void-Mite",
  "tier": "minion",
  "tr": 3,
  "budget": 1.5,
  "size": "Tiny",
  "type": "Outsider",
  "alignment": "Chaotic Evil",
  "av": 20,
  "ac": 15,
  "hp": 11,
  "hpDice": null,
  "speeds": {
   "walk": 5,
   "fly": 6
  },
  "senses": "Normal Vision",
  "languages": "Void-Speech, Telepathy",
  "stats": {
   "str": 9,
   "fin": 15,
   "fort": 10,
   "int": 13,
   "wits": 9,
   "cha": 9
  },
  "saves": {
   "mind": 1,
   "body": 2,
   "evasion": 4
  },
  "skills": {
   "Sneak": 4,
   "Knowledge (Arcane)": 3,
   "Sense Environment": 1
  },
  "maxTurns": 1,
  "resistances": {
   "Magic": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [
   "Fearful"
  ],
  "attacks": [
   {
    "name": "Null Proboscis",
    "ap": 3,
    "isSpell": false,
    "atkMod": 6,
    "dice": "1d4+1",
    "dmgType": "True",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Entropy Bite",
    "isReaction": false,
    "text": "Targets hit lose 2 Magical Armor before taking damage."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Empty Void-Mite 8x.png"
 },
 {
  "id": "enslaver",
  "name": "Enslaver",
  "tier": "solo",
  "tr": 8,
  "budget": 16,
  "size": "Large",
  "type": "Fiend",
  "alignment": "Lawful Evil",
  "av": 80,
  "ac": 25,
  "hp": 128,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Dark Sight 30 m",
  "languages": "Bellsybabble, Universal",
  "stats": {
   "str": 30,
   "fin": 14,
   "fort": 24,
   "int": 12,
   "wits": 16,
   "cha": 30
  },
  "saves": {
   "mind": 8,
   "body": 12,
   "evasion": 7
  },
  "skills": {
   "Intimidate (Str)": 15,
   "Overpower": 15
  },
  "maxTurns": 2,
  "resistances": {
   "Fire": 10,
   "Slashing": 5
  },
  "vulnerabilities": [],
  "immunities": [
   "Unholy"
  ],
  "condImmunities": [
   "[[Charmed]]",
   "[[Fearful]]"
  ],
  "attacks": [
   {
    "name": "Barbed Chain",
    "ap": 3,
    "isSpell": false,
    "atkMod": 28,
    "dice": "2d8+19",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Hooked",
     "Cleave"
    ],
    "magicBonus": 8,
    "magicTraits": [
     "Unholy (+4d4 vs good-aligned creatures)",
     "Ensnaring (Pinned on a critical strike)",
     "Shattering (-1 AC",
     "movement and attacks)",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Shackle",
    "ap": 3,
    "oncePerRound": false,
    "dc": 25,
    "save": "Resistance (Body)",
    "text": "One creature grappled by the Enslaver makes a DC 25 Resistance (Body) save. Failure: it is [[Pinned]] and [[Slowed]] until it escapes the grapple. Success: no effect."
   },
   {
    "name": "Word of Bondage",
    "ap": 4,
    "oncePerRound": true,
    "dc": 25,
    "save": "Resistance (Mind)",
    "text": "Each enemy within 10 meters makes a DC 25 Resistance (Mind) save. Failure: 4d6 psychic damage and [[Dominated (Charmed)|Dominated]] until the end of its next turn. Success: half damage."
   },
   {
    "name": "Chain Sweep",
    "ap": 4,
    "oncePerRound": true,
    "dc": 25,
    "save": "Evasion",
    "text": "Each creature within 3 meters makes a DC 25 Evasion save. Failure: 4d6 slashing damage and [[Knocked Down]]. Success: half damage."
   }
  ],
  "abilities": [
   {
    "name": "Thrall Shield",
    "isReaction": false,
    "text": "Once per round, when an attack hits the Enslaver, it pulls a grappled or dominated creature into the way. That creature takes the hit instead."
   },
   {
    "name": "Mask of Bondage",
    "isReaction": false,
    "text": "Creatures that are charmed or dominated by the Enslaver have -2 on saves to end the effect."
   },
   {
    "name": "Shake It Off",
    "isReaction": false,
    "text": "At the start of each of its turns, the Enslaver ends one condition on itself."
   }
  ],
  "spells": {
   "mana": 46,
   "atk": 19,
   "dc": 25,
   "list": [
    "Minor: Curse",
    "Fiendish Beguile",
    "Charm",
    "Adept: Chains of Sin",
    "Marionette Strings",
    "Demonic Tether"
   ]
  },
  "maneuvers": null,
  "lore": "A fiend that trades in souls and service. The Enslaver hides its face behind an iron mask and drags its thralls behind it on barbed chains, sending them into battle first. It keeps every creature it breaks, and few of them ever ask to leave.",
  "sprite": "assets/tokens/Enslaver 8x.png"
 },
 {
  "id": "entropy-weaver",
  "name": "Entropy Weaver",
  "tier": "elite",
  "tr": 10,
  "budget": 10,
  "size": "Large",
  "type": "Outsider",
  "alignment": "Chaotic Evil",
  "av": 120,
  "ac": 22,
  "hp": 164,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 8
  },
  "senses": "Normal Vision",
  "languages": "Void-Speech, Telepathy",
  "stats": {
   "str": 18,
   "fin": 14,
   "fort": 16,
   "int": 32,
   "wits": 16,
   "cha": 28
  },
  "saves": {
   "mind": 9,
   "body": 9,
   "evasion": 8
  },
  "skills": {
   "Knowledge (Arcane)": 13,
   "Deception": 11,
   "Intimidate (Cha)": 11,
   "Sense Environment": 5,
   "Intuition": 5,
   "Inspect Object": 5,
   "Sneak": 4,
   "Traverse (Fin)": 4,
   "Persuasion": 11,
   "Balance": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Magic": 20,
   "Psychic": 15,
   "Cold": 15
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [
   "Fearful",
   "Charmed"
  ],
  "attacks": [
   {
    "name": "Unraveling Claw",
    "ap": 3,
    "isSpell": false,
    "atkMod": 21,
    "dice": "1d10+10",
    "dmgType": "True",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Piercing"
    ],
    "magicBonus": 5,
    "magicTraits": [
     "Phasing",
     "Entropic",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Reality Unravel",
    "ap": 4,
    "oncePerRound": true,
    "dc": 27,
    "save": "Resistance (Body)",
    "text": "Distorts a 4 m radius within 20 m; creatures take 4d8 True damage and are Cursed (save (DC 27 Resistance (Body)) for half and no Cursed)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 52,
   "atk": 22,
   "dc": 27,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Entropy Weaver 8x.png"
 },
 {
  "id": "fallen-eclipse-warden",
  "name": "Fallen Eclipse-Warden",
  "tier": "solo",
  "tr": 14,
  "budget": 28,
  "size": "Large",
  "type": "Angel",
  "alignment": "Lawful Evil",
  "av": 160,
  "ac": 31,
  "hp": 302,
  "hpDice": null,
  "speeds": {
   "walk": 7,
   "fly": 10
  },
  "senses": "Normal Vision",
  "languages": "Celestial, Universal",
  "stats": {
   "str": 51,
   "fin": 20,
   "fort": 24,
   "int": 41,
   "wits": 24,
   "cha": 20
  },
  "saves": {
   "mind": 15,
   "body": 15,
   "evasion": 13
  },
  "skills": {
   "Overpower": 22,
   "Intimidate (Cha)": 7,
   "Knowledge (Demonic)": 17,
   "Knowledge (Divine)": 17,
   "Endurance": 9,
   "Sense Environment": 9,
   "Intuition": 9,
   "Deception": 7,
   "Balance": 7,
   "Traverse (Str)": 22,
   "Heavy Object Interaction": 22,
   "Teamwork": 7,
   "Knowledge (Arcane)": 17,
   "Survival": 9
  },
  "maxTurns": 2,
  "resistances": {
   "Unholy": 25,
   "Cold": 15,
   "Magic": 10
  },
  "vulnerabilities": [
   "Holy"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Halberd",
    "ap": 3,
    "isSpell": false,
    "atkMod": 45,
    "dice": "1d10+31",
    "dmgType": "Slashing",
    "extra": [],
    "range": 2,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Heavy",
     "Deadly I",
     "Reach II",
     "Skilled"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Vorpal",
     "Unholy",
     "Shadow",
     "Shattering"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Void Eclipse",
    "ap": 4,
    "oncePerRound": true,
    "dc": 33,
    "save": "Resistance (Mind)",
    "text": "Blots out light in a 6 m radius; enemies take 5d10 Unholy damage and are Blind for 1 round (save (DC 33 Resistance (Mind)) for half and no Blind)."
   },
   {
    "name": "Hollow Wingbeat",
    "ap": 2,
    "oncePerRound": true,
    "dc": 38,
    "save": "Resistance (Body)",
    "text": "Adjacent enemies must save (DC 38 Resistance (Body)) or be Shoved 3 m and Slowed."
   }
  ],
  "abilities": [
   {
    "name": "Eclipse Shroud",
    "isReaction": false,
    "text": "Bright light within 15 meters becomes dim light, and dim light becomes darkness. The Warden sees normally through it."
   },
   {
    "name": "Fallen Grace",
    "isReaction": false,
    "text": "Holy damage hits the Warden directly as if it were evil, but it regains Health equal to half of any unholy damage it takes."
   },
   {
    "name": "Unbreakable Will",
    "isReaction": false,
    "text": "Once per round, when it fails a save, it succeeds instead."
   },
   {
    "name": "Hollow Wings",
    "isReaction": true,
    "text": "When a ranged attack targets it, the Warden folds its wings and imposes disadvantage on the attack."
   }
  ],
  "spells": {
   "mana": 69,
   "atk": 30,
   "dc": 33,
   "list": [
    "Minor: Dimming",
    "Gloom Veil",
    "Umbral Grasp",
    "Adept: Absolute Darkness",
    "Umbral Tether",
    "Major: Eclipse",
    "Shadow Champion"
   ]
  },
  "maneuvers": {
   "stamina": 79,
   "atk": 35,
   "dc": 38,
   "list": [
    "Polearm Mastery",
    "Overhead Cleave",
    "Shadow Strike"
   ]
  },
  "lore": "Once a guardian of the dawn, the Warden turned its face from the sun when its god fell silent. It now guards the dark against the light it used to serve.",
  "sprite": "assets/tokens/Fallen Eclipse-Warden 8x.png"
 },
 {
  "id": "fallen-hollow-seraph",
  "name": "Fallen Hollow-Seraph",
  "tier": "elite",
  "tr": 10,
  "budget": 10,
  "size": "Medium",
  "type": "Angel",
  "alignment": "Lawful Evil",
  "av": 40,
  "ac": 22,
  "hp": 164,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 8
  },
  "senses": "Normal Vision",
  "languages": "Celestial, Universal",
  "stats": {
   "str": 32,
   "fin": 14,
   "fort": 16,
   "int": 14,
   "wits": 16,
   "cha": 28
  },
  "saves": {
   "mind": 9,
   "body": 9,
   "evasion": 8
  },
  "skills": {
   "Intimidate (Cha)": 11,
   "Deception": 11,
   "Overpower": 13,
   "Knowledge (Divine)": 4,
   "Knowledge (Demonic)": 4,
   "Intuition": 5,
   "Endurance": 5,
   "Sense Environment": 5,
   "Balance": 4,
   "Teamwork": 11
  },
  "maxTurns": 1,
  "resistances": {
   "Unholy": 20,
   "Necrotic": 15
  },
  "vulnerabilities": [
   "Holy"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Claymore",
    "ap": 3,
    "isSpell": false,
    "atkMod": 27,
    "dice": "2d10+17",
    "dmgType": "Slashing",
    "extra": [],
    "range": 2,
    "ranged": false,
    "reach": 1,
    "traits": [
     "Heavy",
     "Cleave",
     "Reach I",
     "Skilled"
    ],
    "magicBonus": 5,
    "magicTraits": [
     "Unholy",
     "Shattering",
     "Shadow"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Severed Grace",
    "ap": 4,
    "oncePerRound": true,
    "dc": 25,
    "save": "Resistance (Mind)",
    "text": "Erupts in dark radiance (4 m radius) dealing 4d8 Unholy damage and Severed for 1 round (save (DC 25 Resistance (Mind)) for half and no Severed)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 48,
   "atk": 20,
   "dc": 25,
   "list": []
  },
  "maneuvers": {
   "stamina": 52,
   "atk": 22,
   "dc": 27,
   "list": []
  },
  "lore": "",
  "sprite": "assets/tokens/Fallen Hollow-Seraph 8x.png"
 },
 {
  "id": "fenland-snapping-crocodile",
  "name": "Fenland Snapping Crocodile",
  "tier": "elite",
  "tr": 4,
  "budget": 4,
  "size": "Large",
  "type": "Beast",
  "alignment": "Neutral",
  "av": 40,
  "ac": 17,
  "hp": 48,
  "hpDice": null,
  "speeds": {
   "walk": 4,
   "swim": 6
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 23,
   "fin": 11,
   "fort": 16,
   "int": 11,
   "wits": 11,
   "cha": 10
  },
  "saves": {
   "mind": 3,
   "body": 6,
   "evasion": 3
  },
  "skills": {
   "Sneak": 2,
   "Overpower": 8,
   "Sense Environment": 2,
   "Traverse (Str)": 8
  },
  "maxTurns": 1,
  "resistances": {
   "Slashing": 5
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Vice Jaws",
    "ap": 3,
    "isSpell": false,
    "atkMod": 13,
    "dice": "1d10+9",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked",
     "Deadly I"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Enchanted I",
     "Repelling"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Death Roll",
    "ap": 4,
    "oncePerRound": true,
    "dc": 19,
    "save": "Resistance (Body)",
    "text": "If grappling a target, twists violently; the target makes a save (DC 19 Resistance (Body)) or takes 3d6 Slashing damage and becomes Bleeding."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Fenland Snapping Crocodile 8x.png"
 },
 {
  "id": "fire-ember",
  "name": "Fire Ember",
  "tier": "minion",
  "tr": 1,
  "budget": 0.5,
  "size": "Small",
  "type": "Elemental",
  "alignment": "Neutral",
  "av": 10,
  "ac": 12,
  "hp": 2,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 4
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 8,
   "fin": 12,
   "fort": 9,
   "int": 10,
   "wits": 8,
   "cha": 8
  },
  "saves": {
   "mind": 0,
   "body": 0,
   "evasion": 2
  },
  "skills": {
   "Sneak": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 15
  },
  "vulnerabilities": [
   "Cold"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Spark Touch",
    "ap": 3,
    "isSpell": false,
    "atkMod": 3,
    "dice": "1d4+1",
    "dmgType": "Fire",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Flare Up",
    "isReaction": false,
    "text": "Deals +1 Fire damage when adjacent to another Fire Elemental."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Fire Ember 8x.png"
 },
 {
  "id": "flesh-stitched-hulk",
  "name": "Flesh-Stitched Hulk",
  "tier": "elite",
  "tr": 7,
  "budget": 7,
  "size": "Large",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 90,
  "ac": 24,
  "hp": 107,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 26,
   "fin": 13,
   "fort": 26,
   "int": 12,
   "wits": 14,
   "cha": 12
  },
  "saves": {
   "mind": 6,
   "body": 12,
   "evasion": 5
  },
  "skills": {
   "Overpower": 10,
   "Endurance": 10,
   "Heavy Object Interaction": 10,
   "Intimidate (Str)": 10,
   "Balance": 3,
   "Survival": 4,
   "Traverse (Str)": 10
  },
  "maxTurns": 1,
  "resistances": {
   "Air": 15,
   "Slashing": 10
  },
  "vulnerabilities": [
   "Fire"
  ],
  "immunities": [],
  "condImmunities": [
   "Poison"
  ],
  "attacks": [
   {
    "name": "Cleaver Fist",
    "ap": 3,
    "isSpell": false,
    "atkMod": 19,
    "dice": "1d12+12",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Heavy",
     "Cleave"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Forceful"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Galvanic Surge",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Whenever hit by Air damage, regains 10 Health and gains +1 AP on its next turn."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Flesh-Stitched Hulk 8x.png"
 },
 {
  "id": "frost-wisp",
  "name": "Frost Wisp",
  "tier": "minion",
  "tr": 2,
  "budget": 1,
  "size": "Small",
  "type": "Elemental",
  "alignment": "Neutral",
  "av": 0,
  "ac": 13,
  "hp": 6,
  "hpDice": null,
  "speeds": {
   "walk": 7,
   "fly": 7
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 9,
   "fin": 13,
   "fort": 9,
   "int": 9,
   "wits": 11,
   "cha": 9
  },
  "saves": {
   "mind": 2,
   "body": 1,
   "evasion": 3
  },
  "skills": {
   "Sense Environment": 2,
   "Sneak": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Cold": 15
  },
  "vulnerabilities": [
   "Fire"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Rime Shard",
    "ap": 3,
    "isSpell": false,
    "atkMod": 3,
    "dice": "1d6",
    "dmgType": "Cold",
    "extra": [],
    "range": 15,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Ranged (15)"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Chill Drift",
    "isReaction": false,
    "text": "Leaves frost behind; ground within 1 m is slippery."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Frost Wisp 8x.png"
 },
 {
  "id": "frost-bite-hippogriff",
  "name": "Frost-Bite Hippogriff",
  "tier": "elite",
  "tr": 4,
  "budget": 4,
  "size": "Large",
  "type": "Magical Beast",
  "alignment": "Neutral",
  "av": 10,
  "ac": 18,
  "hp": 41,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 9
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 20,
   "fin": 19,
   "fort": 11,
   "int": 11,
   "wits": 11,
   "cha": 10
  },
  "saves": {
   "mind": 3,
   "body": 3,
   "evasion": 7
  },
  "skills": {
   "Sense Environment": 2,
   "Traverse (Fin)": 6,
   "Balance": 6,
   "Survival": 2
  },
  "maxTurns": 1,
  "resistances": {
   "Cold": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Rime Talons",
    "ap": 3,
    "isSpell": false,
    "atkMod": 12,
    "dice": "1d8+8",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly I",
     "Light"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Freezing"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Gale Wingbeat",
    "ap": 2,
    "oncePerRound": true,
    "dc": 18,
    "save": "Resistance (Body)",
    "text": "Flaps freezing winds in a 4 m cone; creatures must save (DC 18 Resistance (Body)) or be Shoved 2 m and Slowed."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Frost-Bite Hippogriff 8x.png"
 },
 {
  "id": "frost-fox-yukionna",
  "name": "Frost-Fox Yukionna",
  "tier": "solo",
  "tr": 10,
  "budget": 20,
  "size": "Medium",
  "type": "Spirit",
  "alignment": "Chaotic Evil",
  "av": 120,
  "ac": 24,
  "hp": 155,
  "hpDice": null,
  "speeds": {
   "walk": 7,
   "fly": 8
  },
  "senses": "Normal Vision",
  "languages": "Sylvan, Universal",
  "stats": {
   "str": 17,
   "fin": 16,
   "fort": 19,
   "int": 32,
   "wits": 19,
   "cha": 37
  },
  "saves": {
   "mind": 10,
   "body": 10,
   "evasion": 9
  },
  "skills": {
   "Allure": 15,
   "Deception": 15,
   "Sneak": 5,
   "Knowledge (Spiritual)": 13,
   "Intuition": 6,
   "Sense Environment": 6,
   "Traverse (Fin)": 5,
   "Persuasion": 15,
   "Intimidate (Cha)": 15,
   "Balance": 5
  },
  "maxTurns": 2,
  "resistances": {
   "Cold": 25,
   "Psychic": 15
  },
  "vulnerabilities": [
   "Fire"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Glacial Caress",
    "ap": 3,
    "isSpell": false,
    "atkMod": 24,
    "dice": "1d10+14",
    "dmgType": "Cold",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 1,
    "traits": [
     "Light",
     "Deadly II",
     "Reach I"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Chilling",
     "Freezing",
     "Shadow",
     "Mind Piercing"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Blizzard Kiss",
    "ap": 4,
    "oncePerRound": true,
    "dc": 29,
    "save": "Resistance (Body)",
    "text": "Exhales a 6 m cone of whiteout frost; creatures take 4d8 Cold damage and become Freezing (save (DC 29 Resistance (Body)) for half and no Freezing)."
   },
   {
    "name": "Snowdrift Vanish",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Becomes Invisible in falling snow or mist and moves 6 m without provoking opportunity attacks."
   }
  ],
  "abilities": [
   {
    "name": "Snow Bride",
    "isReaction": false,
    "text": "The Yukionna is invisible in falling snow. A creature charmed by her takes 2d6 cold damage at the start of each of its turns."
   },
   {
    "name": "Fox Tricks",
    "isReaction": false,
    "text": "Three times per day she becomes a white fox, a snowdrift or a lost traveler. The disguise is perfect until she attacks."
   },
   {
    "name": "Unbreakable Will",
    "isReaction": false,
    "text": "Once per round, when she fails a save, she succeeds instead."
   },
   {
    "name": "Frozen Sigh",
    "isReaction": true,
    "text": "When a creature within 5 meters attacks her, she breathes on it. The creature makes a DC 29 Resistance (Body) save or is [[Freezing]] until the end of its next turn."
   }
  ],
  "spells": {
   "mana": 57,
   "atk": 24,
   "dc": 29,
   "list": [
    "Minor: Charm",
    "Chilling Touch",
    "Shards of Ice",
    "Adept: Soothing Fog",
    "Cowardice",
    "Ice Wall",
    "Major: Glacial Tomb"
   ]
  },
  "maneuvers": null,
  "lore": "Travelers caught in mountain blizzards sometimes meet a pale woman who asks them to rest. Those who sleep are found in spring, smiling and frozen.",
  "sprite": "assets/tokens/Frost-Fox Yukionna 8x.png"
 },
 {
  "id": "frost-needle-pine-walker",
  "name": "Frost-Needle Pine-Walker",
  "tier": "minion",
  "tr": 4,
  "budget": 2,
  "size": "Large",
  "type": "Plant",
  "alignment": "Neutral",
  "av": 30,
  "ac": 16,
  "hp": 21,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 21,
   "fin": 10,
   "fort": 15,
   "int": 9,
   "wits": 10,
   "cha": 9
  },
  "saves": {
   "mind": 3,
   "body": 5,
   "evasion": 3
  },
  "skills": {
   "Endurance": 4,
   "Overpower": 7,
   "Survival": 2,
   "Sneak": 2
  },
  "maxTurns": 1,
  "resistances": {
   "Cold": 15
  },
  "vulnerabilities": [
   "Fire"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Frozen Bough",
    "ap": 3,
    "isSpell": false,
    "atkMod": 10,
    "dice": "1d8+3",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Cleave"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Needle Burst",
    "isReaction": false,
    "text": "Adjacent melee attackers take 2 Piercing damage when they hit it."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Frost-Needle Pine-Walker 8x.png"
 },
 {
  "id": "fulgurite-storm-avatar",
  "name": "Fulgurite Storm-Avatar",
  "tier": "solo",
  "tr": 13,
  "budget": 26,
  "size": "Large",
  "type": "Elemental",
  "alignment": "Neutral",
  "av": 180,
  "ac": 38,
  "hp": 254,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 12
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 23,
   "fin": 39,
   "fort": 23,
   "int": 45,
   "wits": 22,
   "cha": 19
  },
  "saves": {
   "mind": 13,
   "body": 13,
   "evasion": 21
  },
  "skills": {
   "Knowledge (Arcane)": 19,
   "Sense Environment": 8,
   "Traverse (Fin)": 16,
   "Intuition": 8,
   "Balance": 16,
   "Endurance": 8,
   "Intimidate (Cha)": 6,
   "Knowledge (Nature)": 19,
   "Inspect Object": 8,
   "Teamwork": 6,
   "Survival": 8,
   "Deception": 6,
   "Persuasion": 6
  },
  "maxTurns": 2,
  "resistances": {
   "Air": 25,
   "Magic": 10
  },
  "vulnerabilities": [
   "Earth"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Arc-Lightning Lash",
    "ap": 3,
    "isSpell": false,
    "atkMod": 39,
    "dice": "2d8+25",
    "dmgType": "Air",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 3,
    "traits": [
     "Reach III",
     "Cleave",
     "Deadly I"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Stormcaller",
     "Homing",
     "Phantom",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Chain Tempest",
    "ap": 4,
    "oncePerRound": true,
    "dc": 34,
    "save": "Evasion",
    "text": "Fires forked lightning hitting up to 4 creatures within 20 m for 5d8 Air damage and Shocked (save (DC 34 Evasion) for half and no Shocked)."
   },
   {
    "name": "Static Blink",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Teleports 8 m as a bolt of lightning."
   }
  ],
  "abilities": [
   {
    "name": "Living Lightning",
    "isReaction": false,
    "text": "The Avatar moves through metal and water as if they were open air. Creatures in metal armor have disadvantage on saves against its air damage."
   },
   {
    "name": "Static Field",
    "isReaction": false,
    "text": "Creatures that start their turn within 5 meters take 3d6 air damage and cannot take reactions until their next turn."
   },
   {
    "name": "Second Phase",
    "isReaction": false,
    "text": "At half Health it splits into a storm. Chain Tempest jumps to two more targets each time it is used."
   },
   {
    "name": "Arc Discharge",
    "isReaction": true,
    "text": "When it takes damage from a melee attack, lightning arcs into the attacker for 2d10 air damage."
   }
  ],
  "spells": {
   "mana": 71,
   "atk": 31,
   "dc": 34,
   "list": [
    "Minor: Lightning Bolt",
    "Shocking Touch",
    "Static Cling",
    "Adept: Lightning Spear",
    "Electric Pulse",
    "Static Charge",
    "Major: Thunderclap Step",
    "Eye of the Storm",
    "Grand: Endless Lightning"
   ]
  },
  "maneuvers": null,
  "lore": "When lightning strikes the same sand three times, the glass it leaves behind sometimes wakes. The Storm-Avatar is that glass given a storm's temper.",
  "sprite": "assets/tokens/Fulgurite Storm-Avatar 8x.png"
 },
 {
  "id": "gale-zephyr-sprite",
  "name": "Gale Zephyr-Sprite",
  "tier": "minion",
  "tr": 3,
  "budget": 1.5,
  "size": "Small",
  "type": "Elemental",
  "alignment": "Neutral",
  "av": 10,
  "ac": 15,
  "hp": 11,
  "hpDice": null,
  "speeds": {
   "walk": 9,
   "fly": 9
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 9,
   "fin": 15,
   "fort": 10,
   "int": 9,
   "wits": 9,
   "cha": 13
  },
  "saves": {
   "mind": 1,
   "body": 2,
   "evasion": 4
  },
  "skills": {
   "Traverse (Fin)": 4,
   "Sneak": 4,
   "Balance": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Air": 15
  },
  "vulnerabilities": [
   "Earth"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Wind Slash",
    "ap": 3,
    "isSpell": false,
    "atkMod": 6,
    "dice": "1d4+1",
    "dmgType": "Air",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Tailwind",
    "isReaction": false,
    "text": "Allies starting their turn within 2 m gain +1 m movement."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Gale Zephyr-Sprite 8x.png"
 },
 {
  "id": "gale-feather-roc",
  "name": "Gale-Feather Roc",
  "tier": "solo",
  "tr": 12,
  "budget": 24,
  "size": "Giant",
  "type": "Magical Beast",
  "alignment": "Neutral",
  "av": 70,
  "ac": 37,
  "hp": 235,
  "hpDice": null,
  "speeds": {
   "walk": 4,
   "fly": 14
  },
  "senses": "Sharp Sight 60 m",
  "languages": "Universal",
  "stats": {
   "str": 50,
   "fin": 37,
   "fort": 22,
   "int": 18,
   "wits": 21,
   "cha": 18
  },
  "saves": {
   "mind": 12,
   "body": 13,
   "evasion": 20
  },
  "skills": {
   "Overpower": 22,
   "Sense Environment": 7,
   "Traverse (Fin)": 15,
   "Intimidate (Str)": 22,
   "Balance": 15,
   "Endurance": 8,
   "Survival": 7,
   "Heavy Object Interaction": 22,
   "Traverse (Str)": 22,
   "Intuition": 7,
   "Sneak": 15,
   "Teamwork": 6
  },
  "maxTurns": 2,
  "resistances": {
   "Air": 20,
   "Slashing": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Titan Talons",
    "ap": 3,
    "isSpell": false,
    "atkMod": 44,
    "dice": "2d10+31",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Hooked",
     "Deadly II"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Forceful",
     "Stormcaller",
     "Homing",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Hurricane Wingbeat",
    "ap": 4,
    "oncePerRound": true,
    "dc": 37,
    "save": "Resistance (Body)",
    "text": "Creates a 8 m cone of tempest wind; creatures take 5d8 Air damage and are Shoved 6 m and Knocked Down (save (DC 37 Resistance (Body)) for half and no Shoved)."
   },
   {
    "name": "Sky Drop",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Flies 10 m upward while carrying a grappled target and drops them."
   }
  ],
  "abilities": [
   {
    "name": "Wind Rider",
    "isReaction": false,
    "text": "The roc cannot be knocked down or pushed while flying. Ranged attacks against it beyond 20 meters have disadvantage."
   },
   {
    "name": "Carry Off",
    "isReaction": false,
    "text": "The roc carries a grappled creature of Large size or smaller while flying at full speed."
   },
   {
    "name": "Unbreakable Will",
    "isReaction": false,
    "text": "Once per round, when it fails a save, it succeeds instead."
   },
   {
    "name": "Buffeting Gale",
    "isReaction": true,
    "text": "When a creature flies within 10 meters, the roc beats its wings. The creature makes a DC 37 Evasion save or is pushed 10 meters and falls."
   }
  ],
  "spells": null,
  "maneuvers": {
   "stamina": 74,
   "atk": 33,
   "dc": 37,
   "list": [
    "Bull Rush",
    "Battle Stomp",
    "Skyfall"
   ]
  },
  "lore": "Rocs nest on peaks above the cloudline and hunt mammoths and whales. A shadow the size of a village is the only warning before one dives.",
  "sprite": "assets/tokens/Gale-Feather Roc 8x.png"
 },
 {
  "id": "gallow-crow-carrion",
  "name": "Gallow-Crow Carrion",
  "tier": "minion",
  "tr": 2,
  "budget": 1,
  "size": "Small",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 0,
  "ac": 13,
  "hp": 6,
  "hpDice": null,
  "speeds": {
   "walk": 2,
   "fly": 8
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 9,
   "fin": 13,
   "fort": 9,
   "int": 9,
   "wits": 11,
   "cha": 9
  },
  "saves": {
   "mind": 2,
   "body": 1,
   "evasion": 3
  },
  "skills": {
   "Sense Environment": 2,
   "Traverse (Fin)": 3
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [
   "Poison"
  ],
  "attacks": [
   {
    "name": "Bone Beak",
    "ap": 3,
    "isSpell": false,
    "atkMod": 4,
    "dice": "1d4+1",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly I"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Eye Peck",
    "isReaction": false,
    "text": "Deals +2 damage against targets that are Bleeding or Blind."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Gallow-Crow Carrion 8x.png"
 },
 {
  "id": "gilded-baku-dream-eater",
  "name": "Gilded Baku Dream-Eater",
  "tier": "elite",
  "tr": 9,
  "budget": 9,
  "size": "Large",
  "type": "Spirit",
  "alignment": "Neutral Good",
  "av": 90,
  "ac": 20,
  "hp": 138,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 7
  },
  "senses": "Normal Vision",
  "languages": "Sylvan, Universal",
  "stats": {
   "str": 18,
   "fin": 14,
   "fort": 15,
   "int": 26,
   "wits": 30,
   "cha": 14
  },
  "saves": {
   "mind": 15,
   "body": 7,
   "evasion": 7
  },
  "skills": {
   "Knowledge (Spiritual)": 10,
   "Intuition": 12,
   "Sense Environment": 12,
   "Deception": 4,
   "Persuasion": 4,
   "Knowledge (Arcane)": 10,
   "Sneak": 4,
   "Endurance": 4,
   "Overpower": 6
  },
  "maxTurns": 1,
  "resistances": {
   "Psychic": 20,
   "Magic": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Trunk Slam",
    "ap": 3,
    "isSpell": false,
    "atkMod": 18,
    "dice": "1d10+9",
    "dmgType": "Psychic",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 1,
    "traits": [
     "Reach I",
     "Hooked"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Mind Piercing"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Devour Nightmare",
    "ap": 4,
    "oncePerRound": true,
    "dc": 25,
    "save": "Resistance (Mind)",
    "text": "Targets a 4 m radius within 15 m; creatures take 4d6 Psychic damage and become Tired (save (DC 25 Resistance (Mind)) for half)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 48,
   "atk": 20,
   "dc": 25,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Gilded Baku Dream-Eater 8x.png"
 },
 {
  "id": "gilded-war-ram",
  "name": "Gilded War-Ram",
  "tier": "minion",
  "tr": 2,
  "budget": 1,
  "size": "Medium",
  "type": "Beast",
  "alignment": "Neutral",
  "av": 10,
  "ac": 12,
  "hp": 8,
  "hpDice": null,
  "speeds": {
   "walk": 7,
   "climb": 4
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 13,
   "fin": 9,
   "fort": 11,
   "int": 9,
   "wits": 9,
   "cha": 9
  },
  "saves": {
   "mind": 1,
   "body": 2,
   "evasion": 1
  },
  "skills": {
   "Balance": 1,
   "Traverse (Str)": 3
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Skull Bash",
    "ap": 3,
    "isSpell": false,
    "atkMod": 4,
    "dice": "1d6+1",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Brittle"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Sure-Footed",
    "isReaction": false,
    "text": "Gains +4 to Balance checks on rocky or steep terrain."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Gilded War-Ram 8x.png"
 },
 {
  "id": "glacier-frost-dragon",
  "name": "Glacier Frost-Dragon",
  "tier": "solo",
  "tr": 12,
  "budget": 24,
  "size": "Giant",
  "type": "Draconid",
  "alignment": "Chaotic Evil",
  "av": 150,
  "ac": 36,
  "hp": 243,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 11,
   "swim": 7
  },
  "senses": "Blindsight 20 m, Dark Sight 40 m",
  "languages": "Draconic, Universal",
  "stats": {
   "str": 51,
   "fin": 19,
   "fort": 38,
   "int": 18,
   "wits": 22,
   "cha": 18
  },
  "saves": {
   "mind": 13,
   "body": 21,
   "evasion": 11
  },
  "skills": {
   "Overpower": 22,
   "Intimidate (Str)": 22,
   "Endurance": 16,
   "Sense Environment": 8,
   "Survival": 8,
   "Traverse (Str)": 22,
   "Balance": 6,
   "Heavy Object Interaction": 22,
   "Knowledge (Nature)": 6,
   "Intuition": 8,
   "Knowledge (History)": 6,
   "Teamwork": 6
  },
  "maxTurns": 2,
  "resistances": {
   "Cold": 25,
   "Piercing": 10
  },
  "vulnerabilities": [
   "Fire"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Rime Maw",
    "ap": 3,
    "isSpell": false,
    "atkMod": 43,
    "dice": "2d10+31",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Deadly II",
     "Hooked"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Freezing",
     "Chilling",
     "Vorpal"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Permafrost Breath",
    "ap": 4,
    "oncePerRound": true,
    "dc": 31,
    "save": "Resistance (Body)",
    "text": "Exhales an 8 m cone of absolute frost; creatures take 5d8 Cold damage and become Freezing (save (DC 31 Resistance (Body)) for half and no Freezing)."
   },
   {
    "name": "Tail Sweep",
    "ap": 2,
    "oncePerRound": true,
    "dc": 37,
    "save": "Evasion",
    "text": "Sweeps tail in a 4 m arc; enemies take 2d8 Bludgeoning damage and are Knocked Down (save (DC 37 Evasion) resists)."
   }
  ],
  "abilities": [
   {
    "name": "Ice Walker",
    "isReaction": false,
    "text": "The dragon moves across ice without slipping and climbs ice walls at its walking speed."
   },
   {
    "name": "Frozen Heart",
    "isReaction": false,
    "text": "Cold damage heals the dragon instead of harming it."
   },
   {
    "name": "Second Phase",
    "isReaction": false,
    "text": "At half Health it encases itself in ice for one round, gaining 50 temporary Health. Permafrost Breath recharges when the ice breaks."
   },
   {
    "name": "Frost Scales",
    "isReaction": true,
    "text": "When a creature hits it with a melee attack, the attacker makes a DC 31 Resistance (Body) save or is [[Freezing]] until the end of its next turn."
   }
  ],
  "spells": {
   "mana": 46,
   "atk": 19,
   "dc": 23,
   "list": [
    "Minor: Shards of Ice",
    "Freeze Liquid",
    "Adept: Ice Wall",
    "Ice Spikes"
   ]
  },
  "maneuvers": {
   "stamina": 75,
   "atk": 33,
   "dc": 37,
   "list": [
    "Battle Stomp",
    "Frostbite Fang",
    "Trembling Rage"
   ]
  },
  "lore": "Frost-dragons sleep inside glaciers and wake when the ice begins to melt. They blame whoever is nearest for the warmth.",
  "sprite": "assets/tokens/Glacier Frost-Dragon 8x.png"
 },
 {
  "id": "glacier-ice-monolith",
  "name": "Glacier Ice-Monolith",
  "tier": "elite",
  "tr": 7,
  "budget": 7,
  "size": "Large",
  "type": "Elemental",
  "alignment": "Neutral",
  "av": 90,
  "ac": 24,
  "hp": 107,
  "hpDice": null,
  "speeds": {
   "walk": 4
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 26,
   "fin": 13,
   "fort": 26,
   "int": 12,
   "wits": 14,
   "cha": 12
  },
  "saves": {
   "mind": 6,
   "body": 12,
   "evasion": 5
  },
  "skills": {
   "Endurance": 10,
   "Overpower": 10,
   "Heavy Object Interaction": 10,
   "Intimidate (Str)": 10,
   "Balance": 3,
   "Sense Environment": 4,
   "Traverse (Str)": 10
  },
  "maxTurns": 1,
  "resistances": {
   "Cold": 20,
   "Piercing": 10
  },
  "vulnerabilities": [
   "Fire"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Glacial Fist",
    "ap": 3,
    "isSpell": false,
    "atkMod": 19,
    "dice": "1d12+12",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Heavy",
     "Cleave"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Chilling"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Permafrost Aura",
    "ap": 2,
    "oncePerRound": true,
    "dc": 22,
    "save": "Resistance (Body)",
    "text": "Creatures within 3 m must save (DC 22 Resistance (Body)) or become Slowed until the start of the Monolith's next turn."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Glacier Ice-Monolith 8x.png"
 },
 {
  "id": "glass-winged-nightjar",
  "name": "Glass-Winged Nightjar",
  "tier": "minion",
  "tr": 3,
  "budget": 1.5,
  "size": "Small",
  "type": "Cryptid",
  "alignment": "Neutral",
  "av": 10,
  "ac": 15,
  "hp": 11,
  "hpDice": null,
  "speeds": {
   "walk": 2,
   "fly": 8
  },
  "senses": "Dark Sight 20 m",
  "languages": "Universal",
  "stats": {
   "str": 9,
   "fin": 15,
   "fort": 10,
   "int": 9,
   "wits": 13,
   "cha": 9
  },
  "saves": {
   "mind": 3,
   "body": 2,
   "evasion": 4
  },
  "skills": {
   "Sneak": 4,
   "Sense Environment": 3,
   "Traverse (Fin)": 4
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Silent Beak",
    "ap": 3,
    "isSpell": false,
    "atkMod": 6,
    "dice": "1d4+1",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly I"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Mute Flight",
    "isReaction": false,
    "text": "Gains +3 to Sneak checks while flying."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Glass-Winged Nightjar 8x.png"
 },
 {
  "id": "gloom-pelt-panther",
  "name": "Gloom-Pelt Panther",
  "tier": "elite",
  "tr": 5,
  "budget": 5,
  "size": "Large",
  "type": "Magical Beast",
  "alignment": "Neutral",
  "av": 20,
  "ac": 21,
  "hp": 57,
  "hpDice": null,
  "speeds": {
   "walk": 9,
   "climb": 6
  },
  "senses": "Dark Sight 20 m",
  "languages": "Universal",
  "stats": {
   "str": 15,
   "fin": 22,
   "fort": 12,
   "int": 11,
   "wits": 18,
   "cha": 11
  },
  "saves": {
   "mind": 7,
   "body": 4,
   "evasion": 9
  },
  "skills": {
   "Sneak": 8,
   "Traverse (Fin)": 8,
   "Sense Environment": 6,
   "Balance": 8,
   "Survival": 6
  },
  "maxTurns": 1,
  "resistances": {
   "Psychic": 5
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Phase Claws",
    "ap": 3,
    "isSpell": false,
    "atkMod": 15,
    "dice": "1d8+9",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Deadly II"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Shadow",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Shadow Flicker",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Teleports up to 5 m between dim-lit spaces without provoking opportunity attacks and gains Unaware against targets that fail Sense Environment."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Gloom-Pelt Panther 8x.png"
 },
 {
  "id": "goblin-brute",
  "name": "Goblin Brute",
  "tier": "elite",
  "tr": 2,
  "budget": 2,
  "size": "Small",
  "type": "Humanoid",
  "alignment": "Neutral Evil",
  "av": 30,
  "ac": 15,
  "hp": 17,
  "hpDice": "2d8+8",
  "speeds": {
   "walk": 4
  },
  "senses": "Dark Sight",
  "languages": "Goblin",
  "stats": {
   "str": 16,
   "fin": 10,
   "fort": 14,
   "int": 8,
   "wits": 8,
   "cha": 8
  },
  "saves": {
   "mind": 1,
   "body": 4,
   "evasion": 2
  },
  "skills": {
   "Overpower": 6
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Spiked Club",
    "ap": 3,
    "isSpell": false,
    "atkMod": 8,
    "dice": "1d8+5",
    "dmgType": "bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Simple. . The attack and damage below include it",
     "plus +1 attack from Accuracy"
    ],
    "magicBonus": 1,
    "magicTraits": [
     "Accuracy I (+1 attack)"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Shove",
    "ap": 2,
    "oncePerRound": false,
    "dc": 15,
    "save": "Overpower",
    "text": "One creature within 1 meter makes a DC 15 Overpower check or becomes Shoved."
   }
  ],
  "abilities": [
   {
    "name": "Doorway Guard",
    "isReaction": false,
    "text": "While the Brute stands in a doorway or corridor, creatures can't move past it without first Shoving it."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Goblin Brute 8x.png"
 },
 {
  "id": "goblin-hexer",
  "name": "Goblin Hexer",
  "tier": "elite",
  "tr": 2,
  "budget": 2,
  "size": "Small",
  "type": "Humanoid",
  "alignment": "Chaotic Evil",
  "av": 50,
  "ac": 13,
  "hp": 12,
  "hpDice": "2d6+5",
  "speeds": {
   "walk": 4
  },
  "senses": "Dark Sight",
  "languages": "Goblin, Universal",
  "stats": {
   "str": 8,
   "fin": 12,
   "fort": 8,
   "int": 18,
   "wits": 10,
   "cha": 8
  },
  "saves": {
   "mind": 2,
   "body": 1,
   "evasion": 3
  },
  "skills": {},
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Hex Bolt",
    "ap": 3,
    "isSpell": true,
    "atkMod": 7,
    "dice": "1d10",
    "dmgType": "psychic",
    "extra": [],
    "range": 15,
    "ranged": true,
    "reach": 0,
    "traits": [],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Bone Totem",
    "isReaction": false,
    "text": "While the Hexer lives, goblins within 10 meters gain +1 to attack rolls."
   }
  ],
  "spells": {
   "mana": 22,
   "atk": 6,
   "dc": 15,
   "list": [
    "Necrotic Ray",
    "Curse"
   ]
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Goblin Hexer 8x.png"
 },
 {
  "id": "goblin-skulker",
  "name": "Goblin Skulker",
  "tier": "elite",
  "tr": 1,
  "budget": 1,
  "size": "Small",
  "type": "Humanoid",
  "alignment": "Neutral Evil",
  "av": 10,
  "ac": 14,
  "hp": 6,
  "hpDice": "1d6+3",
  "speeds": {
   "walk": 4
  },
  "senses": "Dark Sight",
  "languages": "Goblin, Universal",
  "stats": {
   "str": 8,
   "fin": 15,
   "fort": 10,
   "int": 8,
   "wits": 8,
   "cha": 8
  },
  "saves": {
   "mind": 0,
   "body": 1,
   "evasion": 3
  },
  "skills": {
   "Sneak": 4
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Rusty Knife",
    "ap": 3,
    "isSpell": false,
    "atkMod": 4,
    "dice": "1d4+3",
    "dmgType": "piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Hidden"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   },
   {
    "name": "Thrown Rock",
    "ap": 2,
    "isSpell": false,
    "atkMod": 4,
    "dice": "1d4",
    "dmgType": "bludgeoning",
    "extra": [],
    "range": 10,
    "ranged": true,
    "reach": 0,
    "traits": [],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Scatter",
    "isReaction": false,
    "text": "When an ally goblin within 5 meters drops to 0 Health, the Skulker moves 2 meters away for free."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Goblin Skulker 8x.png"
 },
 {
  "id": "gorge-terror-bird",
  "name": "Gorge Terror-Bird",
  "tier": "minion",
  "tr": 4,
  "budget": 2,
  "size": "Large",
  "type": "Beast",
  "alignment": "Neutral",
  "av": 10,
  "ac": 17,
  "hp": 20,
  "hpDice": null,
  "speeds": {
   "walk": 9
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 18,
   "fin": 17,
   "fort": 10,
   "int": 10,
   "wits": 10,
   "cha": 9
  },
  "saves": {
   "mind": 3,
   "body": 3,
   "evasion": 6
  },
  "skills": {
   "Traverse (Fin)": 5,
   "Sense Environment": 2,
   "Balance": 5,
   "Survival": 2
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Axe Beak",
    "ap": 3,
    "isSpell": false,
    "atkMod": 9,
    "dice": "1d8+2",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly I"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Sprint Pursuit",
    "isReaction": false,
    "text": "Moves 2 m toward the nearest enemy whenever an ally drops to 0 HP."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Gorge Terror-Bird 8x.png"
 },
 {
  "id": "gorger-glutton-demon",
  "name": "Gorger Glutton-Demon",
  "tier": "elite",
  "tr": 6,
  "budget": 6,
  "size": "Large",
  "type": "Fiend",
  "alignment": "Chaotic Evil",
  "av": 70,
  "ac": 22,
  "hp": 85,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "Infernal, Universal",
  "stats": {
   "str": 24,
   "fin": 12,
   "fort": 23,
   "int": 12,
   "wits": 13,
   "cha": 12
  },
  "saves": {
   "mind": 5,
   "body": 10,
   "evasion": 5
  },
  "skills": {
   "Overpower": 9,
   "Endurance": 8,
   "Heavy Object Interaction": 9,
   "Intimidate (Str)": 9,
   "Knowledge (Demonic)": 3,
   "Survival": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Poison": 15,
   "Unholy": 10
  },
  "vulnerabilities": [
   "Holy"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Gullet Maw",
    "ap": 3,
    "isSpell": false,
    "atkMod": 17,
    "dice": "1d10+11",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked",
     "Cleave"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Corrosive",
     "Repelling"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Swallow Whole",
    "ap": 4,
    "oncePerRound": true,
    "dc": 21,
    "save": "Evasion",
    "text": "Attempts to swallow a grappled Medium or smaller creature; on failed save (DC 21 Evasion), target is Blind, Pinned, and takes 2d8 Poison damage each turn."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Gorger Glutton-Demon 8x.png"
 },
 {
  "id": "grand-arch-enchanter",
  "name": "Grand Arch-Enchanter",
  "tier": "solo",
  "tr": 15,
  "budget": 30,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Neutral",
  "av": 210,
  "ac": 32,
  "hp": 309,
  "hpDice": null,
  "speeds": {
   "walk": 6
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 21,
   "fin": 21,
   "fort": 26,
   "int": 51,
   "wits": 45,
   "cha": 21
  },
  "saves": {
   "mind": 25,
   "body": 16,
   "evasion": 13
  },
  "skills": {
   "Knowledge (Arcane)": 22,
   "Knowledge (History)": 22,
   "Inspect Object": 19,
   "Intuition": 19,
   "Persuasion": 7,
   "Sense Environment": 19,
   "Deception": 7,
   "Knowledge (Spiritual)": 22,
   "Knowledge (Divine)": 22,
   "Knowledge (Demonic)": 22,
   "Endurance": 10,
   "Balance": 7,
   "Teamwork": 7,
   "Survival": 19,
   "Sleight of Hand": 7
  },
  "maxTurns": 2,
  "resistances": {
   "Magic": 20,
   "Psychic": 15
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Rapier",
    "ap": 3,
    "isSpell": false,
    "atkMod": 31,
    "dice": "1d6+16",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Deadly"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Arcane",
     "Dispelling",
     "Teleporting"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Arcane Cataclysm",
    "ap": 4,
    "oncePerRound": true,
    "dc": 38,
    "save": "Evasion",
    "text": "Detonates a 6 m radius sphere within 25 m for 6d8 Magic damage and dispels one active buff (save (DC 38 Evasion) for half)."
   },
   {
    "name": "Mirror Ward",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Creates shimmering wards granting +4 AC and +4 Evasion until the start of his next turn."
   }
  ],
  "abilities": [
   {
    "name": "Spell Mastery",
    "isReaction": false,
    "text": "Three times per day the Arch-Enchanter casts an Adept or lower spell for 0 Mana and 2 AP."
   },
   {
    "name": "Glamoured",
    "isReaction": false,
    "text": "Creatures that have not seen through her illusions have disadvantage on their first attack against her each round."
   },
   {
    "name": "Second Phase",
    "isReaction": false,
    "text": "At half Health she splits into three copies. Two are illusions with 1 Health that copy her actions. Attacks have a one-in-three chance to hit the real one."
   },
   {
    "name": "Counterspell",
    "isReaction": true,
    "text": "When a creature within 30 meters casts a spell, she makes a contested spell attack. If she wins, the spell fails and the Mana is spent."
   }
  ],
  "spells": {
   "mana": 81,
   "atk": 36,
   "dc": 38,
   "list": [
    "Minor: Charm",
    "Hypnosis",
    "Phantom Orchestra",
    "Adept: Marionette Strings",
    "Waking Dream",
    "Phantom Duplicates",
    "Major: Mass Beguile",
    "Alter Memories",
    "Grand: Memory Architect"
   ]
  },
  "maneuvers": null,
  "lore": "The Arch-Enchanters advise kings and quietly decide what those kings remember. A court with one in it rarely notices, which is the point.",
  "sprite": "assets/tokens/Grand Arch-Enchanter 8x.png"
 },
 {
  "id": "grave-bell-lantern-spirit",
  "name": "Grave-Bell Lantern Spirit",
  "tier": "minion",
  "tr": 6,
  "budget": 3,
  "size": "Medium",
  "type": "Spirit",
  "alignment": "Chaotic Neutral",
  "av": 10,
  "ac": 15,
  "hp": 33,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 6
  },
  "senses": "Normal Vision",
  "languages": "Sylvan, Universal",
  "stats": {
   "str": 10,
   "fin": 10,
   "fort": 11,
   "int": 10,
   "wits": 21,
   "cha": 18
  },
  "saves": {
   "mind": 9,
   "body": 4,
   "evasion": 4
  },
  "skills": {
   "Knowledge (Spiritual)": 2,
   "Intimidate (Cha)": 6,
   "Sense Environment": 7,
   "Sneak": 2,
   "Intuition": 7,
   "Deception": 6
  },
  "maxTurns": 1,
  "resistances": {
   "Necrotic": 15,
   "Psychic": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Toll Bolt",
    "ap": 3,
    "isSpell": false,
    "atkMod": 12,
    "dice": "1d8+3",
    "dmgType": "Psychic",
    "extra": [],
    "range": 15,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Ranged (15)"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Mournful Chime",
    "isReaction": false,
    "text": "Allies within 5 m gain +1 to Resistance (Mind) checks."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Grave-Bell Lantern Spirit 8x.png"
 },
 {
  "id": "greed-fiend",
  "name": "Greed Fiend",
  "tier": "elite",
  "tr": 4,
  "budget": 4,
  "size": "Medium",
  "type": "Fiend",
  "alignment": "Neutral Evil",
  "av": 30,
  "ac": 19,
  "hp": 39,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Dark Sight 20 m",
  "languages": "Bellsybabble, Universal",
  "stats": {
   "str": 18,
   "fin": 16,
   "fort": 14,
   "int": 10,
   "wits": 12,
   "cha": 8
  },
  "saves": {
   "mind": 4,
   "body": 5,
   "evasion": 6
  },
  "skills": {
   "Sleight of Hand": 6,
   "Sense Environment": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 5,
   "Cold": 5
  },
  "vulnerabilities": [],
  "immunities": [
   "Unholy"
  ],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Grasping Claws",
    "ap": 3,
    "isSpell": false,
    "atkMod": 12,
    "dice": "1d8+7",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked",
     "Deadly I"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Venomous (+1d8 poison)",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Greed's Gamble",
    "ap": 4,
    "oncePerRound": true,
    "dc": 17,
    "save": "Evasion",
    "text": "One creature within 5 meters makes a DC 17 Evasion save. Failure: 2d6 poison damage, [[Poisoned]] for 1 minute, and it gains the curse Greed's Gamble: every die it rolls or is subjected to grows one size, up to a d20. It repeats the save at the end of each of its turns. Success: half damage."
   },
   {
    "name": "Pilfer",
    "ap": 2,
    "oncePerRound": false,
    "dc": null,
    "save": null,
    "text": "The fiend makes a Sleight of Hand check against an adjacent creature's Sense Environment. On a success it steals one unequipped item or a purse of gold."
   }
  ],
  "abilities": [
   {
    "name": "Gold Sense",
    "isReaction": false,
    "text": "The fiend knows the location of all gold and gems within 30 meters."
   },
   {
    "name": "Hoarder",
    "isReaction": false,
    "text": "The fiend gains +2 on attack rolls against a creature carrying more gold than it."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "A lesser fiend that serves [[Greed|Thalzin, the Sin of Greed]] and the [[Baron of Greed]]. Greed fiends crawl out of vaults and treasuries, grabbing anything that glitters.",
  "sprite": "assets/tokens/Greed Fiend 8x.png"
 },
 {
  "id": "guild-duelist",
  "name": "Guild Duelist",
  "tier": "elite",
  "tr": 4,
  "budget": 4,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Neutral",
  "av": 10,
  "ac": 18,
  "hp": 37,
  "hpDice": null,
  "speeds": {
   "walk": 7
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 11,
   "fin": 19,
   "fort": 11,
   "int": 10,
   "wits": 11,
   "cha": 16
  },
  "saves": {
   "mind": 3,
   "body": 3,
   "evasion": 7
  },
  "skills": {
   "Balance": 6,
   "Deception": 5,
   "Sleight of Hand": 6,
   "Intuition": 2
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Arming Sword",
    "ap": 3,
    "isSpell": false,
    "atkMod": 12,
    "dice": "1d8+7",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly I"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Accuracy I",
     "Guiding"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Riposte Stance",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "As a reaction when missed by a melee attack, makes one Arming Sword attack against the attacker."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": {
   "stamina": 27,
   "atk": 9,
   "dc": 17,
   "list": []
  },
  "lore": "",
  "sprite": "assets/tokens/Guild Duelist 8x.png"
 },
 {
  "id": "gutter-acid-ooze",
  "name": "Gutter Acid-Ooze",
  "tier": "minion",
  "tr": 1,
  "budget": 0.5,
  "size": "Small",
  "type": "Slime",
  "alignment": "Neutral",
  "av": 20,
  "ac": 12,
  "hp": 3,
  "hpDice": null,
  "speeds": {
   "walk": 3,
   "climb": 3
  },
  "senses": "Blindsight 10 m",
  "languages": "None",
  "stats": {
   "str": 10,
   "fin": 8,
   "fort": 12,
   "int": 8,
   "wits": 9,
   "cha": 8
  },
  "saves": {
   "mind": 0,
   "body": 2,
   "evasion": 0
  },
  "skills": {
   "Sneak": 1
  },
  "maxTurns": 1,
  "resistances": {
   "Poison": 15
  },
  "vulnerabilities": [
   "Water"
  ],
  "immunities": [],
  "condImmunities": [
   "Blind",
   "Deaf"
  ],
  "attacks": [
   {
    "name": "Acid Pseudopod",
    "ap": 3,
    "isSpell": false,
    "atkMod": 2,
    "dice": "1d4",
    "dmgType": "Poison",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Brittle"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Acidic Trail",
    "isReaction": false,
    "text": "Squares it leaves remain slick with acid until the end of the round."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Gutter Acid-Ooze 8x.png"
 },
 {
  "id": "half-blood-blood-mage",
  "name": "Half Blood Blood Mage",
  "tier": "elite",
  "tr": 9,
  "budget": 9,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 130,
  "ac": 21,
  "hp": 139,
  "hpDice": "9d10+90",
  "speeds": {
   "walk": 7
  },
  "senses": "Dark Sight",
  "languages": "Universal, Elven",
  "stats": {
   "str": 8,
   "fin": 14,
   "fort": 16,
   "int": 35,
   "wits": 29,
   "cha": 11
  },
  "saves": {
   "mind": 14,
   "body": 8,
   "evasion": 7
  },
  "skills": {
   "Knowledge (Arcane)": 18,
   "Intuition": 14
  },
  "maxTurns": 1,
  "resistances": {
   "Necrotic": 5,
   "Cold": 5
  },
  "vulnerabilities": [],
  "immunities": [
   "Poison"
  ],
  "condImmunities": [
   "Bleeding",
   "Poisoned"
  ],
  "attacks": [
   {
    "name": "Blood Bolt",
    "ap": 3,
    "isSpell": false,
    "atkMod": 22,
    "dice": "1d10+13",
    "dmgType": "necrotic",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Hemorrhage",
    "ap": 4,
    "oncePerRound": false,
    "dc": 27,
    "save": "Resistance (Body)",
    "text": ", 15 meters Save: one creature makes a DC 27 Resistance (Body) save. Failure: 4d8 necrotic damage and Bleeding. Success: half damage, no bleeding."
   },
   {
    "name": "Blood Price",
    "ap": 2,
    "oncePerRound": false,
    "dc": null,
    "save": null,
    "text": "The mage spends 10 Health to regain 10 Mana."
   }
  ],
  "abilities": [
   {
    "name": "Sanguine Focus",
    "isReaction": false,
    "text": "When a creature within 10 meters becomes Bleeding, the mage regains 5 Mana."
   },
   {
    "name": "Holy Weakness",
    "isReaction": false,
    "text": "Holy damage hits its Health directly. In direct sunlight it can't regain Health."
   }
  ],
  "spells": {
   "mana": 53,
   "atk": 22,
   "dc": 27,
   "list": [
    "Minor (5 Mana): Curse",
    "Grasp of The Grave",
    "Sever Life",
    "Adept (10 Mana): Grave Chill",
    "Mark of the Pit"
   ]
  },
  "maneuvers": null,
  "lore": "Fledgling mages like Daisy who survived long enough to learn what their own blood can do. Blood Mages stand behind the Stalkers and Hounds, opening wounds the others then feed on.",
  "sprite": "assets/tokens/Half Blood Blood Mage 8x.png"
 },
 {
  "id": "half-blood-stalker",
  "name": "Half Blood Stalker",
  "tier": "elite",
  "tr": 8,
  "budget": 8,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 40,
  "ac": 31,
  "hp": 116,
  "hpDice": "8d10+72",
  "speeds": {
   "walk": 9
  },
  "senses": "Dark Sight",
  "languages": "Universal",
  "stats": {
   "str": 26,
   "fin": 34,
   "fort": 16,
   "int": 8,
   "wits": 12,
   "cha": 10
  },
  "saves": {
   "mind": 6,
   "body": 8,
   "evasion": 17
  },
  "skills": {
   "Sneak": 16,
   "Traverse (Fin)": 16,
   "Sense Environment": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Necrotic": 5,
   "Cold": 5
  },
  "vulnerabilities": [],
  "immunities": [
   "Poison"
  ],
  "condImmunities": [
   "Bleeding",
   "Poisoned"
  ],
  "attacks": [
   {
    "name": "Bloodletting Knives",
    "ap": 3,
    "isSpell": false,
    "atkMod": 25,
    "dice": "1d8+17",
    "dmgType": "slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Hidden",
     "Deadly I. . The attack and damage below include it"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Venomous (+1d8 poison)",
     "Shadow",
     "Life Draining"
    ],
    "note": ""
   },
   {
    "name": "Draining Bite",
    "ap": 3,
    "isSpell": false,
    "atkMod": 21,
    "dice": "1d6+13",
    "dmgType": "piercing",
    "extra": [
     {
      "dice": "2d6",
      "type": "necrotic"
     }
    ],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Shadow Step",
    "ap": 2,
    "oncePerRound": false,
    "dc": null,
    "save": null,
    "text": "The stalker teleports up to 10 meters to a space in dim light or darkness. This movement does not provoke opportunity attacks."
   }
  ],
  "abilities": [
   {
    "name": "Ambusher",
    "isReaction": false,
    "text": "The stalker's first hit in a combat against a creature that has not taken a turn yet deals an extra 3d6 damage."
   },
   {
    "name": "Holy Weakness",
    "isReaction": false,
    "text": "Holy damage hits its Health directly. In direct sunlight it can't regain Health."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "Half Bloods are fledglings who lived through their first year. Stalkers work the roads at the forest's edge, taking lone travelers and dragging them back to the Dracul alive. They prefer to strike once from the dark, then vanish before anyone can light a torch.",
  "sprite": "assets/tokens/Half Blood Stalker 8x.png"
 },
 {
  "id": "hearth-shrine-kodama-elder",
  "name": "Hearth-Shrine Kodama Elder",
  "tier": "elite",
  "tr": 6,
  "budget": 6,
  "size": "Small",
  "type": "Spirit",
  "alignment": "Neutral Good",
  "av": 20,
  "ac": 17,
  "hp": 62,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "Sylvan, Universal",
  "stats": {
   "str": 12,
   "fin": 12,
   "fort": 13,
   "int": 12,
   "wits": 23,
   "cha": 20
  },
  "saves": {
   "mind": 10,
   "body": 5,
   "evasion": 5
  },
  "skills": {
   "Knowledge (Spiritual)": 3,
   "Knowledge (Nature)": 3,
   "Sense Environment": 8,
   "Intuition": 8,
   "Persuasion": 7,
   "Sneak": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Magic": 15,
   "Poison": 15
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Spirit Branch",
    "ap": 3,
    "isSpell": false,
    "atkMod": 11,
    "dice": "1d6+5",
    "dmgType": "Magic",
    "extra": [],
    "range": 15,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Ranged (15)",
     "Light"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Harmony"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Sanctuary Bell",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Restores 2d8 Health to an ally within 10 m and removes Cursed or Fearful."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 35,
   "atk": 13,
   "dc": 20,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Hearth-Shrine Kodama Elder 8x.png"
 },
 {
  "id": "herald-of-the-empty",
  "name": "Herald of the Empty",
  "tier": "solo",
  "tr": 15,
  "budget": 30,
  "size": "Large",
  "type": "Outsider",
  "alignment": "Chaotic Evil",
  "av": 210,
  "ac": 31,
  "hp": 338,
  "hpDice": null,
  "speeds": {
   "walk": 7,
   "fly": 10
  },
  "senses": "True Sight 40 m",
  "languages": "Void-Speech, Telepathy",
  "stats": {
   "str": 48,
   "fin": 21,
   "fort": 25,
   "int": 50,
   "wits": 25,
   "cha": 20
  },
  "saves": {
   "mind": 15,
   "body": 15,
   "evasion": 13
  },
  "skills": {
   "Knowledge (Arcane)": 22,
   "Intimidate (Cha)": 7,
   "Overpower": 21,
   "Sense Environment": 9,
   "Intuition": 9,
   "Deception": 7,
   "Endurance": 9,
   "Inspect Object": 9,
   "Balance": 7,
   "Traverse (Str)": 21,
   "Knowledge (History)": 22,
   "Knowledge (Demonic)": 22,
   "Knowledge (Divine)": 22,
   "Survival": 9,
   "Teamwork": 7
  },
  "maxTurns": 2,
  "resistances": {
   "Magic": 25,
   "Psychic": 20,
   "Necrotic": 15
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [
   "Fearful",
   "Charmed",
   "Exhausted"
  ],
  "attacks": [
   {
    "name": "Void-Cleaver Arm",
    "ap": 3,
    "isSpell": false,
    "atkMod": 45,
    "dice": "2d10+30",
    "dmgType": "True",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Cleave",
     "Deadly II"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Vorpal",
     "Dispelling",
     "Shattering"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Empty Singularity",
    "ap": 4,
    "oncePerRound": true,
    "dc": 38,
    "save": "Resistance (Body)",
    "text": "Collapses space in a 6 m radius within 25 m; creatures take 6d8 Magic damage, are pulled 4 m inward, and are Severed (save (DC 38 Resistance (Body)) for half)."
   },
   {
    "name": "Phase Shift",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Becomes ethereal until the start of its next turn, gaining +4 Evasion and moving 6 m through obstacles."
   }
  ],
  "abilities": [
   {
    "name": "Voice of the Empty",
    "isReaction": false,
    "text": "Creatures that hear the Herald speak make a DC 38 Resistance (Mind) save or forget their own name until the end of the encounter."
   },
   {
    "name": "Unmade Form",
    "isReaction": false,
    "text": "The Herald is immune to being grappled or restrained and passes through walls."
   },
   {
    "name": "Second Phase",
    "isReaction": false,
    "text": "At half Health it opens a tear to the Empty. Every creature within 10 meters is pulled 3 meters toward the tear at the start of its turn."
   },
   {
    "name": "Nullify",
    "isReaction": true,
    "text": "When a creature within 15 meters casts a spell, the Herald makes it roll a DC 38 Resistance (Mind) save. Failure: the spell fails."
   }
  ],
  "spells": {
   "mana": 80,
   "atk": 36,
   "dc": 38,
   "list": [
    "Minor: Void Calling",
    "Disfigure",
    "Adept: Whispering Madness",
    "Spatial Slash",
    "Maze of Elsewhere",
    "Major: Gates of The Abyss",
    "Devour Magic",
    "Grand: Rend Reality"
   ]
  },
  "maneuvers": {
   "stamina": 78,
   "atk": 35,
   "dc": 37,
   "list": [
    "Spell Breaker",
    "Mind Edge"
   ]
  },
  "lore": "Heralds walk ahead of the Empty, the nothing that waits beyond the planes. Where one passes, people forget it was ever there, and then forget other things.",
  "sprite": "assets/tokens/Herald of the Empty 8x.png"
 },
 {
  "id": "highland-warhorse",
  "name": "Highland Warhorse",
  "tier": "elite",
  "tr": 3,
  "budget": 3,
  "size": "Large",
  "type": "Beast",
  "alignment": "Neutral",
  "av": 30,
  "ac": 15,
  "hp": 30,
  "hpDice": null,
  "speeds": {
   "walk": 9
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 21,
   "fin": 10,
   "fort": 14,
   "int": 10,
   "wits": 10,
   "cha": 10
  },
  "saves": {
   "mind": 2,
   "body": 4,
   "evasion": 2
  },
  "skills": {
   "Endurance": 4,
   "Overpower": 7,
   "Traverse (Str)": 7
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Ironshod Hooves",
    "ap": 3,
    "isSpell": false,
    "atkMod": 11,
    "dice": "1d8+7",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly I",
     "Cleave"
    ],
    "magicBonus": 1,
    "magicTraits": [
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Trampling Rush",
    "ap": 4,
    "oncePerRound": true,
    "dc": 17,
    "save": "Evasion",
    "text": "Moves up to 6 m through enemies. Each creature in its path must make a save (DC 17 Evasion) or take 2d6 Bludgeoning damage and be Knocked Down."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Highland Warhorse 8x.png"
 },
 {
  "id": "highway-cutthroat",
  "name": "Highway Cutthroat",
  "tier": "minion",
  "tr": 1,
  "budget": 0.5,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Neutral Evil",
  "av": 0,
  "ac": 12,
  "hp": 3,
  "hpDice": null,
  "speeds": {
   "walk": 6
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 10,
   "fin": 12,
   "fort": 9,
   "int": 8,
   "wits": 8,
   "cha": 8
  },
  "saves": {
   "mind": 0,
   "body": 0,
   "evasion": 2
  },
  "skills": {
   "Sneak": 3
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Rapier",
    "ap": 3,
    "isSpell": false,
    "atkMod": 3,
    "dice": "1d6+1",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Deadly"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Cheap Shot",
    "isReaction": false,
    "text": "Deals +2 damage when flanking a target."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Highway Cutthroat 8x.png"
 },
 {
  "id": "hollow-vampire",
  "name": "Hollow Vampire",
  "tier": "elite",
  "tr": 10,
  "budget": 10,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Chaotic Evil",
  "av": 140,
  "ac": 34,
  "hp": 174,
  "hpDice": "10d10+119",
  "speeds": {
   "walk": 10
  },
  "senses": "Dark Sight",
  "languages": "Understands Universal, speaks none",
  "stats": {
   "str": 38,
   "fin": 18,
   "fort": 36,
   "int": 8,
   "wits": 12,
   "cha": 8
  },
  "saves": {
   "mind": 7,
   "body": 19,
   "evasion": 10
  },
  "skills": {
   "Overpower": 20,
   "Endurance": 19
  },
  "maxTurns": 1,
  "resistances": {
   "Necrotic": 5,
   "Cold": 5
  },
  "vulnerabilities": [],
  "immunities": [
   "Poison"
  ],
  "condImmunities": [
   "Bleeding",
   "Charmed",
   "Fearful",
   "Poisoned"
  ],
  "attacks": [
   {
    "name": "Claws",
    "ap": 3,
    "isSpell": false,
    "atkMod": 30,
    "dice": "2d6+20",
    "dmgType": "slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly I",
     "Hooked. . The attack and damage below include it"
    ],
    "magicBonus": 5,
    "magicTraits": [
     "Life Draining",
     "Entropic",
     "Corrosive (+1d8 poison)"
    ],
    "note": ""
   },
   {
    "name": "Gorge",
    "ap": 4,
    "isSpell": false,
    "atkMod": 25,
    "dice": "1d8+15",
    "dmgType": "piercing",
    "extra": [
     {
      "dice": "3d6",
      "type": "necrotic"
     }
    ],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Regeneration",
    "isReaction": false,
    "text": "At the start of its turn the hollow regains 10 Health, unless it took holy damage since its last turn."
   },
   {
    "name": "Starved Frenzy",
    "isReaction": false,
    "text": "Below half Health (87), its Claws deal an extra 1d10."
   },
   {
    "name": "Holy Weakness",
    "isReaction": false,
    "text": "Holy damage hits its Health directly. In direct sunlight it can't regain Health."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "A vampire who went too long without blood. The mind goes first, then the face, until only the hunger is left. The Dracul chain hollows in cellars as guard dogs, or turn them loose on villages that stop paying tribute.",
  "sprite": "assets/tokens/Hollow Vampire 8x.png"
 },
 {
  "id": "hollow-hill-skin-stealer",
  "name": "Hollow-Hill Skin-Stealer",
  "tier": "solo",
  "tr": 11,
  "budget": 22,
  "size": "Medium",
  "type": "Cryptid",
  "alignment": "Neutral Evil",
  "av": 60,
  "ac": 34,
  "hp": 193,
  "hpDice": null,
  "speeds": {
   "walk": 7
  },
  "senses": "Dark Sight 30 m",
  "languages": "Universal",
  "stats": {
   "str": 17,
   "fin": 35,
   "fort": 20,
   "int": 17,
   "wits": 20,
   "cha": 40
  },
  "saves": {
   "mind": 11,
   "body": 11,
   "evasion": 18
  },
  "skills": {
   "Deception": 17,
   "Sneak": 14,
   "Allure": 17,
   "Intuition": 7,
   "Sense Environment": 7,
   "Sleight of Hand": 14,
   "Knowledge (History)": 5,
   "Traverse (Fin)": 14,
   "Persuasion": 17,
   "Intimidate (Cha)": 17,
   "Balance": 14
  },
  "maxTurns": 2,
  "resistances": {
   "Psychic": 20,
   "Slashing": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Bone-Talon Rend",
    "ap": 3,
    "isSpell": false,
    "atkMod": 35,
    "dice": "2d8+23",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly II",
     "Hooked",
     "Light"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Shadow",
     "Mind Piercing",
     "Vampiric",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Stolen Visage",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Assumes the exact appearance and voice of any Humanoid it has seen within 24 hours."
   },
   {
    "name": "Paranoia Pulse",
    "ap": 4,
    "oncePerRound": true,
    "dc": 31,
    "save": "Resistance (Mind)",
    "text": "Shatters trust in a 5 m radius; enemies take 4d8 Psychic damage and become Hopeless (save (DC 31 Resistance (Mind)) for half)."
   }
  ],
  "abilities": [
   {
    "name": "Stolen Skin",
    "isReaction": false,
    "text": "The Skin-Stealer wears the skin of its last victim and gains that creature's voice, memories and appearance. Only True Vision reveals it."
   },
   {
    "name": "Paranoia",
    "isReaction": false,
    "text": "Creatures that have seen it change have disadvantage on Intuition checks against everyone for 1 day."
   },
   {
    "name": "Unbreakable Will",
    "isReaction": false,
    "text": "Once per round, when it fails a save, it succeeds instead."
   },
   {
    "name": "Wear the Wound",
    "isReaction": true,
    "text": "When it is hit, it shifts its stolen skin and the attacker makes a DC 31 Resistance (Mind) save. Failure: the attacker believes it hit an ally and loses 3 AP."
   }
  ],
  "spells": {
   "mana": 62,
   "atk": 27,
   "dc": 31,
   "list": [
    "Minor: Disfigure",
    "Duplicate",
    "False Eyes",
    "Adept: Whispering Madness",
    "Key of the Mind",
    "Major: Mirage"
   ]
  },
  "maneuvers": null,
  "lore": "Villages near the hollow hills keep secret words that only family knows. When someone forgets the word, they are locked out until morning, if they live that long.",
  "sprite": "assets/tokens/Hollow-Hill Skin-Stealer 8x.png"
 },
 {
  "id": "hollow-pine-wendigo",
  "name": "Hollow-Pine Wendigo",
  "tier": "elite",
  "tr": 8,
  "budget": 8,
  "size": "Large",
  "type": "Cryptid",
  "alignment": "Neutral Evil",
  "av": 30,
  "ac": 27,
  "hp": 115,
  "hpDice": null,
  "speeds": {
   "walk": 9,
   "climb": 6
  },
  "senses": "Dark Sight 30 m",
  "languages": "Universal",
  "stats": {
   "str": 28,
   "fin": 28,
   "fort": 14,
   "int": 13,
   "wits": 14,
   "cha": 13
  },
  "saves": {
   "mind": 7,
   "body": 7,
   "evasion": 14
  },
  "skills": {
   "Sneak": 11,
   "Deception": 3,
   "Survival": 4,
   "Sense Environment": 4,
   "Overpower": 11,
   "Intimidate (Cha)": 3,
   "Traverse (Fin)": 11,
   "Knowledge (History)": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Cold": 20,
   "Piercing": 10
  },
  "vulnerabilities": [
   "Fire"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Frostbite Claws",
    "ap": 3,
    "isSpell": false,
    "atkMod": 23,
    "dice": "1d10+14",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly II",
     "Hooked"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Freezing",
     "Shadow",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Mimicked Cry",
    "ap": 2,
    "oncePerRound": true,
    "dc": 24,
    "save": "Resistance (Mind)",
    "text": "Mimics a distressed ally's voice up to 25 m; target must save (DC 24 Resistance (Mind)) or become Fearful."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Hollow-Pine Wendigo 8x.png"
 },
 {
  "id": "holy-guardian",
  "name": "Holy Guardian",
  "tier": "solo",
  "tr": 7,
  "budget": 14,
  "size": "Large",
  "type": "Golem",
  "alignment": "Lawful Good",
  "av": 90,
  "ac": 27,
  "hp": 100,
  "hpDice": null,
  "speeds": {
   "walk": 4
  },
  "senses": "True Vision 20 m",
  "languages": "Understands Universal and Enochian",
  "stats": {
   "str": 30,
   "fin": 18,
   "fort": 26,
   "int": 13,
   "wits": 16,
   "cha": 14
  },
  "saves": {
   "mind": 7,
   "body": 12,
   "evasion": 8
  },
  "skills": {
   "Overpower": 15,
   "Sense Environment": 7
  },
  "maxTurns": 2,
  "resistances": {
   "Unholy": 10,
   "Piercing": 5,
   "Slashing": 5
  },
  "vulnerabilities": [],
  "immunities": [
   "Poison",
   "Holy"
  ],
  "condImmunities": [
   "[[Charmed]]",
   "[[Exhausted]]",
   "[[Poisoned]]",
   "[[Fearful]]"
  ],
  "attacks": [
   {
    "name": "Radiant Fist",
    "ap": 3,
    "isSpell": false,
    "atkMod": 27,
    "dice": "2d6+18",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Cleave",
     "Deadly I"
    ],
    "magicBonus": 7,
    "magicTraits": [
     "Holy (+4d4 vs evil-aligned creatures)",
     "Shattering (-1 AC",
     "movement and attacks)",
     "Guiding (+1 to the next ally attack)",
     "Accuracy II"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Sanctified Slam",
    "ap": 4,
    "oncePerRound": true,
    "dc": 24,
    "save": "Evasion",
    "text": "Each creature within 3 meters makes a DC 24 Evasion save. Failure: 3d8 holy damage and [[Knocked Down]]. Success: half damage."
   },
   {
    "name": "Judgement Beam",
    "ap": 4,
    "oncePerRound": true,
    "dc": 22,
    "save": "Resistance (Body)",
    "text": "A 15 meter line. Each creature in it makes a DC 22 Resistance (Body) save. Failure: 3d8 holy damage and [[Blind]] until the end of its next turn. Success: half damage. Evil creatures take the damage directly to Health."
   }
  ],
  "abilities": [
   {
    "name": "Guardian",
    "isReaction": true,
    "text": "When a creature attacks an ally within 2 meters of the Guardian, the Guardian makes one Radiant Fist attack against that creature."
   },
   {
    "name": "Construct Body",
    "isReaction": false,
    "text": "The Guardian does not eat, sleep or breathe, and it cannot be healed by spells. It regains 10 Health each round while standing in a consecrated temple."
   },
   {
    "name": "Unbreakable Will",
    "isReaction": false,
    "text": "Once per round, when it fails a save, it succeeds instead."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "A golem of white stone and gold leaf, built by the church to stand watch over relics. A halo of light floats above its head and brightens when evil comes near. It obeys the priests who woke it and will not leave the ground it was told to guard.",
  "sprite": "assets/tokens/Holy Guardian 8x.png"
 },
 {
  "id": "holy-priest",
  "name": "Holy Priest",
  "tier": "solo",
  "tr": 5,
  "budget": 10,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Good",
  "av": 50,
  "ac": 20,
  "hp": 60,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "Universal, Enochian",
  "stats": {
   "str": 8,
   "fin": 15,
   "fort": 18,
   "int": 18,
   "wits": 26,
   "cha": 10
  },
  "saves": {
   "mind": 11,
   "body": 7,
   "evasion": 5
  },
  "skills": {
   "Sense Environment": 11,
   "Knowledge (Divine)": 8
  },
  "maxTurns": 2,
  "resistances": {
   "Holy": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Blessed Mace",
    "ap": 3,
    "isSpell": false,
    "atkMod": 13,
    "dice": "1d6+8",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Deadly I"
    ],
    "magicBonus": 5,
    "magicTraits": [
     "Holy (+4d4 vs evil-aligned creatures)",
     "Guiding (+1 to the next ally attack)",
     "Arcane (+1 spell attack and spell DC)"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Sunburst",
    "ap": 4,
    "oncePerRound": true,
    "dc": 21,
    "save": "Resistance (Body)",
    "text": "Each enemy within 5 meters makes a DC 21 Resistance (Body) save. Failure: 3d8 holy damage. Success: half damage."
   },
   {
    "name": "Chains of Light",
    "ap": 4,
    "oncePerRound": true,
    "dc": 21,
    "save": "Resistance (Mind)",
    "text": "One creature within 15 meters makes a DC 21 Resistance (Mind) save. Failure: 1d6 Strength drain and [[Pinned]] until the end of its next turn. If its Strength reaches 0 it falls [[Unconscious]]. Success: no effect."
   },
   {
    "name": "Faithful Watch Reaction, once per round",
    "ap": 3,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "When an attack targets an ally within 5 meters, the attacker rolls with disadvantage."
   }
  ],
  "abilities": [
   {
    "name": "Study",
    "isReaction": false,
    "text": "The priest gains +5 on Knowledge (Divine) checks."
   },
   {
    "name": "Shake It Off",
    "isReaction": false,
    "text": "At the start of each of its turns, the priest ends one condition on itself."
   }
  ],
  "spells": {
   "mana": 36,
   "atk": 14,
   "dc": 21,
   "list": [
    "Minor: Rejuvenating Light",
    "Grace",
    "Celestial Shroud",
    "Adept: Shield of Light",
    "Censure",
    "Mercy's Touch"
   ]
  },
  "maneuvers": null,
  "lore": "A priest dedicated to a good-aligned deity.",
  "sprite": "assets/tokens/Holy Priest 8x.png"
 },
 {
  "id": "imp",
  "name": "Imp",
  "tier": "minion",
  "tr": 3,
  "budget": 1.5,
  "size": "Tiny",
  "type": "Fiend",
  "alignment": "Lawful Evil",
  "av": 10,
  "ac": 16,
  "hp": 11,
  "hpDice": "minion: half of 3d6+12",
  "speeds": {
   "walk": 4
  },
  "senses": "Normal Vision",
  "languages": "Universal, Bellsybabble",
  "stats": {
   "str": 8,
   "fin": 16,
   "fort": 10,
   "int": 8,
   "wits": 14,
   "cha": 9
  },
  "saves": {
   "mind": 4,
   "body": 2,
   "evasion": 5
  },
  "skills": {
   "Sneak": 6,
   "Sense Environment": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 10,
   "Cold": 10,
   "Piercing": 5,
   "Slashing": 5,
   "Bludgeoning": 5
  },
  "vulnerabilities": [],
  "immunities": [
   "Poison",
   "[[Poisoned]]",
   "Unholy"
  ],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Sting",
    "ap": 3,
    "isSpell": false,
    "atkMod": 7,
    "dice": "1d6+2",
    "dmgType": "piercing",
    "extra": [
     {
      "dice": "1d6",
      "type": "poison"
     }
    ],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Piercing"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Invisibility",
    "isReaction": false,
    "text": "The imp turns [[Invisible|invisible]] for 2 AP. It becomes visible when it attacks."
   },
   {
    "name": "Shapechanger",
    "isReaction": false,
    "text": "For 2 AP the imp turns into a rat (speed 4 meters) or a raven (speed 4 meters, fly 8 meters), or back into its true form."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "Imps are small winged demonic figures with horns and infernal wings are one beginning stage of all fiends. Their tail resembling that of a scorpions are known for their deadly venom. Imp's are lesser fiends usually bound to the service of a higher fiend or master that of which is usually a notable spell caster. Often serving as an infernal guide to mortals who bind them, imps despite being tricksters are well known for their loyalty and knowledge of the forbidden.   The exact way to form a magical bond to an imp isn't specific only offering the fiend an object or completing an act that would gain it's favor. This can range from offering an animal skull to killing a loved one depending on the Imp. Imps are known to be bound to even the most morally correct, often in an attempt to corrupt their master to evil. Imps that fall under this act often disguise themselves as small animals such as cats, rodents or birds to avoid suspicion since all familiars can speak.  Not all imps are bound to another, and while rare these imps are called unchained. Imps without a master are often driven to insanity as they often lack purpose. Imps that are overcome this insanity ascend to higher fiends in the hierarchy of the underworld. Imps can also be promoted by higher fiends to higher fiends through acts of loyalty or success which is the most common.",
  "sprite": "assets/tokens/Imp 8x.png"
 },
 {
  "id": "imperial-gold-lung",
  "name": "Imperial Gold-Lung",
  "tier": "solo",
  "tr": 16,
  "budget": 32,
  "size": "Giant",
  "type": "Draconid",
  "alignment": "Lawful Neutral",
  "av": 90,
  "ac": 34,
  "hp": 377,
  "hpDice": null,
  "speeds": {
   "walk": 7,
   "fly": 13,
   "swim": 9
  },
  "senses": "True Sight 40 m",
  "languages": "Draconic, Universal",
  "stats": {
   "str": 30,
   "fin": 22,
   "fort": 27,
   "int": 22,
   "wits": 47,
   "cha": 54
  },
  "saves": {
   "mind": 27,
   "body": 17,
   "evasion": 15
  },
  "skills": {
   "Knowledge (Divine)": 8,
   "Knowledge (History)": 8,
   "Knowledge (Spiritual)": 8,
   "Persuasion": 24,
   "Intuition": 20,
   "Sense Environment": 20,
   "Overpower": 12,
   "Intimidate (Cha)": 24,
   "Endurance": 10,
   "Teamwork": 24,
   "Allure": 24,
   "Knowledge (Arcane)": 8,
   "Knowledge (Nature)": 8,
   "Balance": 8,
   "Traverse (Fin)": 8,
   "Inspect Object": 20
  },
  "maxTurns": 2,
  "resistances": {
   "Holy": 25,
   "Fire": 20,
   "Magic": 15
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Celestial Claw",
    "ap": 3,
    "isSpell": false,
    "atkMod": 37,
    "dice": "2d12+21",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Deadly II",
     "Cleave"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Holy",
     "Harmony",
     "Vorpal"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Imperial Solar Breath",
    "ap": 4,
    "oncePerRound": true,
    "dc": 41,
    "save": "Evasion",
    "text": "Exhales an 8 m cone of golden flame; enemies take 6d10 Holy and Fire damage and are Blind (save (DC 41 Evasion) for half)."
   },
   {
    "name": "Sovereign Presence",
    "ap": 2,
    "oncePerRound": true,
    "dc": 41,
    "save": "Resistance (Mind)",
    "text": "Enemies within 12 m must save (DC 41 Resistance (Mind)) or become Fearful; allies become Motivated."
   }
  ],
  "abilities": [
   {
    "name": "Celestial Pearl",
    "isReaction": false,
    "text": "While the Gold-Lung holds its pearl it has advantage on all saves. A creature that steals the pearl may command one favor from it."
   },
   {
    "name": "Imperial Mandate",
    "isReaction": false,
    "text": "Lawful creatures within 30 meters cannot attack the Gold-Lung unless it attacks them first."
   },
   {
    "name": "Unbreakable Will",
    "isReaction": false,
    "text": "Once per round, when it fails a save, it succeeds instead."
   },
   {
    "name": "Rain of Blessing",
    "isReaction": true,
    "text": "When an ally within 20 meters drops below half Health, the Gold-Lung restores 3d8 Health to it."
   }
  ],
  "spells": {
   "mana": 86,
   "atk": 39,
   "dc": 41,
   "list": [
    "Minor: Rejuvenating Light",
    "Gust",
    "Adept: Rain",
    "Censure",
    "Mercy's Touch",
    "Major: Angel's Grace",
    "Riptide Serpent",
    "Grand: Tsunami"
   ]
  },
  "maneuvers": {
   "stamina": 62,
   "atk": 27,
   "dc": 29,
   "list": []
  },
  "lore": "The Gold-Lungs are celestial dragons that bring rain to emperors who rule justly. They leave just as quickly when a ruler stops deserving them.",
  "sprite": "assets/tokens/Imperial Gold-Lung 8x.png"
 },
 {
  "id": "iron-club-oni",
  "name": "Iron-Club Oni",
  "tier": "elite",
  "tr": 7,
  "budget": 7,
  "size": "Large",
  "type": "Spirit",
  "alignment": "Chaotic Evil",
  "av": 30,
  "ac": 18,
  "hp": 101,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 6
  },
  "senses": "Normal Vision",
  "languages": "Sylvan, Universal",
  "stats": {
   "str": 29,
   "fin": 12,
   "fort": 14,
   "int": 12,
   "wits": 14,
   "cha": 22
  },
  "saves": {
   "mind": 6,
   "body": 6,
   "evasion": 5
  },
  "skills": {
   "Overpower": 11,
   "Intimidate (Str)": 11,
   "Deception": 8,
   "Knowledge (Spiritual)": 3,
   "Endurance": 4,
   "Heavy Object Interaction": 11,
   "Sneak": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Cold": 15,
   "Bludgeoning": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Claymore",
    "ap": 3,
    "isSpell": false,
    "atkMod": 20,
    "dice": "2d10+13",
    "dmgType": "Slashing",
    "extra": [],
    "range": 2,
    "ranged": false,
    "reach": 1,
    "traits": [
     "Heavy",
     "Cleave",
     "Reach I",
     "Skilled"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Shattering",
     "Shadow"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Invisibility Shroud",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Turns Invisible until the end of its next turn or until it attacks."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 36,
   "atk": 14,
   "dc": 20,
   "list": []
  },
  "maneuvers": {
   "stamina": 43,
   "atk": 17,
   "dc": 23,
   "list": []
  },
  "lore": "",
  "sprite": "assets/tokens/Iron-Club Oni 8x.png"
 },
 {
  "id": "iron-pike-levy",
  "name": "Iron-Pike Levy",
  "tier": "minion",
  "tr": 3,
  "budget": 1.5,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Neutral",
  "av": 20,
  "ac": 13,
  "hp": 14,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 15,
   "fin": 9,
   "fort": 13,
   "int": 9,
   "wits": 10,
   "cha": 9
  },
  "saves": {
   "mind": 2,
   "body": 3,
   "evasion": 1
  },
  "skills": {
   "Endurance": 3,
   "Overpower": 4,
   "Teamwork": 1
  },
  "maxTurns": 1,
  "resistances": {
   "Slashing": 5
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Halberd",
    "ap": 3,
    "isSpell": false,
    "atkMod": 6,
    "dice": "1d10+1",
    "dmgType": "Slashing",
    "extra": [],
    "range": 2,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Heavy",
     "Deadly I",
     "Reach II",
     "Skilled"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Phalanx Wall",
    "isReaction": false,
    "text": "Gains +1 AC for each adjacent ally wielding a polearm (max +3)."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Iron-Pike Levy 8x.png"
 },
 {
  "id": "iron-scale-guard-drake",
  "name": "Iron-Scale Guard-Drake",
  "tier": "elite",
  "tr": 5,
  "budget": 5,
  "size": "Large",
  "type": "Draconid",
  "alignment": "Lawful Neutral",
  "av": 70,
  "ac": 20,
  "hp": 67,
  "hpDice": null,
  "speeds": {
   "walk": 6
  },
  "senses": "Normal Vision",
  "languages": "Draconic",
  "stats": {
   "str": 22,
   "fin": 11,
   "fort": 22,
   "int": 11,
   "wits": 12,
   "cha": 11
  },
  "saves": {
   "mind": 4,
   "body": 9,
   "evasion": 3
  },
  "skills": {
   "Overpower": 8,
   "Endurance": 8,
   "Sense Environment": 3,
   "Intimidate (Str)": 8,
   "Balance": 2
  },
  "maxTurns": 1,
  "resistances": {
   "Slashing": 10,
   "Fire": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Iron-Jaw Bite",
    "ap": 3,
    "isSpell": false,
    "atkMod": 14,
    "dice": "1d10+9",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked",
     "Heavy"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Shattering"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Shielding Scale",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Grants an adjacent ally or rider +3 AC until the start of its next turn."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Iron-Scale Guard-Drake 8x.png"
 },
 {
  "id": "ironbark-treant",
  "name": "Ironbark Treant",
  "tier": "solo",
  "tr": 9,
  "budget": 18,
  "size": "Giant",
  "type": "Plant",
  "alignment": "Neutral",
  "av": 110,
  "ac": 29,
  "hp": 155,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 43,
   "fin": 16,
   "fort": 30,
   "int": 16,
   "wits": 18,
   "cha": 16
  },
  "saves": {
   "mind": 9,
   "body": 15,
   "evasion": 8
  },
  "skills": {
   "Overpower": 18,
   "Endurance": 12,
   "Knowledge (Nature)": 5,
   "Heavy Object Interaction": 18,
   "Intimidate (Str)": 18,
   "Sense Environment": 6,
   "Survival": 6,
   "Intuition": 6,
   "Balance": 5
  },
  "maxTurns": 2,
  "resistances": {
   "Bludgeoning": 15,
   "Piercing": 15
  },
  "vulnerabilities": [
   "Fire"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Great Bough",
    "ap": 3,
    "isSpell": false,
    "atkMod": 36,
    "dice": "2d10+26",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Heavy",
     "Reach II",
     "Cleave"
    ],
    "magicBonus": 9,
    "magicTraits": [
     "Forceful",
     "Harmony",
     "Shattering",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Root Surge",
    "ap": 4,
    "oncePerRound": true,
    "dc": 31,
    "save": "Evasion",
    "text": "Erupts roots in a 6 m radius; enemies take 4d8 Bludgeoning damage and are Pinned (save (DC 31 Evasion) for half and no Pinned)."
   },
   {
    "name": "Barkskin Renewal",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Regains 15 Health and 15 Physical Armor."
   }
  ],
  "abilities": [
   {
    "name": "Ironbark",
    "isReaction": false,
    "text": "Weapons that are not magical deal half damage to the treant. Fire damage ignores this."
   },
   {
    "name": "Rooted",
    "isReaction": false,
    "text": "While the treant has not moved this turn, it cannot be knocked down, pushed or grappled."
   },
   {
    "name": "Shake It Off",
    "isReaction": false,
    "text": "At the start of each of its turns, the treant ends one condition on itself."
   },
   {
    "name": "Grasping Roots",
    "isReaction": true,
    "text": "When a creature moves within 5 meters, roots burst from the ground. The creature makes a DC 31 Evasion save or is [[Pinned]] until the end of its next turn."
   }
  ],
  "spells": {
   "mana": 36,
   "atk": 14,
   "dc": 19,
   "list": [
    "Minor: Thorn Snare",
    "Plant Growth",
    "Adept: Binding Vines",
    "Bark of the Ancient"
   ]
  },
  "maneuvers": null,
  "lore": "Ironbark treants guard the old-growth forests where axes break. They remember every tree that was cut and the face of the one who cut it.",
  "sprite": "assets/tokens/Ironbark Treant 8x.png"
 },
 {
  "id": "ironhide-rhinoceros",
  "name": "Ironhide Rhinoceros",
  "tier": "elite",
  "tr": 6,
  "budget": 6,
  "size": "Large",
  "type": "Beast",
  "alignment": "Neutral",
  "av": 70,
  "ac": 22,
  "hp": 85,
  "hpDice": null,
  "speeds": {
   "walk": 7
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 24,
   "fin": 12,
   "fort": 23,
   "int": 12,
   "wits": 13,
   "cha": 12
  },
  "saves": {
   "mind": 5,
   "body": 10,
   "evasion": 5
  },
  "skills": {
   "Overpower": 9,
   "Endurance": 8,
   "Heavy Object Interaction": 9,
   "Intimidate (Str)": 9,
   "Balance": 3,
   "Sense Environment": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Piercing": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Horn Gore",
    "ap": 3,
    "isSpell": false,
    "atkMod": 17,
    "dice": "1d12+11",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Heavy",
     "Deadly I"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Forceful"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Battering Charge",
    "ap": 4,
    "oncePerRound": true,
    "dc": 21,
    "save": "Resistance (Body)",
    "text": "Charges up to 8 m in a line; target takes 3d8 Bludgeoning damage and is Shoved 4 m (save (DC 21 Resistance (Body)) for half and no Shoved)."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Ironhide Rhinoceros 8x.png"
 },
 {
  "id": "juvenile-ash-dragon",
  "name": "Juvenile Ash-Dragon",
  "tier": "solo",
  "tr": 8,
  "budget": 16,
  "size": "Large",
  "type": "Draconid",
  "alignment": "Chaotic Evil",
  "av": 100,
  "ac": 27,
  "hp": 130,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 10
  },
  "senses": "Dark Sight 30 m",
  "languages": "Draconic, Universal",
  "stats": {
   "str": 36,
   "fin": 15,
   "fort": 28,
   "int": 15,
   "wits": 17,
   "cha": 15
  },
  "saves": {
   "mind": 8,
   "body": 14,
   "evasion": 7
  },
  "skills": {
   "Intimidate (Str)": 15,
   "Overpower": 15,
   "Sense Environment": 5,
   "Endurance": 11,
   "Traverse (Fin)": 4,
   "Knowledge (History)": 4,
   "Survival": 5,
   "Balance": 4
  },
  "maxTurns": 2,
  "resistances": {
   "Fire": 20,
   "Piercing": 10
  },
  "vulnerabilities": [
   "Cold"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Obsidian Claws",
    "ap": 3,
    "isSpell": false,
    "atkMod": 30,
    "dice": "1d12+22",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 1,
    "traits": [
     "Reach I",
     "Cleave",
     "Deadly I"
    ],
    "magicBonus": 8,
    "magicTraits": [
     "Flaming",
     "Shattering",
     "Vorpal"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Cinder Breath",
    "ap": 4,
    "oncePerRound": true,
    "dc": 24,
    "save": "Evasion",
    "text": "Exhales a 6 m cone of roaring fire; creatures take 3d10 Fire damage and become Burning (save (DC 24 Evasion) for half and no Burning)."
   },
   {
    "name": "Wing Gust",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Beats wings to Shove adjacent creatures 3 m and fly 5 m."
   }
  ],
  "abilities": [
   {
    "name": "Smoke Hide",
    "isReaction": false,
    "text": "The dragon is obscured in its own smoke. Ranged attacks against it beyond 10 meters have disadvantage."
   },
   {
    "name": "Young and Reckless",
    "isReaction": false,
    "text": "The dragon gains +2 to attack rolls against the creature that last damaged it."
   },
   {
    "name": "Shake It Off",
    "isReaction": false,
    "text": "At the start of each of its turns, the dragon ends one condition on itself."
   },
   {
    "name": "Snap",
    "isReaction": true,
    "text": "When a creature moves within 2 meters, the dragon makes one Obsidian Claws attack against it."
   }
  ],
  "spells": {
   "mana": 33,
   "atk": 12,
   "dc": 18,
   "list": [
    "Minor: Smoke Screen",
    "Cinder Snap"
   ]
  },
  "maneuvers": null,
  "lore": "Ash-dragons hatch in volcanic vents and leave their nests at the first eruption they survive. A juvenile is reckless, hungry and still small enough to make mistakes.",
  "sprite": "assets/tokens/Juvenile Ash-Dragon 8x.png"
 },
 {
  "id": "lantern-will-o-wisp",
  "name": "Lantern Will-o'-Wisp",
  "tier": "minion",
  "tr": 2,
  "budget": 1,
  "size": "Tiny",
  "type": "Spirit",
  "alignment": "Chaotic Neutral",
  "av": 0,
  "ac": 13,
  "hp": 6,
  "hpDice": null,
  "speeds": {
   "walk": 8,
   "fly": 8
  },
  "senses": "Normal Vision",
  "languages": "Sylvan, Universal",
  "stats": {
   "str": 9,
   "fin": 13,
   "fort": 9,
   "int": 9,
   "wits": 9,
   "cha": 11
  },
  "saves": {
   "mind": 1,
   "body": 1,
   "evasion": 3
  },
  "skills": {
   "Sneak": 3,
   "Deception": 2
  },
  "maxTurns": 1,
  "resistances": {
   "Air": 15,
   "Fire": 15
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [
   "Pinned"
  ],
  "attacks": [
   {
    "name": "Ghostly Spark",
    "ap": 3,
    "isSpell": false,
    "atkMod": 3,
    "dice": "1d6",
    "dmgType": "Air",
    "extra": [],
    "range": 10,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Ranged (10)"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Beckoning Glow",
    "isReaction": false,
    "text": "Allies gain +1 to hit targets within 2 m of the Wisp."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Lantern Will-o'-Wisp 8x.png"
 },
 {
  "id": "lantern-eyed-mothman",
  "name": "Lantern-Eyed Mothman",
  "tier": "elite",
  "tr": 7,
  "budget": 7,
  "size": "Medium",
  "type": "Cryptid",
  "alignment": "Neutral Evil",
  "av": 30,
  "ac": 23,
  "hp": 87,
  "hpDice": null,
  "speeds": {
   "walk": 5,
   "fly": 10
  },
  "senses": "True Sight 30 m",
  "languages": "Universal",
  "stats": {
   "str": 13,
   "fin": 22,
   "fort": 14,
   "int": 12,
   "wits": 26,
   "cha": 12
  },
  "saves": {
   "mind": 12,
   "body": 6,
   "evasion": 10
  },
  "skills": {
   "Sense Environment": 10,
   "Intuition": 10,
   "Sneak": 8,
   "Traverse (Fin)": 8,
   "Knowledge (History)": 3,
   "Knowledge (Spiritual)": 3,
   "Survival": 10
  },
  "maxTurns": 1,
  "resistances": {
   "Psychic": 15,
   "Air": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Shadow Talons",
    "ap": 3,
    "isSpell": false,
    "atkMod": 17,
    "dice": "1d8+10",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Deadly II"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Shadow",
     "Blinding"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Omen Gaze",
    "ap": 4,
    "oncePerRound": true,
    "dc": 22,
    "save": "Resistance (Mind)",
    "text": "Locks crimson eyes on a target within 20 m; target takes 3d8 Psychic damage and becomes Hopeless for 1 round (save (DC 22 Resistance (Mind)) for half)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 40,
   "atk": 16,
   "dc": 22,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Lantern-Eyed Mothman 8x.png"
 },
 {
  "id": "lemara-mana-seraph",
  "name": "Lemara Mana-Seraph",
  "tier": "elite",
  "tr": 7,
  "budget": 7,
  "size": "Medium",
  "type": "Angel",
  "alignment": "Lawful Good",
  "av": 90,
  "ac": 18,
  "hp": 87,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 9
  },
  "senses": "Normal Vision",
  "languages": "Celestial, Universal",
  "stats": {
   "str": 13,
   "fin": 12,
   "fort": 14,
   "int": 26,
   "wits": 22,
   "cha": 12
  },
  "saves": {
   "mind": 10,
   "body": 6,
   "evasion": 5
  },
  "skills": {
   "Knowledge (Arcane)": 10,
   "Knowledge (Divine)": 10,
   "Intuition": 8,
   "Sense Environment": 8,
   "Persuasion": 3,
   "Inspect Object": 8,
   "Endurance": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Magic": 15,
   "Holy": 15
  },
  "vulnerabilities": [
   "Unholy"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Spear",
    "ap": 3,
    "isSpell": false,
    "atkMod": 12,
    "dice": "1d6+5",
    "dmgType": "Piercing",
    "extra": [],
    "range": 3,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Thrown (10)",
     "Two Handed"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Holy",
     "Illuminating"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Arcane Sanctum",
    "ap": 4,
    "oncePerRound": true,
    "dc": 22,
    "save": "Evasion",
    "text": "Fires a beam of pure mana in a 10 m line; enemies take 3d8 Magic damage and are Blind (save (DC 22 Evasion) for half and no Blind)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 40,
   "atk": 16,
   "dc": 22,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Lemara Mana-Seraph 8x.png"
 },
 {
  "id": "lich-hierophant",
  "name": "Lich Hierophant",
  "tier": "solo",
  "tr": 14,
  "budget": 28,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 200,
  "ac": 31,
  "hp": 274,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 6
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 20,
   "fin": 20,
   "fort": 24,
   "int": 49,
   "wits": 43,
   "cha": 20
  },
  "saves": {
   "mind": 24,
   "body": 15,
   "evasion": 13
  },
  "skills": {
   "Knowledge (Arcane)": 21,
   "Knowledge (Demonic)": 21,
   "Knowledge (History)": 21,
   "Knowledge (Divine)": 21,
   "Inspect Object": 18,
   "Intuition": 18,
   "Sense Environment": 18,
   "Deception": 7,
   "Intimidate (Cha)": 7,
   "Persuasion": 7,
   "Endurance": 9,
   "Balance": 7,
   "Knowledge (Spiritual)": 21,
   "Knowledge (Medical)": 21
  },
  "maxTurns": 2,
  "resistances": {
   "Cold": 20,
   "Necrotic": 20,
   "Magic": 10
  },
  "vulnerabilities": [
   "Holy"
  ],
  "immunities": [],
  "condImmunities": [
   "Poison",
   "Exhausted",
   "Charmed"
  ],
  "attacks": [
   {
    "name": "Katar",
    "ap": 3,
    "isSpell": false,
    "atkMod": 30,
    "dice": "1d6+16",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Secured",
     "Deadly"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Arcane",
     "Life Draining",
     "Dispelling",
     "Chilling"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Soul Harvest",
    "ap": 4,
    "oncePerRound": true,
    "dc": 37,
    "save": "Resistance (Body)",
    "text": "Blasts a 5 m radius within 25 m; living creatures take 6d8 Necrotic damage and are Severed for 1 round (save (DC 37 Resistance (Body)) for half and no Severed)."
   },
   {
    "name": "Phylactery Surge",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Regains 20 Mana or 20 Health."
   }
  ],
  "abilities": [
   {
    "name": "Phylactery",
    "isReaction": false,
    "text": "While its phylactery exists, the Hierophant reforms 1d10 days after it is destroyed, within 10 meters of the phylactery."
   },
   {
    "name": "Aura of Decay",
    "isReaction": false,
    "text": "Living creatures that start their turn within 5 meters take 2d8 necrotic damage and cannot regain Health until the start of their next turn."
   },
   {
    "name": "Unbreakable Will",
    "isReaction": false,
    "text": "Once per round, when it fails a save, it succeeds instead."
   },
   {
    "name": "Deathly Rebuke",
    "isReaction": true,
    "text": "When a creature deals damage to it, the Hierophant makes it roll a DC 37 Resistance (Body) save. Failure: 3d8 necrotic damage."
   }
  ],
  "spells": {
   "mana": 77,
   "atk": 34,
   "dc": 37,
   "list": [
    "Minor: Necrotic Ray",
    "Sever Life",
    "Grasp of The Grave",
    "Adept: Grave Chill",
    "Armor of Bones",
    "Transfer Vitality",
    "Major: Soul Harvest",
    "Shroud of Ghosts",
    "Grand: Silence of the Grave"
   ]
  },
  "maneuvers": null,
  "lore": "Once a high priest of a forgotten faith, the Hierophant still holds services for a congregation of the dead. It considers the living latecomers.",
  "sprite": "assets/tokens/Lich Hierophant 8x.png"
 },
 {
  "id": "lucian-guard",
  "name": "Lucian Guard",
  "tier": "minion",
  "tr": 2,
  "budget": 1,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Neutral",
  "av": 20,
  "ac": 13,
  "hp": 8,
  "hpDice": "minion: half of 2d8+7",
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "Universal, Solvan",
  "stats": {
   "str": 15,
   "fin": 8,
   "fort": 12,
   "int": 8,
   "wits": 9,
   "cha": 8
  },
  "saves": {
   "mind": 1,
   "body": 3,
   "evasion": 1
  },
  "skills": {
   "Overpower": 4,
   "Inspect Object": 1
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Longsword",
    "ap": 3,
    "isSpell": false,
    "atkMod": 5,
    "dice": "1d10+1",
    "dmgType": "slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Two Handed"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Shield Wall",
    "isReaction": false,
    "text": "The guard gains +2 AC while another Lucian Guard is adjacent to it."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Lucian Guard 8x.png"
 },
 {
  "id": "lucian",
  "name": "Lucian",
  "tier": "solo",
  "tr": 6,
  "budget": 12,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Neutral",
  "av": 40,
  "ac": 26,
  "hp": 70,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "Solvian, Universal",
  "stats": {
   "str": 10,
   "fin": 26,
   "fort": 16,
   "int": 14,
   "wits": 16,
   "cha": 22
  },
  "saves": {
   "mind": 7,
   "body": 7,
   "evasion": 12
  },
  "skills": {
   "Knowledge (Demonic)": 5,
   "Traverse (Fin)": 11,
   "Deception": 9
  },
  "maxTurns": 2,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Aether",
    "ap": 3,
    "isSpell": false,
    "atkMod": 21,
    "dice": "1d8+15",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Light",
     "Deadly I",
     "Secured"
    ],
    "magicBonus": 6,
    "magicTraits": [
     "Phasing (ignores armor",
     "shield and Fortitude bonuses to AC)",
     "Arcane (+1 spell attack and spell DC)",
     "Illuminating"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Unholy Bolt",
    "ap": 4,
    "oncePerRound": true,
    "dc": 20,
    "save": "Resistance (Body)",
    "text": "A 15 meter line. Each creature in it makes a DC 20 Resistance (Body) save. Failure: 3d8 unholy damage and [[Cursed]]. Success: half damage."
   }
  ],
  "abilities": [
   {
    "name": "Undying Devotion",
    "isReaction": false,
    "text": "Lucian gains +2 on saves against being [[Charmed]]."
   },
   {
    "name": "Noble Birthright",
    "isReaction": false,
    "text": "Lucian gains +3 on all Knowledge checks."
   },
   {
    "name": "Demonic Empowerment",
    "isReaction": false,
    "text": "Lucian gains +5 on saves against Demonology spells."
   }
  ],
  "spells": null,
  "maneuvers": {
   "stamina": 38,
   "atk": 15,
   "dc": 22,
   "list": [
    "Vital Strike",
    "Coup De Grace",
    "Iron Body"
   ]
  },
  "lore": "",
  "sprite": "assets/tokens/Lucian 8x.png"
 },
 {
  "id": "magma-core-brute",
  "name": "Magma Core-Brute",
  "tier": "elite",
  "tr": 6,
  "budget": 6,
  "size": "Large",
  "type": "Elemental",
  "alignment": "Neutral",
  "av": 60,
  "ac": 21,
  "hp": 84,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 27,
   "fin": 12,
   "fort": 20,
   "int": 12,
   "wits": 13,
   "cha": 12
  },
  "saves": {
   "mind": 5,
   "body": 9,
   "evasion": 5
  },
  "skills": {
   "Overpower": 10,
   "Endurance": 7,
   "Heavy Object Interaction": 10,
   "Intimidate (Str)": 10,
   "Balance": 3,
   "Traverse (Str)": 10
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 20,
   "Earth": 15
  },
  "vulnerabilities": [
   "Cold"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Molten Slam",
    "ap": 3,
    "isSpell": false,
    "atkMod": 18,
    "dice": "1d12+12",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Heavy",
     "Cleave"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Flaming",
     "Shattering"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Pyroclastic Burst",
    "ap": 4,
    "oncePerRound": true,
    "dc": 19,
    "save": "Evasion",
    "text": "Erupts molten rock in a 3 m radius for 3d8 Fire damage and Burning (save (DC 19 Evasion) for half and no Burning)."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Magma Core-Brute 8x.png"
 },
 {
  "id": "mana-hungry-azure-jelly",
  "name": "Mana-Hungry Azure Jelly",
  "tier": "minion",
  "tr": 3,
  "budget": 1.5,
  "size": "Medium",
  "type": "Slime",
  "alignment": "Neutral",
  "av": 30,
  "ac": 14,
  "hp": 15,
  "hpDice": null,
  "speeds": {
   "walk": 4
  },
  "senses": "Blindsight 10 m",
  "languages": "None",
  "stats": {
   "str": 9,
   "fin": 9,
   "fort": 15,
   "int": 13,
   "wits": 10,
   "cha": 9
  },
  "saves": {
   "mind": 2,
   "body": 4,
   "evasion": 1
  },
  "skills": {
   "Endurance": 4,
   "Knowledge (Arcane)": 3,
   "Sense Environment": 2
  },
  "maxTurns": 1,
  "resistances": {
   "Magic": 15
  },
  "vulnerabilities": [
   "Water"
  ],
  "immunities": [],
  "condImmunities": [
   "Blind",
   "Deaf"
  ],
  "attacks": [
   {
    "name": "Arcane Tendril",
    "ap": 3,
    "isSpell": false,
    "atkMod": 3,
    "dice": "1d6",
    "dmgType": "Magic",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Siphon Spark",
    "isReaction": false,
    "text": "Targets hit lose 2 Mana if they have any."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Mana-Hungry Azure Jelly 8x.png"
 },
 {
  "id": "marissa-tide-herald",
  "name": "Marissa Tide-Herald",
  "tier": "elite",
  "tr": 8,
  "budget": 8,
  "size": "Medium",
  "type": "Angel",
  "alignment": "Lawful Good",
  "av": 80,
  "ac": 24,
  "hp": 120,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 8,
   "swim": 8
  },
  "senses": "Normal Vision",
  "languages": "Celestial, Universal",
  "stats": {
   "str": 13,
   "fin": 13,
   "fort": 25,
   "int": 13,
   "wits": 29,
   "cha": 13
  },
  "saves": {
   "mind": 14,
   "body": 12,
   "evasion": 6
  },
  "skills": {
   "Knowledge (Divine)": 3,
   "Knowledge (Nature)": 3,
   "Survival": 11,
   "Endurance": 9,
   "Intuition": 11,
   "Sense Environment": 11,
   "Persuasion": 3,
   "Traverse (Str)": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Cold": 15,
   "Holy": 15
  },
  "vulnerabilities": [
   "Unholy"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Halberd",
    "ap": 3,
    "isSpell": false,
    "atkMod": 14,
    "dice": "1d10+6",
    "dmgType": "Slashing",
    "extra": [],
    "range": 2,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Heavy",
     "Deadly I",
     "Reach II",
     "Skilled"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Holy",
     "Freezing"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Tidal Blessing",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Restores 3d6 Health and 10 Magical Armor to an ally within 10 m."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 45,
   "atk": 18,
   "dc": 24,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Marissa Tide-Herald 8x.png"
 },
 {
  "id": "marrow-guard-wight",
  "name": "Marrow-Guard Wight",
  "tier": "elite",
  "tr": 5,
  "budget": 5,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 50,
  "ac": 18,
  "hp": 60,
  "hpDice": null,
  "speeds": {
   "walk": 6
  },
  "senses": "Dark Sight 20 m",
  "languages": "Universal",
  "stats": {
   "str": 22,
   "fin": 11,
   "fort": 18,
   "int": 11,
   "wits": 12,
   "cha": 11
  },
  "saves": {
   "mind": 4,
   "body": 7,
   "evasion": 3
  },
  "skills": {
   "Overpower": 8,
   "Endurance": 6,
   "Intimidate (Str)": 8,
   "Sense Environment": 3,
   "Traverse (Str)": 8
  },
  "maxTurns": 1,
  "resistances": {
   "Cold": 10,
   "Necrotic": 15
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [
   "Poison"
  ],
  "attacks": [
   {
    "name": "Longsword",
    "ap": 3,
    "isSpell": false,
    "atkMod": 14,
    "dice": "1d10+9",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Two Handed"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Life Draining"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Grave Chill",
    "ap": 2,
    "oncePerRound": true,
    "dc": 17,
    "save": "Resistance (Body)",
    "text": "Adjacent enemies must save (DC 17 Resistance (Body)) or lose 1 AP on their next turn."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": {
   "stamina": 32,
   "atk": 12,
   "dc": 19,
   "list": []
  },
  "lore": "",
  "sprite": "assets/tokens/Marrow-Guard Wight 8x.png"
 },
 {
  "id": "maw-spawn-hellcat",
  "name": "Maw-Spawn Hellcat",
  "tier": "elite",
  "tr": 5,
  "budget": 5,
  "size": "Medium",
  "type": "Fiend",
  "alignment": "Chaotic Evil",
  "av": 20,
  "ac": 21,
  "hp": 57,
  "hpDice": null,
  "speeds": {
   "walk": 9
  },
  "senses": "Normal Vision",
  "languages": "Infernal, Universal",
  "stats": {
   "str": 11,
   "fin": 22,
   "fort": 12,
   "int": 11,
   "wits": 18,
   "cha": 11
  },
  "saves": {
   "mind": 7,
   "body": 4,
   "evasion": 9
  },
  "skills": {
   "Sneak": 8,
   "Sense Environment": 6,
   "Traverse (Fin)": 8,
   "Balance": 8,
   "Survival": 6
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 15
  },
  "vulnerabilities": [
   "Holy"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Searing Claws",
    "ap": 3,
    "isSpell": false,
    "atkMod": 14,
    "dice": "1d8+9",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Deadly I"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Shadow",
     "Flaming"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Invisible in Light",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Becomes Invisible while standing in bright light until it attacks."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Maw-Spawn Hellcat 8x.png"
 },
 {
  "id": "mire-hag-jenny-greenteeth",
  "name": "Mire-Hag Jenny Greenteeth",
  "tier": "elite",
  "tr": 8,
  "budget": 8,
  "size": "Medium",
  "type": "Cryptid",
  "alignment": "Neutral Evil",
  "av": 100,
  "ac": 19,
  "hp": 107,
  "hpDice": null,
  "speeds": {
   "walk": 5,
   "swim": 7
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 13,
   "fin": 13,
   "fort": 15,
   "int": 28,
   "wits": 24,
   "cha": 13
  },
  "saves": {
   "mind": 12,
   "body": 7,
   "evasion": 6
  },
  "skills": {
   "Sneak": 3,
   "Knowledge (Nature)": 11,
   "Knowledge (History)": 11,
   "Deception": 3,
   "Overpower": 3,
   "Intimidate (Cha)": 3,
   "Survival": 9,
   "Sense Environment": 9
  },
  "maxTurns": 1,
  "resistances": {
   "Poison": 15,
   "Cold": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Reed-Rotted Claws",
    "ap": 3,
    "isSpell": false,
    "atkMod": 14,
    "dice": "1d8+6",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked",
     "Deadly I"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Venomous",
     "Ensnaring"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Drown in the Shallows",
    "ap": 4,
    "oncePerRound": true,
    "dc": 24,
    "save": "Resistance (Body)",
    "text": "Pulls all enemies within 4 m into conjured bog water, dealing 3d8 Poison damage and Pinned (save (DC 24 Resistance (Body)) for half)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 44,
   "atk": 18,
   "dc": 24,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Mire-Hag Jenny Greenteeth 8x.png"
 },
 {
  "id": "mire-maw-basilisk",
  "name": "Mire-Maw Basilisk",
  "tier": "elite",
  "tr": 6,
  "budget": 6,
  "size": "Medium",
  "type": "Magical Beast",
  "alignment": "Neutral",
  "av": 80,
  "ac": 23,
  "hp": 80,
  "hpDice": null,
  "speeds": {
   "walk": 5,
   "swim": 4
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 12,
   "fin": 12,
   "fort": 24,
   "int": 12,
   "wits": 20,
   "cha": 12
  },
  "saves": {
   "mind": 9,
   "body": 11,
   "evasion": 5
  },
  "skills": {
   "Sense Environment": 7,
   "Sneak": 3,
   "Endurance": 9,
   "Survival": 7,
   "Intimidate (Str)": 3,
   "Overpower": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Poison": 15,
   "Earth": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Venomous Bite",
    "ap": 3,
    "isSpell": false,
    "atkMod": 11,
    "dice": "1d8+5",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Piercing",
     "Deadly I"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Corrosive",
     "Venomous"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Petrifying Gaze",
    "ap": 4,
    "oncePerRound": true,
    "dc": 19,
    "save": "Resistance (Body)",
    "text": "Target within 10 m meeting its gaze must save (DC 19 Resistance (Body)) or become Slowed; if already Slowed, becomes Petrified for 1 minute."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Mire-Maw Basilisk 8x.png"
 },
 {
  "id": "mirror-pond-nymph",
  "name": "Mirror-Pond Nymph",
  "tier": "elite",
  "tr": 5,
  "budget": 5,
  "size": "Medium",
  "type": "Spirit",
  "alignment": "Chaotic Neutral",
  "av": 20,
  "ac": 15,
  "hp": 52,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "swim": 7
  },
  "senses": "Normal Vision",
  "languages": "Sylvan, Universal",
  "stats": {
   "str": 11,
   "fin": 11,
   "fort": 12,
   "int": 11,
   "wits": 18,
   "cha": 22
  },
  "saves": {
   "mind": 7,
   "body": 4,
   "evasion": 3
  },
  "skills": {
   "Allure": 8,
   "Persuasion": 8,
   "Deception": 8,
   "Knowledge (Spiritual)": 2,
   "Intuition": 6
  },
  "maxTurns": 1,
  "resistances": {
   "Psychic": 15
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Drowning Touch",
    "ap": 3,
    "isSpell": false,
    "atkMod": 8,
    "dice": "1d6+3",
    "dmgType": "Cold",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Hooked"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Blinding"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Blinding Beauty",
    "ap": 2,
    "oncePerRound": true,
    "dc": 19,
    "save": "Resistance (Mind)",
    "text": "Target within 10 m must save (DC 19 Resistance (Mind)) or become Blind until the end of its next turn."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 32,
   "atk": 12,
   "dc": 19,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Mirror-Pond Nymph 8x.png"
 },
 {
  "id": "mist-peak-yeti",
  "name": "Mist-Peak Yeti",
  "tier": "elite",
  "tr": 7,
  "budget": 7,
  "size": "Large",
  "type": "Cryptid",
  "alignment": "Neutral Evil",
  "av": 70,
  "ac": 22,
  "hp": 105,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "climb": 5
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 30,
   "fin": 13,
   "fort": 22,
   "int": 12,
   "wits": 14,
   "cha": 12
  },
  "saves": {
   "mind": 6,
   "body": 10,
   "evasion": 5
  },
  "skills": {
   "Overpower": 12,
   "Endurance": 8,
   "Survival": 4,
   "Sneak": 3,
   "Intimidate (Str)": 12,
   "Traverse (Str)": 12,
   "Heavy Object Interaction": 12
  },
  "maxTurns": 1,
  "resistances": {
   "Cold": 20
  },
  "vulnerabilities": [
   "Fire"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Glacier Fist",
    "ap": 3,
    "isSpell": false,
    "atkMod": 21,
    "dice": "1d12+14",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Heavy",
     "Cleave"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Chilling"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Avalanche Roar",
    "ap": 4,
    "oncePerRound": true,
    "dc": 24,
    "save": "Resistance (Mind)",
    "text": "Roars in a 6 m cone; creatures take 3d8 Cold damage and become Fearful (save (DC 24 Resistance (Mind)) for half)."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": {
   "stamina": 44,
   "atk": 18,
   "dc": 24,
   "list": []
  },
  "lore": "",
  "sprite": "assets/tokens/Mist-Peak Yeti 8x.png"
 },
 {
  "id": "mithril-shield-bearer",
  "name": "Mithril Shield-Bearer",
  "tier": "minion",
  "tr": 8,
  "budget": 4,
  "size": "Medium",
  "type": "Golem",
  "alignment": "Neutral",
  "av": 80,
  "ac": 23,
  "hp": 60,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "Understands creator's language",
  "stats": {
   "str": 21,
   "fin": 11,
   "fort": 24,
   "int": 11,
   "wits": 12,
   "cha": 11
  },
  "saves": {
   "mind": 6,
   "body": 12,
   "evasion": 5
  },
  "skills": {
   "Endurance": 9,
   "Overpower": 7,
   "Teamwork": 2,
   "Heavy Object Interaction": 7,
   "Balance": 2,
   "Inspect Object": 3,
   "Sense Environment": 3,
   "Traverse (Str)": 7
  },
  "maxTurns": 1,
  "resistances": {
   "Slashing": 15,
   "Magic": 10
  },
  "vulnerabilities": [
   "Air"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Mace",
    "ap": 3,
    "isSpell": false,
    "atkMod": 14,
    "dice": "1d6+3",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly I"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Aegis Wall",
    "isReaction": false,
    "text": "Adjacent allies gain +2 AC."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Mithril Shield-Bearer 8x.png"
 },
 {
  "id": "monarch-stag",
  "name": "Monarch Stag",
  "tier": "minion",
  "tr": 3,
  "budget": 1.5,
  "size": "Large",
  "type": "Beast",
  "alignment": "Neutral",
  "av": 10,
  "ac": 15,
  "hp": 14,
  "hpDice": null,
  "speeds": {
   "walk": 9
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 13,
   "fin": 15,
   "fort": 10,
   "int": 9,
   "wits": 13,
   "cha": 9
  },
  "saves": {
   "mind": 3,
   "body": 2,
   "evasion": 4
  },
  "skills": {
   "Traverse (Fin)": 4,
   "Sense Environment": 3,
   "Balance": 4
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Antler Sweep",
    "ap": 3,
    "isSpell": false,
    "atkMod": 6,
    "dice": "1d6+1",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Cleave"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Fleet Bound",
    "isReaction": false,
    "text": "May jump up to 4 m horizontally as part of normal movement."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Monarch Stag 8x.png"
 },
 {
  "id": "mother-of-locusts",
  "name": "Mother of Locusts",
  "tier": "solo",
  "tr": 8,
  "budget": 16,
  "size": "Giant",
  "type": "Fiend",
  "alignment": "Evil",
  "av": 110,
  "ac": 31,
  "hp": 131,
  "hpDice": null,
  "speeds": {
   "walk": 2,
   "fly": 8
  },
  "senses": "Blind Sight 30 m",
  "languages": "Bellsybabble",
  "stats": {
   "str": 30,
   "fin": 21,
   "fort": 30,
   "int": 13,
   "wits": 26,
   "cha": 10
  },
  "saves": {
   "mind": 13,
   "body": 15,
   "evasion": 10
  },
  "skills": {
   "Intimidate (Str)": 14,
   "Overpower": 14,
   "Sense Environment": 11
  },
  "maxTurns": 2,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [
   "[[Charmed]]",
   "[[Fearful]]",
   "[[Paralyzed]]"
  ],
  "attacks": [
   {
    "name": "Swarming Claws",
    "ap": 3,
    "isSpell": false,
    "atkMod": 29,
    "dice": "2d8+19",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Cleave",
     "Deadly I"
    ],
    "magicBonus": 8,
    "magicTraits": [
     "Leeching (regain 2d4 Mana or 1d6 Stamina)",
     "Venomous (+1d8 poison)",
     "Shattering (-1 AC",
     "movement and attacks)",
     "Accuracy II"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Locust Swarm",
    "ap": 4,
    "oncePerRound": true,
    "dc": 25,
    "save": "Resistance (Body)",
    "text": "Each creature within 10 meters makes a DC 25 Resistance (Body) save. Failure: 4d6 piercing damage and [[Blind]] until the end of its next turn. Success: half damage."
   }
  ],
  "abilities": [
   {
    "name": "Swarm Body",
    "isReaction": false,
    "text": "The Mother of Locusts has resistance 10 to damage from any effect that targets only her."
   },
   {
    "name": "Ravenous Hunger",
    "isReaction": false,
    "text": "At the start of her turn, each creature within 5 meters makes a DC 23 Resistance (Mind) save or loses 2 AP on its next turn."
   },
   {
    "name": "Flight Mastery",
    "isReaction": false,
    "text": "While flying she gains +4 on Evasion saves and ignores effects that reduce her speed."
   },
   {
    "name": "Unbreakable Will",
    "isReaction": false,
    "text": "Once per round, when she fails a save, she succeeds instead."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "The Mother of Locusts is a towering fiend, its form a writhing mass of buzzing wings and clawing, ravenous insects. Each movement releases a tide of locusts that devour everything in their path. Thought to be an ancient servant of famine gods, this fiend is feared as both a harbinger of destruction and a manifestation of hunger itself.  **Player Knowledge Check:**  - **DC 10 (Common Knowledge):** The Mother of Locusts is known to devour entire crops and leave wastelands in her wake. - **DC 15 (Uncommon Knowledge):** The swarm body grants her near-invincibility against isolated attacks. Coordinated strikes are more effective. - **DC 20 (Rare Knowledge):** Her connection to the locusts allows her to sense the environment through them, even in complete darkness or magical silence.",
  "sprite": "assets/tokens/Mother of Locusts 8x.png"
 },
 {
  "id": "mummified-sun-priest",
  "name": "Mummified Sun-Priest",
  "tier": "elite",
  "tr": 6,
  "budget": 6,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 60,
  "ac": 21,
  "hp": 72,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 12,
   "fin": 12,
   "fort": 20,
   "int": 12,
   "wits": 24,
   "cha": 12
  },
  "saves": {
   "mind": 11,
   "body": 9,
   "evasion": 5
  },
  "skills": {
   "Knowledge (Divine)": 3,
   "Knowledge (History)": 3,
   "Intimidate (Cha)": 3,
   "Endurance": 7,
   "Sense Environment": 9,
   "Intuition": 9
  },
  "maxTurns": 1,
  "resistances": {
   "Necrotic": 15,
   "Earth": 10
  },
  "vulnerabilities": [
   "Fire"
  ],
  "immunities": [],
  "condImmunities": [
   "Poison"
  ],
  "attacks": [
   {
    "name": "Mace",
    "ap": 3,
    "isSpell": false,
    "atkMod": 11,
    "dice": "1d6+5",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly I"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Entropic",
     "Unholy"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Mummy Rot",
    "ap": 2,
    "oncePerRound": true,
    "dc": 21,
    "save": "Resistance (Body)",
    "text": "Target hit in melee must save (DC 21 Resistance (Body)) or become Diseased and Cursed."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 36,
   "atk": 14,
   "dc": 21,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Mummified Sun-Priest 8x.png"
 },
 {
  "id": "myconid-sovereign",
  "name": "Myconid Sovereign",
  "tier": "elite",
  "tr": 6,
  "budget": 6,
  "size": "Medium",
  "type": "Plant",
  "alignment": "Neutral",
  "av": 60,
  "ac": 21,
  "hp": 78,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 12,
   "fin": 12,
   "fort": 20,
   "int": 12,
   "wits": 24,
   "cha": 12
  },
  "saves": {
   "mind": 11,
   "body": 9,
   "evasion": 5
  },
  "skills": {
   "Knowledge (Nature)": 3,
   "Persuasion": 3,
   "Sense Environment": 9,
   "Intuition": 9,
   "Endurance": 7,
   "Knowledge (Spiritual)": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Poison": 15,
   "Psychic": 10
  },
  "vulnerabilities": [
   "Fire"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Spore Fist",
    "ap": 3,
    "isSpell": false,
    "atkMod": 10,
    "dice": "1d8+4",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Cleave",
     "Light"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Venomous",
     "Guiding"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Hallucinogenic Spores",
    "ap": 4,
    "oncePerRound": true,
    "dc": 21,
    "save": "Resistance (Mind)",
    "text": "Releases spores in a 4 m radius; enemies take 3d8 Psychic damage and become Nauseated (save (DC 21 Resistance (Mind)) for half and no Nauseated)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 36,
   "atk": 14,
   "dc": 21,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Myconid Sovereign 8x.png"
 },
 {
  "id": "nether-forge-balor",
  "name": "Nether-Forge Balor",
  "tier": "solo",
  "tr": 20,
  "budget": 40,
  "size": "Giant",
  "type": "Fiend",
  "alignment": "Chaotic Evil",
  "av": 240,
  "ac": 39,
  "hp": 551,
  "hpDice": null,
  "speeds": {
   "walk": 8,
   "fly": 10
  },
  "senses": "True Sight 40 m",
  "languages": "Infernal, Universal",
  "stats": {
   "str": 72,
   "fin": 25,
   "fort": 30,
   "int": 56,
   "wits": 30,
   "cha": 25
  },
  "saves": {
   "mind": 21,
   "body": 21,
   "evasion": 18
  },
  "skills": {
   "Overpower": 33,
   "Intimidate (Str)": 33,
   "Knowledge (Demonic)": 25,
   "Knowledge (Arcane)": 25,
   "Endurance": 12,
   "Heavy Object Interaction": 33,
   "Intuition": 12,
   "Sense Environment": 12,
   "Deception": 9,
   "Teamwork": 9,
   "Traverse (Str)": 33,
   "Balance": 9,
   "Persuasion": 9,
   "Knowledge (History)": 25,
   "Knowledge (Divine)": 25,
   "Survival": 12,
   "Inspect Object": 12,
   "Sneak": 9,
   "Allure": 9,
   "Knowledge (Spiritual)": 25
  },
  "maxTurns": 2,
  "resistances": {
   "Fire": 30,
   "Unholy": 25,
   "Slashing": 15
  },
  "vulnerabilities": [
   "Holy"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Whip",
    "ap": 3,
    "isSpell": false,
    "atkMod": 62,
    "dice": "1d4+42",
    "dmgType": "Slashing",
    "extra": [],
    "range": 4,
    "ranged": false,
    "reach": 3,
    "traits": [
     "Reach III",
     "Light",
     "Cleave",
     "Skilled"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Vorpal",
     "Flaming",
     "Unholy",
     "Shattering"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Doomsday Conflagration",
    "ap": 4,
    "oncePerRound": true,
    "dc": 44,
    "save": "Evasion",
    "text": "Detonates apocalyptic hellfire in an 8 m radius for 8d8 Fire and Unholy damage and Burning (save (DC 44 Evasion) for half)."
   },
   {
    "name": "Flame Lash Pull",
    "ap": 2,
    "oncePerRound": true,
    "dc": 52,
    "save": "Resistance (Body)",
    "text": "Pulls a creature within 10 m adjacent to it and applies Burning unless it succeeds on a save (DC 52 Resistance (Body))."
   }
  ],
  "abilities": [
   {
    "name": "Fire Aura",
    "isReaction": false,
    "text": "Creatures that start their turn within 5 meters take 4d6 fire damage. Weapons that hit it take 1d6 damage unless magical."
   },
   {
    "name": "Death Throes",
    "isReaction": false,
    "text": "When the Balor dies it explodes. Each creature within 10 meters makes a DC 52 Evasion save. Failure: 10d8 fire damage. Success: half damage."
   },
   {
    "name": "Unbreakable Will",
    "isReaction": false,
    "text": "Once per round, when it fails a save, it succeeds instead."
   },
   {
    "name": "Flame Whip Snare",
    "isReaction": true,
    "text": "When a creature flies or teleports within 10 meters, the Balor lashes it. The creature makes a DC 52 Evasion save or is pulled to the Balor and [[Burning]]."
   }
  ],
  "spells": {
   "mana": 96,
   "atk": 44,
   "dc": 44,
   "list": [
    "Minor: Hurl Fire",
    "Heat Object",
    "Adept: Fireball",
    "Explosion",
    "Whip of Flame",
    "Major: Hellgate",
    "Blinding Flash",
    "Grand: Catastrophe",
    "Caldera"
   ]
  },
  "maneuvers": {
   "stamina": 112,
   "atk": 52,
   "dc": 52,
   "list": [
    "Overhead Cleave",
    "Flame Weapon",
    "Skyfall"
   ]
  },
  "lore": "Balors forge the chains of the Underworld in the furnace at its heart. When one walks the mortal world, the ground it crosses stays hot for a year.",
  "sprite": "assets/tokens/Nether-Forge Balor 8x.png"
 },
 {
  "id": "nightwing",
  "name": "Nightwing",
  "tier": "elite",
  "tr": 8,
  "budget": 8,
  "size": "Large",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 40,
  "ac": 30,
  "hp": 124,
  "hpDice": "8d12+72",
  "speeds": {
   "walk": 4
  },
  "senses": "Blind Sight 20 meters",
  "languages": "None",
  "stats": {
   "str": 34,
   "fin": 32,
   "fort": 16,
   "int": 8,
   "wits": 12,
   "cha": 8
  },
  "saves": {
   "mind": 6,
   "body": 8,
   "evasion": 16
  },
  "skills": {
   "Sense Environment": 10
  },
  "maxTurns": 1,
  "resistances": {
   "Necrotic": 5,
   "Cold": 5
  },
  "vulnerabilities": [],
  "immunities": [
   "Poison"
  ],
  "condImmunities": [
   "Bleeding",
   "Poisoned",
   "Blind"
  ],
  "attacks": [
   {
    "name": "Talons",
    "ap": 3,
    "isSpell": false,
    "atkMod": 25,
    "dice": "1d10+17",
    "dmgType": "slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked",
     "Deadly I. . The attack and damage below include it"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Life Draining",
     "Thunderous (+1d8 air)"
    ],
    "note": ""
   },
   {
    "name": "Blood Drinker Bite",
    "ap": 3,
    "isSpell": false,
    "atkMod": 21,
    "dice": "1d8+13",
    "dmgType": "piercing",
    "extra": [
     {
      "dice": "2d6",
      "type": "necrotic"
     }
    ],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Flyby",
    "isReaction": false,
    "text": "The Nightwing does not provoke opportunity attacks when it flies out of a creature's reach."
   },
   {
    "name": "Echolocation",
    "isReaction": false,
    "text": "Darkness and Invisible mean nothing to it within 20 meters. While Deaf it is Blind."
   },
   {
    "name": "Holy Weakness",
    "isReaction": false,
    "text": "Holy damage hits its Health directly. In direct sunlight it can't regain Health."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "Giant bats raised on vampire blood. The Dracul use them as scouts, as mounts for their knights, and as a quick way to carry a screaming villager off a rooftop. A flock circling a village at dusk means someone in it owes the forest a debt.",
  "sprite": "assets/tokens/Nightwing 8x.png"
 },
 {
  "id": "nine-tailed-kitsune",
  "name": "Nine-Tailed Kitsune",
  "tier": "elite",
  "tr": 8,
  "budget": 8,
  "size": "Medium",
  "type": "Spirit",
  "alignment": "Chaotic Neutral",
  "av": 80,
  "ac": 19,
  "hp": 107,
  "hpDice": null,
  "speeds": {
   "walk": 7
  },
  "senses": "Normal Vision",
  "languages": "Sylvan, Universal",
  "stats": {
   "str": 13,
   "fin": 13,
   "fort": 14,
   "int": 24,
   "wits": 14,
   "cha": 28
  },
  "saves": {
   "mind": 7,
   "body": 7,
   "evasion": 6
  },
  "skills": {
   "Deception": 11,
   "Allure": 11,
   "Persuasion": 11,
   "Knowledge (Spiritual)": 9,
   "Knowledge (Arcane)": 9,
   "Sneak": 3,
   "Intuition": 4,
   "Sense Environment": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 15,
   "Psychic": 15
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Foxfire Strike",
    "ap": 3,
    "isSpell": false,
    "atkMod": 14,
    "dice": "1d8+6",
    "dmgType": "Fire",
    "extra": [],
    "range": 15,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Light",
     "Ranged (15)"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Shadow",
     "Arcane",
     "Illuminating"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Phantasmal Illusion",
    "ap": 4,
    "oncePerRound": true,
    "dc": 24,
    "save": "Resistance (Mind)",
    "text": "Creates blinding foxfire illusions in a 4 m radius; enemies take 3d8 Psychic damage and become Charmed or Fearful (save (DC 24 Resistance (Mind)) for half)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 44,
   "atk": 18,
   "dc": 24,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Nine-Tailed Kitsune 8x.png"
 },
 {
  "id": "novan-iron-fist-monk",
  "name": "Novan Iron-Fist Monk",
  "tier": "elite",
  "tr": 8,
  "budget": 8,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Lawful Neutral",
  "av": 30,
  "ac": 27,
  "hp": 115,
  "hpDice": null,
  "speeds": {
   "walk": 8
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 13,
   "fin": 28,
   "fort": 15,
   "int": 13,
   "wits": 24,
   "cha": 13
  },
  "saves": {
   "mind": 12,
   "body": 7,
   "evasion": 14
  },
  "skills": {
   "Balance": 11,
   "Traverse (Fin)": 11,
   "Intuition": 9,
   "Endurance": 4,
   "Overpower": 3,
   "Sense Environment": 9,
   "Knowledge (Spiritual)": 3,
   "Sleight of Hand": 11
  },
  "maxTurns": 1,
  "resistances": {
   "Bludgeoning": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Katar",
    "ap": 3,
    "isSpell": false,
    "atkMod": 23,
    "dice": "1d6+14",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Secured",
     "Deadly"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Forceful",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Stunning Palm",
    "ap": 2,
    "oncePerRound": true,
    "dc": 24,
    "save": "Resistance (Body)",
    "text": "On a melee hit, target must save (DC 24 Resistance (Body)) or be Stunned until the end of its next turn."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": {
   "stamina": 44,
   "atk": 18,
   "dc": 24,
   "list": []
  },
  "lore": "",
  "sprite": "assets/tokens/Novan Iron-Fist Monk 8x.png"
 },
 {
  "id": "null-spire-gazer",
  "name": "Null-Spire Gazer",
  "tier": "elite",
  "tr": 7,
  "budget": 7,
  "size": "Medium",
  "type": "Outsider",
  "alignment": "Chaotic Evil",
  "av": 90,
  "ac": 18,
  "hp": 87,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 6
  },
  "senses": "True Sight 30 m",
  "languages": "Void-Speech, Telepathy",
  "stats": {
   "str": 13,
   "fin": 12,
   "fort": 14,
   "int": 26,
   "wits": 22,
   "cha": 12
  },
  "saves": {
   "mind": 10,
   "body": 6,
   "evasion": 5
  },
  "skills": {
   "Sense Environment": 8,
   "Knowledge (Arcane)": 10,
   "Intuition": 8,
   "Inspect Object": 8,
   "Sneak": 3,
   "Intimidate (Cha)": 3,
   "Deception": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Magic": 15,
   "Psychic": 15
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Entropy Ray",
    "ap": 3,
    "isSpell": false,
    "atkMod": 12,
    "dice": "1d8+5",
    "dmgType": "Magic",
    "extra": [],
    "range": 20,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Ranged (20)",
     "Piercing"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Dispelling"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Antimagic Eye",
    "ap": 4,
    "oncePerRound": true,
    "dc": 22,
    "save": "Resistance (Mind)",
    "text": "Projects a 10 m cone of nullification; creatures take 3d8 Magic damage and are Severed for 1 round (save (DC 22 Resistance (Mind)) for half)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 40,
   "atk": 16,
   "dc": 22,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Null-Spire Gazer 8x.png"
 },
 {
  "id": "obsidian-inquisitor",
  "name": "Obsidian Inquisitor",
  "tier": "elite",
  "tr": 7,
  "budget": 7,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Lawful Neutral",
  "av": 30,
  "ac": 18,
  "hp": 94,
  "hpDice": null,
  "speeds": {
   "walk": 6
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 22,
   "fin": 13,
   "fort": 14,
   "int": 12,
   "wits": 26,
   "cha": 12
  },
  "saves": {
   "mind": 12,
   "body": 6,
   "evasion": 5
  },
  "skills": {
   "Intuition": 10,
   "Knowledge (Divine)": 3,
   "Intimidate (Cha)": 3,
   "Sense Environment": 10,
   "Endurance": 4,
   "Overpower": 8,
   "Inspect Object": 10
  },
  "maxTurns": 1,
  "resistances": {
   "Unholy": 10,
   "Psychic": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Longsword",
    "ap": 3,
    "isSpell": false,
    "atkMod": 18,
    "dice": "1d10+10",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Two Handed"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Holy",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Sanctified Judgment",
    "ap": 4,
    "oncePerRound": true,
    "dc": 22,
    "save": "Resistance (Mind)",
    "text": "Calls down radiant fire in a 3 m radius within 15 m; creatures take 3d8 Holy damage and are Silenced for 1 round (save (DC 22 Resistance (Mind)) for half)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 40,
   "atk": 16,
   "dc": 22,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Obsidian Inquisitor 8x.png"
 },
 {
  "id": "obsidian-spell-breaker",
  "name": "Obsidian Spell-Breaker",
  "tier": "elite",
  "tr": 9,
  "budget": 9,
  "size": "Large",
  "type": "Golem",
  "alignment": "Neutral",
  "av": 90,
  "ac": 20,
  "hp": 138,
  "hpDice": null,
  "speeds": {
   "walk": 6
  },
  "senses": "Normal Vision",
  "languages": "Understands creator's language",
  "stats": {
   "str": 34,
   "fin": 14,
   "fort": 15,
   "int": 26,
   "wits": 15,
   "cha": 13
  },
  "saves": {
   "mind": 7,
   "body": 7,
   "evasion": 7
  },
  "skills": {
   "Knowledge (Arcane)": 10,
   "Inspect Object": 4,
   "Overpower": 14,
   "Endurance": 4,
   "Sense Environment": 4,
   "Intuition": 4,
   "Heavy Object Interaction": 14,
   "Balance": 4,
   "Intimidate (Str)": 14
  },
  "maxTurns": 1,
  "resistances": {
   "Magic": 25,
   "Fire": 15
  },
  "vulnerabilities": [
   "Bludgeoning"
  ],
  "immunities": [],
  "condImmunities": [
   "Poison",
   "Charmed"
  ],
  "attacks": [
   {
    "name": "Claymore",
    "ap": 3,
    "isSpell": false,
    "atkMod": 27,
    "dice": "2d10+17",
    "dmgType": "Slashing",
    "extra": [],
    "range": 2,
    "ranged": false,
    "reach": 1,
    "traits": [
     "Heavy",
     "Cleave",
     "Reach I",
     "Skilled"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Dispelling",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Nullify Core",
    "ap": 2,
    "oncePerRound": true,
    "dc": 23,
    "save": "Resistance (Mind)",
    "text": "Target caster within 10 m must save (DC 23 Resistance (Mind)) or lose 10 Mana and be Silenced until the end of its next turn."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": {
   "stamina": 52,
   "atk": 22,
   "dc": 27,
   "list": []
  },
  "lore": "",
  "sprite": "assets/tokens/Obsidian Spell-Breaker 8x.png"
 },
 {
  "id": "obsidian-glass-efreeti",
  "name": "Obsidian-Glass Efreeti",
  "tier": "elite",
  "tr": 10,
  "budget": 10,
  "size": "Large",
  "type": "Elemental",
  "alignment": "Neutral",
  "av": 100,
  "ac": 22,
  "hp": 164,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 8
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 36,
   "fin": 14,
   "fort": 16,
   "int": 28,
   "wits": 16,
   "cha": 14
  },
  "saves": {
   "mind": 9,
   "body": 9,
   "evasion": 8
  },
  "skills": {
   "Intimidate (Cha)": 4,
   "Deception": 4,
   "Overpower": 15,
   "Knowledge (Arcane)": 11,
   "Persuasion": 4,
   "Sense Environment": 5,
   "Intuition": 5,
   "Endurance": 5,
   "Heavy Object Interaction": 15,
   "Allure": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 25,
   "Slashing": 10
  },
  "vulnerabilities": [
   "Cold"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Tachi",
    "ap": 3,
    "isSpell": false,
    "atkMod": 29,
    "dice": "1d10+19",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Two Handed",
     "Light"
    ],
    "magicBonus": 5,
    "magicTraits": [
     "Flaming",
     "Shattering",
     "Vortex"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Cinder Cage",
    "ap": 4,
    "oncePerRound": true,
    "dc": 25,
    "save": "Evasion",
    "text": "Surrounds a target within 15 m in a 3 m ring of fire; crossing or starting in it deals 4d6 Fire damage (save (DC 25 Evasion) for half)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 48,
   "atk": 20,
   "dc": 25,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Obsidian-Glass Efreeti 8x.png"
 },
 {
  "id": "abilities",
  "name": "Abilities",
  "tier": "solo",
  "tr": 19,
  "budget": 38,
  "size": "Giant",
  "type": "Fiend",
  "alignment": "Evil",
  "av": 150,
  "ac": 48,
  "hp": 509,
  "hpDice": null,
  "speeds": {
   "walk": 9,
   "fly": 12
  },
  "senses": "Normal Vision",
  "languages": "All",
  "stats": {
   "str": 55,
   "fin": 36,
   "fort": 38,
   "int": 20,
   "wits": 33,
   "cha": 47
  },
  "saves": {
   "mind": 21,
   "body": 24,
   "evasion": 23
  },
  "skills": {
   "Intimidate (Str)": 30,
   "Sense Environment": 19,
   "Overpower": 26,
   "Knowledge Demonic": 21
  },
  "maxTurns": 2,
  "resistances": {
   "Piercing": 15,
   "Slashing": 15,
   "Bludgeoning": 15,
   "Air": 20
  },
  "vulnerabilities": [],
  "immunities": [
   "Unholy",
   "Fire",
   "Cold"
  ],
  "condImmunities": [
   "[[Charmed]]",
   "[[Possessed]]",
   "[[Fearful]]",
   "[[Bleeding]]",
   "[[Cursed]]"
  ],
  "attacks": [
   {
    "name": "Nocturne Flute",
    "ap": 3,
    "isSpell": false,
    "atkMod": 52,
    "dice": "10d4+33",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Exotic. . The attack and damage below include it"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Enchanted II (ignores 10 resistance)",
     "Tempo",
     "Unholy (ignores 5 resistance",
     "+4d4 vs good-aligned creatures)",
     "Entropic"
    ],
    "note": ""
   },
   {
    "name": "Claw",
    "ap": 3,
    "isSpell": false,
    "atkMod": 42,
    "dice": "3d4+23",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked",
     "Cleave"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Sin's Temptation",
    "ap": 3,
    "oncePerRound": false,
    "dc": null,
    "save": null,
    "text": "When a creature enters a shrine of Oldura, Oldura may create a projection of themselves to speak to all targets in his shrine."
   },
   {
    "name": "Soul Eater",
    "ap": 3,
    "oncePerRound": false,
    "dc": 38,
    "save": "Resistance (Body)",
    "text": "A creature that can see Oldura van have its gaze met at the start of each of Oldura's turns. A creature that has its gaze met must succeed a DC 38 Resistance (Body) save or become paralyzed. On it's turn next turn it must repeat its save on a failure gaining the [[Petrified|petrified]] condition as they turn into a husk that has its soul siphoned. While Oldura is alive the soul is devoured in 20 hours as the husk dies. Killing Oldura frees all souls he is currently devouring.  A soul that has been digested for 9 hours gains the [[Severed]] condition. A creature devoured for 15 hours becomes paralyzed. A creature may avert its gaze from Oldura on its turn suffering the [[Blind|blind]] condition for its turn. This is a petrification effect."
   },
   {
    "name": "Aura of the All Consuming",
    "ap": 3,
    "oncePerRound": false,
    "dc": 38,
    "save": "Resistance (Mind)",
    "text": "A creature that begins its turn within 10 meters of Oldura must succeed a DC 38 Resistance (Mind) save or become fearful of Oldura for 1 hour. In addition to this, the creature gains the Curse of **Gluttonous Perfection.** At the start of the creature's turns, it can reroll it's saving throw. A creature remains fearful/[[Hopeless|hopeless]] until it succeed the Resistance (Mind) save."
   },
   {
    "name": "Gluttonous Perfection",
    "ap": 3,
    "oncePerRound": false,
    "dc": null,
    "save": null,
    "text": "All dice a creature rolls maximum on, can reroll an additional die and add it to the total rolled. Die added by this feature are applicable to its effects."
   },
   {
    "name": "Devil's Serenade",
    "ap": 3,
    "oncePerRound": false,
    "dc": null,
    "save": null,
    "text": "Songs: At the start of each of its turns the Alqan plays a song on its flute creating an effect for all targets in a 20 meter radius. Only creatures able to hear its song is effected by them. The DC for all of Oldura's songs is 38. Song of Disorder: All Oldura creatures of the [[Oldura]]'s choice that start their turn in the song of discord must succeed on a Resistance (Mind) check or spend its AP making attacks against a target the Alqan chooses. The Alqan may assign different targets for each effected creature. This is a charm effect Song of Obstruction: All creatures of the Alqan's choice that are concentrating must succeed on a Resistance (Mind) check or lose concentration. Song of Blood Frenzy: All allies within range receive a bonus to attack and all damage rolls equal to the Alqan's Charisma modifier. Song of Resilience: All allied creatures receive a bonus to Evasion, Resistance (Mind) and Resistance (Body) saves equal to its Charisma modifier. Song of Rot: All creatures of the Alqan's choice must succeed on a Resistance (Body) or take 10d4 necrotic damage."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 85,
   "atk": 38,
   "dc": 38,
   "list": []
  },
  "maneuvers": {
   "stamina": 93,
   "atk": 42,
   "dc": 42,
   "list": []
  },
  "lore": "Oldura mostly known as Father Famine is the embodiment of the Sin of Gluttony. Creating a shrine of Oldura requires a banquet of at least 10,000 silver to be adorned by a filled Soul Ruby. Appearing as a large shadow figure, father famine is known to be able to perfectly resemble a human though he is unable to project outside of his shrine. While Oldura is always dressed, the shine is protected by the most elite in their ranks.    History Once an Alquan of the Underworld, Oldura was the most beautiful musician of the Underworld. Elesnia heard rumors of his songs and summoned the fiend to play. His music alluring enough to entice Elesnia she promoted him to a sin. The Sin of excess he always had everything. The most feared general of the Underworld, when Malrakin insisted it was beneath him to conquer humans he rejected the offer and headed south the to conquer the dragon lords. Azadriel the sin of [[Sloth]] commanded him to go with The Manaquin, the sin of [[Lust]] then and Jamiesah the sin of [[Envy]] insisted he join he was sent to conquer alone Wolren but he was ordered to stay in Nyxmere despite Jamisah's protest.   Oldura is",
  "sprite": null
 },
 {
  "id": "olzure",
  "name": "Olzure",
  "tier": "solo",
  "tr": 6,
  "budget": 12,
  "size": "Giant",
  "type": "Fiend",
  "alignment": "Neutral",
  "av": 80,
  "ac": 22,
  "hp": 85,
  "hpDice": null,
  "speeds": {
   "walk": 2,
   "fly": 6
  },
  "senses": "Normal Vision",
  "languages": "Bellsybabble, Spirit, Cryptic, Universal",
  "stats": {
   "str": 26,
   "fin": 12,
   "fort": 22,
   "int": 24,
   "wits": 18,
   "cha": 10
  },
  "saves": {
   "mind": 8,
   "body": 10,
   "evasion": 5
  },
  "skills": {},
  "maxTurns": 2,
  "resistances": {
   "Piercing": 10,
   "Slashing": 10,
   "Bludgeoning": 10,
   "Cold": 5,
   "Fire": 5
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Wings",
    "ap": 3,
    "isSpell": false,
    "atkMod": 15,
    "dice": "2d10+9",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   },
   {
    "name": "Claw",
    "ap": 3,
    "isSpell": false,
    "atkMod": 21,
    "dice": "2d4+15",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 1,
    "traits": [
     "Hooked",
     "Deadly I",
     "Reach. . The attack and damage below include it"
    ],
    "magicBonus": 6,
    "magicTraits": [
     "Thunderous (+1d8 air)",
     "Forceful",
     "Entropic"
    ],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Olzure 8x.png"
 },
 {
  "id": "pact-broker-cambion",
  "name": "Pact-Broker Cambion",
  "tier": "elite",
  "tr": 6,
  "budget": 6,
  "size": "Medium",
  "type": "Fiend",
  "alignment": "Lawful Evil",
  "av": 20,
  "ac": 21,
  "hp": 68,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 6
  },
  "senses": "Normal Vision",
  "languages": "Infernal, Universal",
  "stats": {
   "str": 12,
   "fin": 20,
   "fort": 13,
   "int": 11,
   "wits": 13,
   "cha": 23
  },
  "saves": {
   "mind": 5,
   "body": 5,
   "evasion": 9
  },
  "skills": {
   "Deception": 8,
   "Persuasion": 8,
   "Knowledge (Demonic)": 2,
   "Allure": 8,
   "Intuition": 3,
   "Sneak": 7
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 10,
   "Unholy": 10
  },
  "vulnerabilities": [
   "Holy"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Rapier",
    "ap": 3,
    "isSpell": false,
    "atkMod": 15,
    "dice": "1d6+9",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Deadly"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Unholy",
     "Guiding"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Bind Bargain",
    "ap": 2,
    "oncePerRound": true,
    "dc": 20,
    "save": "Resistance (Mind)",
    "text": "Curses a target within 12 m; on failed save (DC 20 Resistance (Mind)), target becomes Cursed until the end of its next turn."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 35,
   "atk": 13,
   "dc": 20,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Pact-Broker Cambion 8x.png"
 },
 {
  "id": "pale-death-knight-sovereign",
  "name": "Pale Death-Knight Sovereign",
  "tier": "solo",
  "tr": 18,
  "budget": 36,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 100,
  "ac": 36,
  "hp": 442,
  "hpDice": null,
  "speeds": {
   "walk": 7
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 59,
   "fin": 23,
   "fort": 28,
   "int": 23,
   "wits": 28,
   "cha": 51
  },
  "saves": {
   "mind": 19,
   "body": 19,
   "evasion": 16
  },
  "skills": {
   "Overpower": 26,
   "Intimidate (Cha)": 22,
   "Endurance": 11,
   "Knowledge (History)": 8,
   "Teamwork": 22,
   "Intuition": 11,
   "Sense Environment": 11,
   "Balance": 8,
   "Traverse (Str)": 26,
   "Heavy Object Interaction": 26,
   "Deception": 22,
   "Persuasion": 22,
   "Knowledge (Demonic)": 8,
   "Knowledge (Divine)": 8,
   "Survival": 11,
   "Inspect Object": 11,
   "Sneak": 8,
   "Allure": 22
  },
  "maxTurns": 2,
  "resistances": {
   "Necrotic": 25,
   "Cold": 20,
   "Slashing": 15
  },
  "vulnerabilities": [
   "Holy"
  ],
  "immunities": [],
  "condImmunities": [
   "Poison",
   "Fearful",
   "Exhausted"
  ],
  "attacks": [
   {
    "name": "Claymore",
    "ap": 3,
    "isSpell": false,
    "atkMod": 54,
    "dice": "2d10+35",
    "dmgType": "Slashing",
    "extra": [],
    "range": 2,
    "ranged": false,
    "reach": 1,
    "traits": [
     "Heavy",
     "Cleave",
     "Reach I",
     "Skilled"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Vorpal",
     "Unholy",
     "Life Draining",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Frostfire Cataclysm",
    "ap": 4,
    "oncePerRound": true,
    "dc": 40,
    "save": "Resistance (Body)",
    "text": "Unleashes black frostfire in a 7 m radius; enemies take 7d8 Necrotic damage and are Freezing (save (DC 40 Resistance (Body)) for half and no Freezing)."
   },
   {
    "name": "Command the Damned",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "All Undead allies within 15 m gain +3 to attack rolls and 2 m extra movement until his next turn."
   }
  ],
  "abilities": [
   {
    "name": "Sovereign of the Damned",
    "isReaction": false,
    "text": "Undead allies within 30 meters gain +2 to attack and damage rolls and cannot be turned or frightened."
   },
   {
    "name": "Frostfire Aura",
    "isReaction": false,
    "text": "Creatures that start their turn within 3 meters take 3d6 cold and 3d6 fire damage."
   },
   {
    "name": "Second Phase",
    "isReaction": false,
    "text": "At half Health the Sovereign raises every creature that died this combat as an undead minion loyal to it."
   },
   {
    "name": "Parry and Riposte",
    "isReaction": true,
    "text": "When a melee attack misses it, the Sovereign makes one Claymore attack against the attacker."
   }
  ],
  "spells": {
   "mana": 87,
   "atk": 39,
   "dc": 40,
   "list": [
    "Minor: Necrotic Ray",
    "Chilling Touch",
    "Adept: Grave Chill",
    "Ice Spikes",
    "Major: Soul Harvest",
    "Glacial Tomb",
    "Grand: Narolith's Touch"
   ]
  },
  "maneuvers": {
   "stamina": 95,
   "atk": 43,
   "dc": 44,
   "list": [
    "Overhead Cleave",
    "Fatal Strike",
    "Mark of Retribution"
   ]
  },
  "lore": "A king who refused to stop ruling after he died. The Sovereign still sits on a frozen throne and sends his knights to collect taxes from villages that no longer exist.",
  "sprite": "assets/tokens/Pale Death-Knight Sovereign 8x.png"
 },
 {
  "id": "pebble-earth-mote",
  "name": "Pebble Earth-Mote",
  "tier": "minion",
  "tr": 2,
  "budget": 1,
  "size": "Medium",
  "type": "Elemental",
  "alignment": "Neutral",
  "av": 20,
  "ac": 13,
  "hp": 9,
  "hpDice": null,
  "speeds": {
   "walk": 4,
   "burrow": 4
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 11,
   "fin": 9,
   "fort": 13,
   "int": 9,
   "wits": 9,
   "cha": 9
  },
  "saves": {
   "mind": 1,
   "body": 3,
   "evasion": 1
  },
  "skills": {
   "Endurance": 3,
   "Overpower": 2
  },
  "maxTurns": 1,
  "resistances": {
   "Earth": 15,
   "Piercing": 5
  },
  "vulnerabilities": [
   "Air"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Stone Fist",
    "ap": 3,
    "isSpell": false,
    "atkMod": 3,
    "dice": "1d6",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Brittle"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Brace Stone",
    "ap": 2,
    "oncePerRound": false,
    "dc": null,
    "save": null,
    "text": "Gains +2 to Resistance (Body) checks until the start of its next turn."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Pebble Earth-Mote 8x.png"
 },
 {
  "id": "penitent-ash-angel",
  "name": "Penitent Ash-Angel",
  "tier": "minion",
  "tr": 5,
  "budget": 2.5,
  "size": "Medium",
  "type": "Angel",
  "alignment": "Lawful Evil",
  "av": 10,
  "ac": 18,
  "hp": 25,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 7
  },
  "senses": "Normal Vision",
  "languages": "Celestial, Universal",
  "stats": {
   "str": 10,
   "fin": 19,
   "fort": 10,
   "int": 10,
   "wits": 16,
   "cha": 10
  },
  "saves": {
   "mind": 6,
   "body": 3,
   "evasion": 7
  },
  "skills": {
   "Knowledge (Divine)": 2,
   "Sneak": 6,
   "Sense Environment": 5,
   "Intuition": 5,
   "Traverse (Fin)": 6
  },
  "maxTurns": 1,
  "resistances": {
   "Unholy": 10,
   "Fire": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Arming Sword",
    "ap": 3,
    "isSpell": false,
    "atkMod": 10,
    "dice": "1d8+2",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly I"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Broken Grace",
    "isReaction": false,
    "text": "Deals +2 Unholy damage to creatures that are Cursed or Fearful."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Penitent Ash-Angel 8x.png"
 },
 {
  "id": "plague-bloat-zombie",
  "name": "Plague-Bloat Zombie",
  "tier": "minion",
  "tr": 2,
  "budget": 1,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 20,
  "ac": 13,
  "hp": 9,
  "hpDice": null,
  "speeds": {
   "walk": 4
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 11,
   "fin": 9,
   "fort": 13,
   "int": 9,
   "wits": 9,
   "cha": 9
  },
  "saves": {
   "mind": 1,
   "body": 3,
   "evasion": 1
  },
  "skills": {
   "Endurance": 3,
   "Overpower": 2
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [
   "Fire"
  ],
  "immunities": [],
  "condImmunities": [
   "Poison",
   "Diseased"
  ],
  "attacks": [
   {
    "name": "Rotting Slam",
    "ap": 3,
    "isSpell": false,
    "atkMod": 3,
    "dice": "1d6",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Brittle"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Bile Burst",
    "isReaction": false,
    "text": "When reduced to 0 HP, splashes adjacent creatures for 1d6 Poison damage."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Plague-Bloat Zombie 8x.png"
 },
 {
  "id": "plague-vats-carrion-slime",
  "name": "Plague-Vats Carrion Slime",
  "tier": "minion",
  "tr": 5,
  "budget": 2.5,
  "size": "Medium",
  "type": "Slime",
  "alignment": "Neutral",
  "av": 50,
  "ac": 18,
  "hp": 30,
  "hpDice": null,
  "speeds": {
   "walk": 4
  },
  "senses": "Blindsight 10 m",
  "languages": "None",
  "stats": {
   "str": 10,
   "fin": 10,
   "fort": 19,
   "int": 10,
   "wits": 16,
   "cha": 10
  },
  "saves": {
   "mind": 6,
   "body": 7,
   "evasion": 3
  },
  "skills": {
   "Endurance": 6,
   "Sense Environment": 5,
   "Survival": 5,
   "Sneak": 2,
   "Overpower": 2
  },
  "maxTurns": 1,
  "resistances": {
   "Poison": 15,
   "Necrotic": 10
  },
  "vulnerabilities": [
   "Water"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Rotting Blob",
    "ap": 3,
    "isSpell": false,
    "atkMod": 6,
    "dice": "1d6",
    "dmgType": "Poison",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Cleave"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Foul Fumes",
    "isReaction": false,
    "text": "Enemies starting their turn adjacent take 2 Poison damage."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Plague-Vats Carrion Slime 8x.png"
 },
 {
  "id": "porcelain-mask-marionette",
  "name": "Porcelain Mask-Marionette",
  "tier": "minion",
  "tr": 4,
  "budget": 2,
  "size": "Small",
  "type": "Golem",
  "alignment": "Neutral",
  "av": 10,
  "ac": 17,
  "hp": 16,
  "hpDice": null,
  "speeds": {
   "walk": 7
  },
  "senses": "Normal Vision",
  "languages": "Understands creator's language",
  "stats": {
   "str": 10,
   "fin": 17,
   "fort": 10,
   "int": 9,
   "wits": 10,
   "cha": 14
  },
  "saves": {
   "mind": 3,
   "body": 3,
   "evasion": 6
  },
  "skills": {
   "Sneak": 5,
   "Deception": 4,
   "Balance": 5,
   "Sleight of Hand": 5
  },
  "maxTurns": 1,
  "resistances": {
   "Psychic": 15
  },
  "vulnerabilities": [
   "Bludgeoning"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Wrist Blade",
    "ap": 3,
    "isSpell": false,
    "atkMod": 8,
    "dice": "1d4+2",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Hidden",
     "Deadly II",
     "Skilled"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Uncanny Twitch",
    "isReaction": false,
    "text": "Gains +2 AC against ranged attacks."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Porcelain Mask-Marionette 8x.png"
 },
 {
  "id": "primordial-world-soul",
  "name": "Primordial World-Soul",
  "tier": "solo",
  "tr": 18,
  "budget": 36,
  "size": "Giant",
  "type": "Elemental",
  "alignment": "Neutral",
  "av": 220,
  "ac": 49,
  "hp": 472,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 10
  },
  "senses": "True Sight 50 m",
  "languages": "Universal",
  "stats": {
   "str": 33,
   "fin": 25,
   "fort": 53,
   "int": 24,
   "wits": 61,
   "cha": 24
  },
  "saves": {
   "mind": 35,
   "body": 31,
   "evasion": 17
  },
  "skills": {
   "Knowledge (Nature)": 9,
   "Knowledge (Arcane)": 9,
   "Knowledge (Spiritual)": 9,
   "Sense Environment": 27,
   "Intuition": 27,
   "Endurance": 23,
   "Overpower": 13,
   "Persuasion": 9,
   "Survival": 27,
   "Balance": 9,
   "Heavy Object Interaction": 13,
   "Traverse (Str)": 13,
   "Teamwork": 9,
   "Inspect Object": 27,
   "Knowledge (History)": 9,
   "Knowledge (Divine)": 9,
   "Intimidate (Str)": 13,
   "Allure": 9
  },
  "maxTurns": 2,
  "resistances": {
   "Fire": 20,
   "Cold": 20,
   "Air": 20,
   "Earth": 20
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Planar Collision",
    "ap": 3,
    "isSpell": false,
    "atkMod": 40,
    "dice": "2d12+22",
    "dmgType": "Earth",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 3,
    "traits": [
     "Reach III",
     "Cleave",
     "Heavy"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Elemental",
     "Forceful",
     "Vorpal"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Elemental Convergence",
    "ap": 4,
    "oncePerRound": true,
    "dc": 45,
    "save": "Evasion",
    "text": "Unleashes Fire, Cold, Air, and Earth in a 7 m radius; creatures take 7d8 elemental damage and are Knocked Down (save (DC 45 Evasion) for half)."
   },
   {
    "name": "Leyline Mend",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Restores 25 Health and 20 Magical Armor."
   }
  ],
  "abilities": [
   {
    "name": "All Elements",
    "isReaction": false,
    "text": "At the start of each of its turns the World-Soul chooses fire, cold, air or earth. Its attacks deal that damage type and it becomes immune to it until its next turn."
   },
   {
    "name": "Leyline Anchor",
    "isReaction": false,
    "text": "The World-Soul cannot be teleported, banished or moved to another plane."
   },
   {
    "name": "Second Phase",
    "isReaction": false,
    "text": "At half Health the land itself rises. Every creature within 20 meters makes a DC 45 Evasion save each turn or takes 4d8 damage of the World-Soul's chosen element."
   },
   {
    "name": "Nature Answers",
    "isReaction": true,
    "text": "When a creature casts a spell within 30 meters, the World-Soul regains 10 Health."
   }
  ],
  "spells": {
   "mana": 97,
   "atk": 44,
   "dc": 45,
   "list": [
    "Minor: Verdant Pulse",
    "Hurl Earth",
    "Gust",
    "Adept: Bark of the Ancient",
    "Binding Vines",
    "Crystal Spikes",
    "Major: Rebirth",
    "Heartwood Sanctum",
    "Fault Line",
    "Grand: World Tree",
    "Season's Turning"
   ]
  },
  "maneuvers": null,
  "lore": "The World-Soul is the oldest thing in Sol Inos, the spirit of the land itself. It wakes only when the world is wounded, and it does not forgive easily.",
  "sprite": "assets/tokens/Primordial World-Soul 8x.png"
 },
 {
  "id": "prism-backed-chimaera",
  "name": "Prism-Backed Chimaera",
  "tier": "solo",
  "tr": 11,
  "budget": 22,
  "size": "Large",
  "type": "Magical Beast",
  "alignment": "Neutral",
  "av": 130,
  "ac": 25,
  "hp": 204,
  "hpDice": null,
  "speeds": {
   "walk": 7,
   "fly": 8
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 44,
   "fin": 17,
   "fort": 20,
   "int": 35,
   "wits": 20,
   "cha": 17
  },
  "saves": {
   "mind": 11,
   "body": 11,
   "evasion": 9
  },
  "skills": {
   "Sense Environment": 7,
   "Overpower": 19,
   "Knowledge (Arcane)": 14,
   "Intimidate (Str)": 19,
   "Endurance": 7,
   "Traverse (Fin)": 5,
   "Balance": 5,
   "Survival": 7,
   "Intuition": 7,
   "Sneak": 5,
   "Teamwork": 5
  },
  "maxTurns": 2,
  "resistances": {
   "Fire": 10,
   "Cold": 10,
   "Air": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Tri-Beast Rend",
    "ap": 3,
    "isSpell": false,
    "atkMod": 40,
    "dice": "2d8+28",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 1,
    "traits": [
     "Cleave",
     "Deadly I",
     "Reach I"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Elemental",
     "Arcane",
     "Shattering",
     "Forceful",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Prismatic Breath",
    "ap": 4,
    "oncePerRound": true,
    "dc": 28,
    "save": "Evasion",
    "text": "Exhales a 7 m cone of Fire, Cold, and Air; creatures take 5d8 elemental damage (save (DC 28 Evasion) for half)."
   },
   {
    "name": "Split Focus",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Grants itself Advantage on Sense Environment and Resistance (Mind) checks until its next turn."
   }
  ],
  "abilities": [
   {
    "name": "Three Minds",
    "isReaction": false,
    "text": "The chimaera has advantage on saves against being Charmed, Stunned or Unconscious. Each head acts on its own initiative count once per round for a 2 AP action."
   },
   {
    "name": "Prism Spines",
    "isReaction": false,
    "text": "The first spell that targets the chimaera each round refracts. The caster rolls the spell attack with disadvantage, or the chimaera rolls its save with advantage."
   },
   {
    "name": "Second Phase",
    "isReaction": false,
    "text": "At half Health its spines flare white. Prismatic Breath recharges at the start of each of its turns."
   },
   {
    "name": "Goat Butt",
    "isReaction": true,
    "text": "When a creature flanks it, the goat head butts that creature. The creature makes a DC 33 Evasion save or is [[Knocked Down]]."
   }
  ],
  "spells": {
   "mana": 57,
   "atk": 24,
   "dc": 28,
   "list": [
    "Minor: Prismatic Ray",
    "Arcane Bolts",
    "Adept: Black Lance",
    "Arcane Lattice",
    "Major: Mirror Cage"
   ]
  },
  "maneuvers": null,
  "lore": "An arcane experiment that escaped its makers. The lion hunts, the goat guards and the serpent schemes, and the crystal spines along its back drink in magic and spit it back as light.",
  "sprite": "assets/tokens/Prism-Backed Chimaera 8x.png"
 },
 {
  "id": "prismatic-royal-ooze",
  "name": "Prismatic Royal Ooze",
  "tier": "solo",
  "tr": 12,
  "budget": 24,
  "size": "Giant",
  "type": "Slime",
  "alignment": "Neutral",
  "av": 170,
  "ac": 38,
  "hp": 245,
  "hpDice": null,
  "speeds": {
   "walk": 5,
   "climb": 5
  },
  "senses": "Blindsight 25 m",
  "languages": "None",
  "stats": {
   "str": 27,
   "fin": 18,
   "fort": 43,
   "int": 38,
   "wits": 22,
   "cha": 18
  },
  "saves": {
   "mind": 13,
   "body": 23,
   "evasion": 11
  },
  "skills": {
   "Overpower": 10,
   "Endurance": 18,
   "Knowledge (Arcane)": 16,
   "Heavy Object Interaction": 10,
   "Sneak": 6,
   "Sense Environment": 8,
   "Traverse (Str)": 10,
   "Intimidate (Str)": 10,
   "Balance": 6,
   "Inspect Object": 8,
   "Teamwork": 6,
   "Survival": 8
  },
  "maxTurns": 2,
  "resistances": {
   "Fire": 15,
   "Cold": 15,
   "Air": 15,
   "Poison": 20
  },
  "vulnerabilities": [
   "Water"
  ],
  "immunities": [],
  "condImmunities": [
   "Blind",
   "Deaf",
   "Knocked Down"
  ],
  "attacks": [
   {
    "name": "Prismatic Pseudopod",
    "ap": 3,
    "isSpell": false,
    "atkMod": 32,
    "dice": "2d10+19",
    "dmgType": "Poison",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 3,
    "traits": [
     "Reach III",
     "Cleave",
     "Hooked"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Elemental",
     "Corrosive",
     "Vorpal",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Chromatic Wave",
    "ap": 4,
    "oncePerRound": true,
    "dc": 33,
    "save": "Evasion",
    "text": "Surges outward in a 6 m radius; creatures take 5d8 elemental damage and become Corroding (save (DC 33 Evasion) for half and no Corroding)."
   },
   {
    "name": "Absorb Magic",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Dispels one active spell within 5 m and regains 15 Health."
   }
  ],
  "abilities": [
   {
    "name": "Royal Body",
    "isReaction": false,
    "text": "The ooze can fill any space and squeeze through gaps 3 centimeters wide. Weapons that hit it take 1d6 damage unless magical."
   },
   {
    "name": "Split",
    "isReaction": false,
    "text": "When it takes slashing or air damage, it splits off a slime minion (TR 4) that acts on its turn."
   },
   {
    "name": "Shake It Off",
    "isReaction": false,
    "text": "At the start of each of its turns, the ooze ends one condition on itself."
   },
   {
    "name": "Engulf",
    "isReaction": true,
    "text": "When a creature ends its turn within 3 meters, the ooze makes a DC 33 Evasion save. Failure: the creature is engulfed, [[Pinned]], and takes 3d8 damage of a random element each turn."
   }
  ],
  "spells": {
   "mana": 62,
   "atk": 27,
   "dc": 31,
   "list": [
    "Minor: Prismatic Ray",
    "Arcane Bolts",
    "Adept: Black Lance",
    "Major: Devour Magic"
   ]
  },
  "maneuvers": null,
  "lore": "The Royal Ooze rules the slimes of the deep sewers, and every color of slime answers to it. It wears a crown of melted gold taken from a king who wandered too far down.",
  "sprite": "assets/tokens/Prismatic Royal Ooze 8x.png"
 },
 {
  "id": "puffball-spore-creeper",
  "name": "Puffball Spore-Creeper",
  "tier": "minion",
  "tr": 2,
  "budget": 1,
  "size": "Small",
  "type": "Plant",
  "alignment": "Neutral",
  "av": 20,
  "ac": 13,
  "hp": 7,
  "hpDice": null,
  "speeds": {
   "walk": 4
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 9,
   "fin": 9,
   "fort": 13,
   "int": 9,
   "wits": 11,
   "cha": 9
  },
  "saves": {
   "mind": 2,
   "body": 3,
   "evasion": 1
  },
  "skills": {
   "Sneak": 1,
   "Knowledge (Nature)": 1
  },
  "maxTurns": 1,
  "resistances": {
   "Poison": 10
  },
  "vulnerabilities": [
   "Fire"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Spore Puff",
    "ap": 3,
    "isSpell": false,
    "atkMod": 3,
    "dice": "1d6",
    "dmgType": "Poison",
    "extra": [],
    "range": 10,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Ranged (10)"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Death Cloud",
    "isReaction": false,
    "text": "When reduced to 0 HP, adjacent creatures take 1d4 Poison damage."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Puffball Spore-Creeper 8x.png"
 },
 {
  "id": "pureblood-scion",
  "name": "Pureblood Scion",
  "tier": "elite",
  "tr": 16,
  "budget": 16,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Lawful Evil",
  "av": 70,
  "ac": 46,
  "hp": 359,
  "hpDice": "16d10+271",
  "speeds": {
   "walk": 10
  },
  "senses": "Dark Sight",
  "languages": "Universal, Elven, Goblin",
  "stats": {
   "str": 16,
   "fin": 50,
   "fort": 22,
   "int": 8,
   "wits": 16,
   "cha": 50
  },
  "saves": {
   "mind": 12,
   "body": 15,
   "evasion": 29
  },
  "skills": {
   "Persuasion": 27,
   "Intimidate (Cha)": 26,
   "Balance": 26
  },
  "maxTurns": 1,
  "resistances": {
   "Necrotic": 15,
   "Cold": 10
  },
  "vulnerabilities": [],
  "immunities": [
   "Poison"
  ],
  "condImmunities": [
   "Bleeding",
   "Charmed",
   "Fearful",
   "Hopeless",
   "Poisoned"
  ],
  "attacks": [
   {
    "name": "Pureblood Blade",
    "ap": 3,
    "isSpell": false,
    "atkMod": 46,
    "dice": "2d8+29",
    "dmgType": "slashing",
    "extra": [
     {
      "dice": "2d6",
      "type": "necrotic"
     }
    ],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly I",
     "Secured. . The attack and damage below include it",
     "plus +1 attack from Accuracy"
    ],
    "magicBonus": 8,
    "magicTraits": [
     "Vorpal (ignores resistance and immunity to physical damage)",
     "Unholy (ignores 5 resistance",
     "+4d4 vs good-aligned creatures)",
     "Accuracy I (+1 attack)"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Sovereign Gaze",
    "ap": 3,
    "oncePerRound": false,
    "dc": 39,
    "save": "Resistance (Mind)",
    "text": ", 15 meters Save: one creature makes a DC 39 Resistance (Mind) save. Failure: Fearful for 1 minute. A creature already Fearful becomes Hopeless instead. Success: no effect."
   },
   {
    "name": "Blood Storm",
    "ap": 5,
    "oncePerRound": true,
    "dc": 39,
    "save": "Evasion",
    "text": ", once per round Save: each creature within 10 meters makes a DC 39 Evasion save. Failure: 8d10 necrotic damage and Bleeding. Success: half damage, no bleeding."
   },
   {
    "name": "Mist Step",
    "ap": 2,
    "oncePerRound": false,
    "dc": null,
    "save": null,
    "text": "The Scion turns to mist and reappears within 10 meters. It does not provoke opportunity attacks."
   }
  ],
  "abilities": [
   {
    "name": "Pureblood",
    "isReaction": false,
    "text": "At the start of its turn it regains 15 Health, unless it took holy damage since its last turn."
   },
   {
    "name": "Sanguine Aegis",
    "isReaction": false,
    "text": "Once per round, the Scion spends 20 Health to gain 40 Physical Armor until the start of its next turn."
   },
   {
    "name": "Lord of the Blood",
    "isReaction": false,
    "text": "Dracul allies within 30 meters deal an extra 1d6 necrotic damage on their hits."
   },
   {
    "name": "Holy Weakness",
    "isReaction": false,
    "text": "Holy damage hits its Health directly. In direct sunlight it can't regain Health or use Sanguine Aegis."
   }
  ],
  "spells": {
   "mana": 82,
   "atk": 37,
   "dc": 39,
   "list": [
    "Adept (10 Mana): Night's Mantle",
    "Shadow Leap",
    "Major (20 Mana): Eclipse"
   ]
  },
  "maneuvers": {
   "stamina": 82,
   "atk": 37,
   "dc": 39,
   "list": [
    "Feint",
    "Vital Strike"
   ]
  },
  "lore": "Purebloods were born vampires, not made, and every one of them is kin to Morgana Dracul. A Scion is a young Pureblood sent out to earn a title. They treat Elders as servants and humans as livestock, and they are almost always the most dangerous thing in the room.",
  "sprite": "assets/tokens/Pureblood Scion 8x.png"
 },
 {
  "id": "quicksilver-mirror-slime",
  "name": "Quicksilver Mirror-Slime",
  "tier": "elite",
  "tr": 6,
  "budget": 6,
  "size": "Medium",
  "type": "Slime",
  "alignment": "Neutral",
  "av": 60,
  "ac": 26,
  "hp": 78,
  "hpDice": null,
  "speeds": {
   "walk": 5,
   "climb": 5
  },
  "senses": "Blindsight 15 m",
  "languages": "None",
  "stats": {
   "str": 12,
   "fin": 23,
   "fort": 20,
   "int": 12,
   "wits": 13,
   "cha": 12
  },
  "saves": {
   "mind": 5,
   "body": 9,
   "evasion": 10
  },
  "skills": {
   "Deception": 3,
   "Sneak": 8,
   "Traverse (Fin)": 8,
   "Balance": 8,
   "Endurance": 7,
   "Sense Environment": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Magic": 15,
   "Piercing": 15
  },
  "vulnerabilities": [
   "Water"
  ],
  "immunities": [],
  "condImmunities": [
   "Blind"
  ],
  "attacks": [
   {
    "name": "Silver Lash",
    "ap": 3,
    "isSpell": false,
    "atkMod": 16,
    "dice": "1d8+10",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Light"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Phasing"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Reflective Surface",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "As a reaction when hit by a ranged spell attack, reflects half the damage back at the caster."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Quicksilver Mirror-Slime 8x.png"
 },
 {
  "id": "razor-leaf-dryad",
  "name": "Razor-Leaf Dryad",
  "tier": "elite",
  "tr": 5,
  "budget": 5,
  "size": "Medium",
  "type": "Plant",
  "alignment": "Neutral",
  "av": 20,
  "ac": 19,
  "hp": 52,
  "hpDice": null,
  "speeds": {
   "walk": 7
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 11,
   "fin": 18,
   "fort": 12,
   "int": 11,
   "wits": 12,
   "cha": 21
  },
  "saves": {
   "mind": 4,
   "body": 4,
   "evasion": 7
  },
  "skills": {
   "Allure": 7,
   "Persuasion": 7,
   "Knowledge (Nature)": 2,
   "Sneak": 6,
   "Traverse (Fin)": 6
  },
  "maxTurns": 1,
  "resistances": {
   "Earth": 10
  },
  "vulnerabilities": [
   "Fire"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Whip",
    "ap": 3,
    "isSpell": false,
    "atkMod": 12,
    "dice": "1d4+7",
    "dmgType": "Slashing",
    "extra": [],
    "range": 4,
    "ranged": false,
    "reach": 3,
    "traits": [
     "Reach III",
     "Light",
     "Cleave",
     "Skilled"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Venomous",
     "Guiding"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Tree Stride",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Steps into a tree and emerges from another tree within 15 m."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 31,
   "atk": 11,
   "dc": 18,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Razor-Leaf Dryad 8x.png"
 },
 {
  "id": "rift-born-shadow-demon",
  "name": "Rift-Born Shadow Demon",
  "tier": "elite",
  "tr": 8,
  "budget": 8,
  "size": "Medium",
  "type": "Fiend",
  "alignment": "Chaotic Evil",
  "av": 80,
  "ac": 27,
  "hp": 107,
  "hpDice": null,
  "speeds": {
   "walk": 7,
   "fly": 8
  },
  "senses": "Dark Sight 30 m",
  "languages": "Infernal, Universal",
  "stats": {
   "str": 13,
   "fin": 28,
   "fort": 14,
   "int": 24,
   "wits": 14,
   "cha": 13
  },
  "saves": {
   "mind": 7,
   "body": 7,
   "evasion": 14
  },
  "skills": {
   "Sneak": 11,
   "Traverse (Fin)": 11,
   "Knowledge (Demonic)": 9,
   "Deception": 3,
   "Intuition": 4,
   "Sense Environment": 4,
   "Balance": 11,
   "Sleight of Hand": 11
  },
  "maxTurns": 1,
  "resistances": {
   "Piercing": 15,
   "Cold": 15
  },
  "vulnerabilities": [
   "Holy"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Umbral Claws",
    "ap": 3,
    "isSpell": false,
    "atkMod": 22,
    "dice": "1d8+14",
    "dmgType": "Psychic",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Deadly II"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Shadow",
     "Phantom"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Shadow Pounce",
    "ap": 4,
    "oncePerRound": true,
    "dc": 22,
    "save": "Resistance (Mind)",
    "text": "Emerges from a creature's shadow within 15 m, dealing 3d10 Psychic damage and Fearful (save (DC 22 Resistance (Mind)) for half)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 40,
   "atk": 16,
   "dc": 22,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Rift-Born Shadow Demon 8x.png"
 },
 {
  "id": "rift-stalker-hound",
  "name": "Rift-Stalker Hound",
  "tier": "minion",
  "tr": 6,
  "budget": 3,
  "size": "Medium",
  "type": "Outsider",
  "alignment": "Chaotic Evil",
  "av": 10,
  "ac": 20,
  "hp": 33,
  "hpDice": null,
  "speeds": {
   "walk": 8
  },
  "senses": "Normal Vision",
  "languages": "Void-Speech, Telepathy",
  "stats": {
   "str": 18,
   "fin": 20,
   "fort": 11,
   "int": 10,
   "wits": 11,
   "cha": 10
  },
  "saves": {
   "mind": 4,
   "body": 4,
   "evasion": 9
  },
  "skills": {
   "Sneak": 7,
   "Sense Environment": 2,
   "Traverse (Fin)": 7,
   "Survival": 2,
   "Balance": 7,
   "Intuition": 2
  },
  "maxTurns": 1,
  "resistances": {
   "Magic": 10,
   "Cold": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Phase Fang",
    "ap": 3,
    "isSpell": false,
    "atkMod": 12,
    "dice": "1d8+3",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly I"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Rift Step",
    "isReaction": false,
    "text": "Moves 2 m through empty space whenever an ally drops."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Rift-Stalker Hound 8x.png"
 },
 {
  "id": "risen-bone-scrapper",
  "name": "Risen Bone-Scrapper",
  "tier": "minion",
  "tr": 1,
  "budget": 0.5,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 0,
  "ac": 11,
  "hp": 3,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 12,
   "fin": 10,
   "fort": 9,
   "int": 8,
   "wits": 8,
   "cha": 8
  },
  "saves": {
   "mind": 0,
   "body": 0,
   "evasion": 1
  },
  "skills": {
   "Overpower": 3
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [
   "Bludgeoning"
  ],
  "immunities": [],
  "condImmunities": [
   "Poison",
   "Exhausted"
  ],
  "attacks": [
   {
    "name": "Club",
    "ap": 3,
    "isSpell": false,
    "atkMod": 3,
    "dice": "1d6+1",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Simple"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Rattling Swarm",
    "isReaction": false,
    "text": "Gains +1 to hit for each other Undead adjacent to the target (max +3)."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Risen Bone-Scrapper 8x.png"
 },
 {
  "id": "river-reed-kappa",
  "name": "River-Reed Kappa",
  "tier": "elite",
  "tr": 4,
  "budget": 4,
  "size": "Small",
  "type": "Spirit",
  "alignment": "Chaotic Neutral",
  "av": 10,
  "ac": 17,
  "hp": 33,
  "hpDice": null,
  "speeds": {
   "walk": 5,
   "swim": 7
  },
  "senses": "Normal Vision",
  "languages": "Sylvan, Universal",
  "stats": {
   "str": 19,
   "fin": 16,
   "fort": 11,
   "int": 11,
   "wits": 11,
   "cha": 10
  },
  "saves": {
   "mind": 3,
   "body": 3,
   "evasion": 6
  },
  "skills": {
   "Overpower": 6,
   "Traverse (Str)": 6,
   "Sneak": 5,
   "Deception": 2
  },
  "maxTurns": 1,
  "resistances": {
   "Cold": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Webbed Claw",
    "ap": 3,
    "isSpell": false,
    "atkMod": 11,
    "dice": "1d6+7",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked",
     "Light"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Repelling",
     "Guiding"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Bowl Spill",
    "ap": 2,
    "oncePerRound": true,
    "dc": 16,
    "save": "Evasion",
    "text": "If a creature within 2 m bows or gets Knocked Down, the Kappa drags it 3 m toward water (save (DC 16 Evasion) resists)."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/River-Reed Kappa 8x.png"
 },
 {
  "id": "roadside-arbalest",
  "name": "Roadside Arbalest",
  "tier": "minion",
  "tr": 2,
  "budget": 1,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Neutral",
  "av": 0,
  "ac": 13,
  "hp": 7,
  "hpDice": null,
  "speeds": {
   "walk": 6
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 9,
   "fin": 13,
   "fort": 9,
   "int": 9,
   "wits": 11,
   "cha": 9
  },
  "saves": {
   "mind": 2,
   "body": 1,
   "evasion": 3
  },
  "skills": {
   "Sense Environment": 2,
   "Sneak": 3
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Light Crossbow",
    "ap": 3,
    "isSpell": false,
    "atkMod": 4,
    "dice": "1d6+1",
    "dmgType": "Piercing",
    "extra": [],
    "range": 20,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Two Handed",
     "Reload",
     "Ranged (Finesse) (20)",
     "Piercing"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Volley Discipline",
    "isReaction": false,
    "text": "Gains +1 to hit if it did not move this turn."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Roadside Arbalest 8x.png"
 },
 {
  "id": "runed-ironclad-automaton",
  "name": "Runed Ironclad Automaton",
  "tier": "elite",
  "tr": 7,
  "budget": 7,
  "size": "Large",
  "type": "Golem",
  "alignment": "Neutral",
  "av": 90,
  "ac": 24,
  "hp": 107,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "Understands creator's language",
  "stats": {
   "str": 26,
   "fin": 13,
   "fort": 26,
   "int": 12,
   "wits": 14,
   "cha": 12
  },
  "saves": {
   "mind": 6,
   "body": 12,
   "evasion": 5
  },
  "skills": {
   "Endurance": 10,
   "Overpower": 10,
   "Heavy Object Interaction": 10,
   "Intimidate (Str)": 10,
   "Knowledge (Arcane)": 3,
   "Inspect Object": 4,
   "Balance": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Slashing": 15,
   "Fire": 15
  },
  "vulnerabilities": [
   "Air"
  ],
  "immunities": [],
  "condImmunities": [
   "Poison",
   "Charmed"
  ],
  "attacks": [
   {
    "name": "Halberd",
    "ap": 3,
    "isSpell": false,
    "atkMod": 19,
    "dice": "1d10+12",
    "dmgType": "Slashing",
    "extra": [],
    "range": 2,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Heavy",
     "Deadly I",
     "Reach II",
     "Skilled"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Forceful"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Steam Vent",
    "ap": 4,
    "oncePerRound": true,
    "dc": 22,
    "save": "Evasion",
    "text": "Releases scalding steam in a 3 m radius; creatures take 3d8 Fire damage and are Blind until the end of their next turn (save (DC 22 Evasion) for half)."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": {
   "stamina": 40,
   "atk": 16,
   "dc": 22,
   "list": []
  },
  "lore": "",
  "sprite": "assets/tokens/Runed Ironclad Automaton 8x.png"
 },
 {
  "id": "salt-marsh-skunk-ape",
  "name": "Salt-Marsh Skunk-Ape",
  "tier": "minion",
  "tr": 4,
  "budget": 2,
  "size": "Large",
  "type": "Cryptid",
  "alignment": "Neutral Evil",
  "av": 30,
  "ac": 16,
  "hp": 21,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "climb": 5
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 21,
   "fin": 10,
   "fort": 15,
   "int": 9,
   "wits": 10,
   "cha": 9
  },
  "saves": {
   "mind": 3,
   "body": 5,
   "evasion": 3
  },
  "skills": {
   "Sneak": 2,
   "Overpower": 7,
   "Survival": 2,
   "Traverse (Str)": 7
  },
  "maxTurns": 1,
  "resistances": {
   "Poison": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Mossy Fist",
    "ap": 3,
    "isSpell": false,
    "atkMod": 10,
    "dice": "1d8+3",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Cleave"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Noxious Musk",
    "isReaction": false,
    "text": "Adjacent enemies take -1 to attack rolls."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Salt-Marsh Skunk-Ape 8x.png"
 },
 {
  "id": "sandstone-guardian-sphinx",
  "name": "Sandstone Guardian Sphinx",
  "tier": "solo",
  "tr": 10,
  "budget": 20,
  "size": "Large",
  "type": "Golem",
  "alignment": "Neutral",
  "av": 140,
  "ac": 24,
  "hp": 175,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 7
  },
  "senses": "Normal Vision",
  "languages": "Understands creator's language",
  "stats": {
   "str": 36,
   "fin": 17,
   "fort": 19,
   "int": 37,
   "wits": 19,
   "cha": 16
  },
  "saves": {
   "mind": 10,
   "body": 10,
   "evasion": 9
  },
  "skills": {
   "Knowledge (History)": 15,
   "Knowledge (Arcane)": 15,
   "Intuition": 6,
   "Sense Environment": 6,
   "Overpower": 15,
   "Endurance": 6,
   "Persuasion": 5,
   "Intimidate (Cha)": 5,
   "Inspect Object": 6,
   "Balance": 5
  },
  "maxTurns": 2,
  "resistances": {
   "Earth": 20,
   "Slashing": 10
  },
  "vulnerabilities": [
   "Water"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Sandstone Paw",
    "ap": 3,
    "isSpell": false,
    "atkMod": 34,
    "dice": "2d8+24",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 1,
    "traits": [
     "Cleave",
     "Reach I",
     "Deadly I"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Gravity",
     "Forceful",
     "Shattering",
     "Phantom"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Riddle of the Vault",
    "ap": 2,
    "oncePerRound": true,
    "dc": 29,
    "save": "Resistance (Mind)",
    "text": "Speaks a mind-bending paradox to a target within 15 m; on failed save (DC 29 Resistance (Mind)), target is Stunned until its next turn."
   },
   {
    "name": "Sandstorm Whirl",
    "ap": 4,
    "oncePerRound": true,
    "dc": 29,
    "save": "Evasion",
    "text": "Whips sand in a 5 m radius; creatures take 4d8 Earth damage and are Blind (save (DC 29 Evasion) for half and no Blind)."
   }
  ],
  "abilities": [
   {
    "name": "Riddle Keeper",
    "isReaction": false,
    "text": "A creature that answers the sphinx's riddle correctly may pass unharmed. A creature that answers wrongly is [[Cursed]] until it leaves the vault."
   },
   {
    "name": "Ageless Stone",
    "isReaction": false,
    "text": "The sphinx does not need food, water or sleep, and it knows everything that has happened within its vault."
   },
   {
    "name": "Unbreakable Will",
    "isReaction": false,
    "text": "Once per round, when it fails a save, it succeeds instead."
   },
   {
    "name": "Pounce",
    "isReaction": true,
    "text": "When a creature tries to move past it, the sphinx makes one Sandstone Paw attack. On a hit the creature is [[Knocked Down]]."
   }
  ],
  "spells": {
   "mana": 57,
   "atk": 24,
   "dc": 29,
   "list": [
    "Minor: Arcane Ward",
    "Ward of Intellect",
    "Sinkhole",
    "Adept: Dimensional Lock",
    "Bind Creature",
    "Watch History",
    "Major: Temporal Lock"
   ]
  },
  "maneuvers": null,
  "lore": "Sphinxes guard the tombs of desert kings. They would rather talk than fight, and they are disappointed by most visitors.",
  "sprite": "assets/tokens/Sandstone Guardian Sphinx 8x.png"
 },
 {
  "id": "sepulcher-bone-titan",
  "name": "Sepulcher Bone-Titan",
  "tier": "solo",
  "tr": 9,
  "budget": 18,
  "size": "Giant",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 110,
  "ac": 29,
  "hp": 155,
  "hpDice": null,
  "speeds": {
   "walk": 6
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 43,
   "fin": 16,
   "fort": 30,
   "int": 16,
   "wits": 18,
   "cha": 16
  },
  "saves": {
   "mind": 9,
   "body": 15,
   "evasion": 8
  },
  "skills": {
   "Overpower": 18,
   "Heavy Object Interaction": 18,
   "Intimidate (Str)": 18,
   "Endurance": 12,
   "Balance": 5,
   "Sense Environment": 6,
   "Traverse (Str)": 18,
   "Teamwork": 5,
   "Knowledge (History)": 5
  },
  "maxTurns": 2,
  "resistances": {
   "Piercing": 15,
   "Slashing": 15,
   "Cold": 15
  },
  "vulnerabilities": [
   "Bludgeoning"
  ],
  "immunities": [],
  "condImmunities": [
   "Poison"
  ],
  "attacks": [
   {
    "name": "Ossuary Greatclub",
    "ap": 3,
    "isSpell": false,
    "atkMod": 35,
    "dice": "2d10+26",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Heavy",
     "Reach II",
     "Cleave"
    ],
    "magicBonus": 9,
    "magicTraits": [
     "Shattering",
     "Forceful",
     "Unholy",
     "Enchanted II"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Ribcage Prison",
    "ap": 2,
    "oncePerRound": true,
    "dc": 31,
    "save": "Evasion",
    "text": "Traps an adjacent Medium or smaller creature inside its chest; target saves (DC 31 Evasion) or is Pinned and takes 2d6 Necrotic damage per turn."
   },
   {
    "name": "Graveyard Quake",
    "ap": 4,
    "oncePerRound": true,
    "dc": 31,
    "save": "Evasion",
    "text": "Slams the ground in a 5 m radius for 4d8 Bludgeoning damage and Knocked Down (save (DC 31 Evasion) for half and no Knocked Down)."
   }
  ],
  "abilities": [
   {
    "name": "Ossuary Body",
    "isReaction": false,
    "text": "The titan is made of a thousand skeletons. Piercing and slashing damage cannot reduce it below 1 Health unless the attack is holy or bludgeoning."
   },
   {
    "name": "Shed Bones",
    "isReaction": false,
    "text": "At the start of each of its turns the titan drops two skeleton minions (TR 2) that act on its turn."
   },
   {
    "name": "Shake It Off",
    "isReaction": false,
    "text": "At the start of each of its turns, the titan ends one condition on itself."
   },
   {
    "name": "Grasping Ribs",
    "isReaction": true,
    "text": "When a creature moves within 3 meters, the titan makes a DC 31 Overpower check against it. On a success the creature is pulled into the Ribcage Prison."
   }
  ],
  "spells": null,
  "maneuvers": {
   "stamina": 61,
   "atk": 26,
   "dc": 31,
   "list": [
    "Battle Stomp",
    "Bull Rush",
    "Stunning Blow"
   ]
  },
  "lore": "Raised from an entire graveyard, a Bone-Titan wears the dead of a whole town. Priests can sometimes name the families by the skulls in its shoulders.",
  "sprite": "assets/tokens/Sepulcher Bone-Titan 8x.png"
 },
 {
  "id": "shadow-veil-assassin",
  "name": "Shadow-Veil Assassin",
  "tier": "elite",
  "tr": 8,
  "budget": 8,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Neutral Evil",
  "av": 80,
  "ac": 27,
  "hp": 107,
  "hpDice": null,
  "speeds": {
   "walk": 8
  },
  "senses": "Dark Sight 20 m",
  "languages": "Universal",
  "stats": {
   "str": 13,
   "fin": 28,
   "fort": 14,
   "int": 24,
   "wits": 14,
   "cha": 13
  },
  "saves": {
   "mind": 7,
   "body": 7,
   "evasion": 14
  },
  "skills": {
   "Sneak": 11,
   "Sleight of Hand": 11,
   "Traverse (Fin)": 11,
   "Deception": 3,
   "Sense Environment": 4,
   "Balance": 11,
   "Knowledge (Medical)": 9,
   "Inspect Object": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Poison": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Wrist Blade",
    "ap": 3,
    "isSpell": false,
    "atkMod": 23,
    "dice": "1d4+14",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Hidden",
     "Deadly II",
     "Skilled"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Shadow",
     "Shattering",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Vanishing Strike",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "After landing a hit, teleports 5 m into shadow and rolls Sneak to become Unaware."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": {
   "stamina": 44,
   "atk": 18,
   "dc": 24,
   "list": []
  },
  "lore": "",
  "sprite": "assets/tokens/Shadow-Veil Assassin 8x.png"
 },
 {
  "id": "silt-drain-leach-ooze",
  "name": "Silt-Drain Leach Ooze",
  "tier": "minion",
  "tr": 2,
  "budget": 1,
  "size": "Small",
  "type": "Slime",
  "alignment": "Neutral",
  "av": 20,
  "ac": 14,
  "hp": 7,
  "hpDice": null,
  "speeds": {
   "walk": 3,
   "swim": 5
  },
  "senses": "Blindsight 10 m",
  "languages": "None",
  "stats": {
   "str": 9,
   "fin": 11,
   "fort": 13,
   "int": 9,
   "wits": 9,
   "cha": 9
  },
  "saves": {
   "mind": 1,
   "body": 3,
   "evasion": 2
  },
  "skills": {
   "Sneak": 2,
   "Endurance": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Poison": 10
  },
  "vulnerabilities": [
   "Water"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Sucker Maw",
    "ap": 3,
    "isSpell": false,
    "atkMod": 3,
    "dice": "1d4",
    "dmgType": "Poison",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Blood Siphon",
    "isReaction": false,
    "text": "Regains 2 Health whenever it hits a living creature."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Silt-Drain Leach Ooze 8x.png"
 },
 {
  "id": "silt-reef-giant-crab",
  "name": "Silt-Reef Giant Crab",
  "tier": "minion",
  "tr": 4,
  "budget": 2,
  "size": "Large",
  "type": "Beast",
  "alignment": "Neutral",
  "av": 40,
  "ac": 17,
  "hp": 22,
  "hpDice": null,
  "speeds": {
   "walk": 5,
   "swim": 4
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 19,
   "fin": 10,
   "fort": 17,
   "int": 9,
   "wits": 10,
   "cha": 9
  },
  "saves": {
   "mind": 3,
   "body": 6,
   "evasion": 3
  },
  "skills": {
   "Endurance": 5,
   "Overpower": 6,
   "Sense Environment": 2,
   "Balance": 2
  },
  "maxTurns": 1,
  "resistances": {
   "Bludgeoning": 5
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Crushing Pincer",
    "ap": 3,
    "isSpell": false,
    "atkMod": 9,
    "dice": "1d8+2",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Shell Guard",
    "ap": 2,
    "oncePerRound": false,
    "dc": null,
    "save": null,
    "text": "Tucks into its shell, gaining +2 AC until the start of its next turn."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Silt-Reef Giant Crab 8x.png"
 },
 {
  "id": "silt-stone-crag-titan",
  "name": "Silt-Stone Crag Titan",
  "tier": "solo",
  "tr": 11,
  "budget": 22,
  "size": "Giant",
  "type": "Elemental",
  "alignment": "Neutral",
  "av": 160,
  "ac": 36,
  "hp": 214,
  "hpDice": null,
  "speeds": {
   "walk": 5,
   "burrow": 5
  },
  "senses": "Tremorsense 25 m",
  "languages": "Universal",
  "stats": {
   "str": 43,
   "fin": 18,
   "fort": 40,
   "int": 18,
   "wits": 21,
   "cha": 17
  },
  "saves": {
   "mind": 11,
   "body": 21,
   "evasion": 10
  },
  "skills": {
   "Overpower": 18,
   "Endurance": 17,
   "Heavy Object Interaction": 18,
   "Intimidate (Str)": 18,
   "Balance": 6,
   "Traverse (Str)": 18,
   "Sense Environment": 7,
   "Survival": 7,
   "Knowledge (Nature)": 6,
   "Teamwork": 5,
   "Inspect Object": 7
  },
  "maxTurns": 2,
  "resistances": {
   "Earth": 25,
   "Slashing": 15
  },
  "vulnerabilities": [
   "Air"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Tectonic Fist",
    "ap": 3,
    "isSpell": false,
    "atkMod": 38,
    "dice": "2d10+27",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Heavy",
     "Reach II",
     "Cleave"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Vorpal",
     "Forceful",
     "Shattering"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Faultline Rupture",
    "ap": 4,
    "oncePerRound": true,
    "dc": 32,
    "save": "Evasion",
    "text": "Splits the earth in a 10 m line; creatures take 5d8 Earth and Bludgeoning damage and are Knocked Down (save (DC 32 Evasion) for half)."
   },
   {
    "name": "Granite Bulwark",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Hardens its crust, gaining +3 AC and 15 Physical Armor until its next turn."
   }
  ],
  "abilities": [
   {
    "name": "Mountain Body",
    "isReaction": false,
    "text": "The titan has resistance 10 to all damage from non-magical weapons. It counts as terrain and allies may climb it."
   },
   {
    "name": "Earth Glide",
    "isReaction": false,
    "text": "The titan moves through earth and stone at its walking speed without disturbing it."
   },
   {
    "name": "Shake It Off",
    "isReaction": false,
    "text": "At the start of each of its turns, the titan ends one condition on itself."
   },
   {
    "name": "Rockslide",
    "isReaction": true,
    "text": "When a creature climbs it or moves within 3 meters, the titan sheds stone. The creature makes a DC 32 Evasion save or takes 4d6 bludgeoning damage and falls."
   }
  ],
  "spells": null,
  "maneuvers": {
   "stamina": 65,
   "atk": 28,
   "dc": 32,
   "list": [
    "Battle Stomp",
    "Bull Rush",
    "Adamantine Body"
   ]
  },
  "lore": "Crag Titans sleep for centuries as hills. Farmers who plow too deep sometimes find a stone eye looking back.",
  "sprite": "assets/tokens/Silt-Stone Crag Titan 8x.png"
 },
 {
  "id": "silt-walker-axolotl-drake",
  "name": "Silt-Walker Axolotl Drake",
  "tier": "minion",
  "tr": 3,
  "budget": 1.5,
  "size": "Medium",
  "type": "Magical Beast",
  "alignment": "Neutral",
  "av": 30,
  "ac": 16,
  "hp": 15,
  "hpDice": null,
  "speeds": {
   "walk": 4,
   "swim": 6
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 9,
   "fin": 13,
   "fort": 15,
   "int": 9,
   "wits": 10,
   "cha": 9
  },
  "saves": {
   "mind": 2,
   "body": 4,
   "evasion": 3
  },
  "skills": {
   "Endurance": 4,
   "Sneak": 3,
   "Traverse (Fin)": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Poison": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Snap Bite",
    "ap": 3,
    "isSpell": false,
    "atkMod": 5,
    "dice": "1d6+1",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Slime Coat",
    "isReaction": false,
    "text": "Gains +2 to checks to escape a grapple."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Silt-Walker Axolotl Drake 8x.png"
 },
 {
  "id": "silver-scale-wyvern-mount",
  "name": "Silver-Scale Wyvern-Mount",
  "tier": "elite",
  "tr": 6,
  "budget": 6,
  "size": "Large",
  "type": "Magical Beast",
  "alignment": "Neutral",
  "av": 20,
  "ac": 22,
  "hp": 74,
  "hpDice": null,
  "speeds": {
   "walk": 5,
   "fly": 10
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 24,
   "fin": 23,
   "fort": 13,
   "int": 12,
   "wits": 13,
   "cha": 11
  },
  "saves": {
   "mind": 5,
   "body": 5,
   "evasion": 10
  },
  "skills": {
   "Traverse (Fin)": 8,
   "Endurance": 3,
   "Sense Environment": 3,
   "Balance": 8,
   "Overpower": 9,
   "Survival": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Poison": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Whip Tail Sting",
    "ap": 3,
    "isSpell": false,
    "atkMod": 19,
    "dice": "1d8+11",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Deadly I"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Venomous",
     "Accuracy II"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Bonded Evasion",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Grants its rider and itself +2 Evasion until the start of its next turn."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Silver-Scale Wyvern-Mount 8x.png"
 },
 {
  "id": "skeletal-ballista-crew",
  "name": "Skeletal Ballista-Crew",
  "tier": "minion",
  "tr": 3,
  "budget": 1.5,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 20,
  "ac": 15,
  "hp": 12,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 9,
   "fin": 15,
   "fort": 10,
   "int": 13,
   "wits": 9,
   "cha": 9
  },
  "saves": {
   "mind": 1,
   "body": 2,
   "evasion": 4
  },
  "skills": {
   "Inspect Object": 1,
   "Teamwork": 1,
   "Sense Environment": 1
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [
   "Bludgeoning"
  ],
  "immunities": [],
  "condImmunities": [
   "Poison"
  ],
  "attacks": [
   {
    "name": "Heavy Crossbow",
    "ap": 3,
    "isSpell": false,
    "atkMod": 6,
    "dice": "1d10+1",
    "dmgType": "Piercing",
    "extra": [],
    "range": 30,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Reload",
     "Ranged (Finesse) (30)",
     "Heavy",
     "Piercing"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Tireless Loader",
    "isReaction": false,
    "text": "Reloading takes 0 AP while another Undead is adjacent."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Skeletal Ballista-Crew 8x.png"
 },
 {
  "id": "skyship-corsair-captain",
  "name": "Skyship Corsair Captain",
  "tier": "elite",
  "tr": 9,
  "budget": 9,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Neutral",
  "av": 30,
  "ac": 28,
  "hp": 138,
  "hpDice": null,
  "speeds": {
   "walk": 7
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 14,
   "fin": 30,
   "fort": 15,
   "int": 13,
   "wits": 15,
   "cha": 26
  },
  "saves": {
   "mind": 7,
   "body": 7,
   "evasion": 15
  },
  "skills": {
   "Balance": 12,
   "Intimidate (Cha)": 10,
   "Deception": 10,
   "Persuasion": 10,
   "Traverse (Fin)": 12,
   "Teamwork": 10,
   "Sense Environment": 4,
   "Sleight of Hand": 12,
   "Intuition": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Air": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Firelance",
    "ap": 3,
    "isSpell": false,
    "atkMod": 25,
    "dice": "1d6+15",
    "dmgType": "Fire",
    "extra": [],
    "range": 5,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Reload",
     "Ranged (Finesse) (5)",
     "Attachment",
     "Firearm",
     "Skilled"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Stormcaller",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Broadside Order",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "All allies within 10 m gain +2 to ranged attack rolls until the Captain's next turn."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": {
   "stamina": 48,
   "atk": 20,
   "dc": 25,
   "list": []
  },
  "lore": "",
  "sprite": "assets/tokens/Skyship Corsair Captain 8x.png"
 },
 {
  "id": "solar-archon",
  "name": "Solar Archon",
  "tier": "solo",
  "tr": 20,
  "budget": 40,
  "size": "Large",
  "type": "Angel",
  "alignment": "Lawful Good",
  "av": 110,
  "ac": 39,
  "hp": 551,
  "hpDice": null,
  "speeds": {
   "walk": 8,
   "fly": 14
  },
  "senses": "True Sight 60 m",
  "languages": "Celestial, Universal",
  "stats": {
   "str": 60,
   "fin": 25,
   "fort": 30,
   "int": 25,
   "wits": 30,
   "cha": 64
  },
  "saves": {
   "mind": 21,
   "body": 21,
   "evasion": 18
  },
  "skills": {
   "Knowledge (Divine)": 9,
   "Persuasion": 29,
   "Intimidate (Cha)": 29,
   "Overpower": 27,
   "Intuition": 12,
   "Sense Environment": 12,
   "Endurance": 12,
   "Knowledge (History)": 9,
   "Teamwork": 29,
   "Knowledge (Arcane)": 9,
   "Knowledge (Medical)": 9,
   "Balance": 9,
   "Heavy Object Interaction": 27,
   "Traverse (Str)": 27,
   "Survival": 12,
   "Inspect Object": 12,
   "Knowledge (Spiritual)": 9,
   "Allure": 29,
   "Deception": 29,
   "Knowledge (Demonic)": 9
  },
  "maxTurns": 2,
  "resistances": {
   "Holy": 30,
   "Fire": 25,
   "Slashing": 15
  },
  "vulnerabilities": [
   "Unholy"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Longsword",
    "ap": 3,
    "isSpell": false,
    "atkMod": 56,
    "dice": "1d10+36",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Two Handed"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Vorpal",
     "Holy",
     "Harmony"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Supernova Judgment",
    "ap": 4,
    "oncePerRound": true,
    "dc": 48,
    "save": "Evasion",
    "text": "Calls down a pillar of solar fire (7 m radius within 30 m) dealing 8d8 Holy and Fire damage and Blind (save (DC 48 Evasion) for half and no Blind)."
   },
   {
    "name": "Heavenly Decree",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Allies within 15 m become Inspired and regain 20 Health."
   }
  ],
  "abilities": [
   {
    "name": "Radiant Presence",
    "isReaction": false,
    "text": "Evil creatures that start their turn within 10 meters take 4d8 holy damage and cannot turn invisible."
   },
   {
    "name": "Divine Mandate",
    "isReaction": false,
    "text": "The Archon cannot be Charmed, Dominated or Possessed, and it knows if any creature within 30 meters lies."
   },
   {
    "name": "Second Phase",
    "isReaction": false,
    "text": "At half Health the Archon unfurls six wings of light. It gains a third Max Turn and its Longsword deals +4d8 holy damage."
   },
   {
    "name": "Smite the Unworthy",
    "isReaction": true,
    "text": "When an evil creature within 10 meters casts a spell, the Archon makes one Longsword attack against it."
   }
  ],
  "spells": {
   "mana": 104,
   "atk": 48,
   "dc": 48,
   "list": [
    "Minor: Rejuvenating Light",
    "Grace",
    "Adept: Censure",
    "Shield of Light",
    "Beckon Angel",
    "Major: Angel's Grace",
    "Resurrection",
    "Grand: Judgement of the Host",
    "Halo's Eminence"
   ]
  },
  "maneuvers": {
   "stamina": 100,
   "atk": 46,
   "dc": 46,
   "list": [
    "Fatal Strike",
    "Legend Within",
    "Hero's Rally"
   ]
  },
  "lore": "The Solar Archons stand at the right hand of the gods and descend only for the end of an age. Every legend of a sun-winged warrior ending a war began with one.",
  "sprite": "assets/tokens/Solar Archon 8x.png"
 },
 {
  "id": "solaris-phoenix",
  "name": "Solaris Phoenix",
  "tier": "solo",
  "tr": 15,
  "budget": 30,
  "size": "Large",
  "type": "Elemental",
  "alignment": "Neutral",
  "av": 80,
  "ac": 43,
  "hp": 338,
  "hpDice": null,
  "speeds": {
   "walk": 4,
   "fly": 14
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 25,
   "fin": 44,
   "fort": 25,
   "int": 20,
   "wits": 25,
   "cha": 50
  },
  "saves": {
   "mind": 15,
   "body": 15,
   "evasion": 25
  },
  "skills": {
   "Sense Environment": 9,
   "Intuition": 9,
   "Traverse (Fin)": 19,
   "Persuasion": 22,
   "Knowledge (Arcane)": 7,
   "Knowledge (Nature)": 7,
   "Knowledge (Spiritual)": 7,
   "Endurance": 9,
   "Balance": 19,
   "Survival": 9,
   "Intimidate (Cha)": 22,
   "Allure": 22,
   "Teamwork": 22,
   "Knowledge (Divine)": 7,
   "Inspect Object": 9
  },
  "maxTurns": 2,
  "resistances": {
   "Fire": 30,
   "Holy": 15
  },
  "vulnerabilities": [
   "Cold"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Blazing Talons",
    "ap": 3,
    "isSpell": false,
    "atkMod": 43,
    "dice": "2d8+28",
    "dmgType": "Fire",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 1,
    "traits": [
     "Deadly II",
     "Cleave",
     "Reach I"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Flaming",
     "Holy",
     "Harmony",
     "Blinding",
     "Shattering"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Solar Rebirth",
    "ap": 4,
    "oncePerRound": true,
    "dc": 38,
    "save": "Evasion",
    "text": "Explodes in a 6 m radius of rebirth fire for 6d8 Fire damage and Blind (save (DC 38 Evasion) for half); heals itself for 25 Health."
   },
   {
    "name": "Cinder Gale",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Flies 10 m without provoking opportunity attacks; creatures passed over take 2d6 Fire damage."
   }
  ],
  "abilities": [
   {
    "name": "Undying Flame",
    "isReaction": false,
    "text": "Once per day, when the Phoenix drops to 0 Health, it bursts into an egg of fire with 50 Health. If the egg survives until its next turn, the Phoenix is reborn at half Health."
   },
   {
    "name": "Blazing Plumage",
    "isReaction": false,
    "text": "Creatures that hit it with a melee attack take 3d6 fire damage."
   },
   {
    "name": "Unbreakable Will",
    "isReaction": false,
    "text": "Once per round, when it fails a save, it succeeds instead."
   },
   {
    "name": "Flare",
    "isReaction": true,
    "text": "When a creature within 10 meters attacks an ally, the Phoenix flares. The attacker makes a DC 38 Resistance (Body) save or is [[Blind]] until the end of its turn."
   }
  ],
  "spells": {
   "mana": 80,
   "atk": 36,
   "dc": 38,
   "list": [
    "Minor: Hurl Fire",
    "Cinder Snap",
    "Adept: Cauterize Wounds",
    "Flame Wave",
    "Columns of Fire",
    "Major: Blinding Flash",
    "Grand: Flames of the Phoenix",
    "Phoenix Heart"
   ]
  },
  "maneuvers": null,
  "lore": "The Phoenix is the sun's own bird. It dies and is reborn once every hundred years, and the ash it leaves behind is the most sought-after reagent in the world.",
  "sprite": "assets/tokens/Solaris Phoenix 8x.png"
 },
 {
  "id": "solian-sun-cleric",
  "name": "Solian Sun-Cleric",
  "tier": "elite",
  "tr": 6,
  "budget": 6,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Lawful Neutral",
  "av": 20,
  "ac": 17,
  "hp": 68,
  "hpDice": null,
  "speeds": {
   "walk": 6
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 12,
   "fin": 12,
   "fort": 13,
   "int": 12,
   "wits": 23,
   "cha": 20
  },
  "saves": {
   "mind": 10,
   "body": 5,
   "evasion": 5
  },
  "skills": {
   "Knowledge (Divine)": 3,
   "Knowledge (Medical)": 3,
   "Persuasion": 7,
   "Intuition": 8,
   "Sense Environment": 8,
   "Teamwork": 7
  },
  "maxTurns": 1,
  "resistances": {
   "Holy": 10,
   "Fire": 5
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Mace",
    "ap": 3,
    "isSpell": false,
    "atkMod": 11,
    "dice": "1d6+5",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly I"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Holy",
     "Illuminating"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Solar Benediction",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Heals an ally within 10 m for 3d6 Health and removes Fearful or Blind."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 35,
   "atk": 13,
   "dc": 20,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Solian Sun-Cleric 8x.png"
 },
 {
  "id": "soot-winged-bat-fiend",
  "name": "Soot-Winged Bat-Fiend",
  "tier": "minion",
  "tr": 3,
  "budget": 1.5,
  "size": "Small",
  "type": "Fiend",
  "alignment": "Chaotic Evil",
  "av": 10,
  "ac": 15,
  "hp": 11,
  "hpDice": null,
  "speeds": {
   "walk": 3,
   "fly": 8
  },
  "senses": "Normal Vision",
  "languages": "Infernal, Universal",
  "stats": {
   "str": 9,
   "fin": 15,
   "fort": 10,
   "int": 9,
   "wits": 13,
   "cha": 9
  },
  "saves": {
   "mind": 3,
   "body": 2,
   "evasion": 4
  },
  "skills": {
   "Sneak": 4,
   "Sense Environment": 3,
   "Traverse (Fin)": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Razor Wing",
    "ap": 3,
    "isSpell": false,
    "atkMod": 6,
    "dice": "1d4+1",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Echolocation",
    "isReaction": false,
    "text": "Does not suffer penalties from Blind against targets within 10 m."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Soot-Winged Bat-Fiend 8x.png"
 },
 {
  "id": "soul-render-marilith",
  "name": "Soul-Render Marilith",
  "tier": "solo",
  "tr": 13,
  "budget": 26,
  "size": "Large",
  "type": "Fiend",
  "alignment": "Chaotic Evil",
  "av": 70,
  "ac": 41,
  "hp": 254,
  "hpDice": null,
  "speeds": {
   "walk": 8
  },
  "senses": "Dark Sight 30 m",
  "languages": "Infernal, Universal",
  "stats": {
   "str": 43,
   "fin": 45,
   "fort": 23,
   "int": 19,
   "wits": 22,
   "cha": 19
  },
  "saves": {
   "mind": 13,
   "body": 13,
   "evasion": 24
  },
  "skills": {
   "Balance": 19,
   "Overpower": 18,
   "Intimidate (Cha)": 6,
   "Deception": 6,
   "Knowledge (Demonic)": 6,
   "Sense Environment": 8,
   "Intuition": 8,
   "Traverse (Fin)": 19,
   "Sleight of Hand": 19,
   "Teamwork": 6,
   "Endurance": 8,
   "Persuasion": 6,
   "Allure": 6
  },
  "maxTurns": 2,
  "resistances": {
   "Unholy": 20,
   "Fire": 15,
   "Slashing": 10
  },
  "vulnerabilities": [
   "Holy"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Tachi",
    "ap": 3,
    "isSpell": false,
    "atkMod": 42,
    "dice": "1d10+28",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Two Handed",
     "Light"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Tempo",
     "Unholy",
     "Shattering",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Six-Arm Tempest",
    "ap": 4,
    "oncePerRound": true,
    "dc": 34,
    "save": "Evasion",
    "text": "Blades blur in a 3 m radius; all enemies take 5d8 Slashing damage and Bleeding (save (DC 34 Evasion) for half)."
   },
   {
    "name": "Parry Array",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Gains +4 AC against melee attacks until the start of her next turn."
   }
  ],
  "abilities": [
   {
    "name": "Six Arms",
    "isReaction": false,
    "text": "The Marilith makes three Tachi attacks with each Attack action. Each extra attack deals half damage."
   },
   {
    "name": "Serpent Coils",
    "isReaction": false,
    "text": "A creature hit by two Tachi attacks in one turn makes a DC 33 Overpower check or is [[Grappling|grappled]] in her coils."
   },
   {
    "name": "Second Phase",
    "isReaction": false,
    "text": "At half Health she drops her guard. Parry Array ends, and all her attacks gain +2d8 slashing damage."
   },
   {
    "name": "Blade Wall",
    "isReaction": true,
    "text": "When she is hit by a melee attack, she adds +4 AC against it. If the attack then misses, she strikes back for 2d8 slashing damage."
   }
  ],
  "spells": null,
  "maneuvers": {
   "stamina": 71,
   "atk": 31,
   "dc": 34,
   "list": [
    "Thousand Cuts",
    "Dancing Blades",
    "Shadow Strike"
   ]
  },
  "lore": "The Marilith is a duelist of the Underworld who collects the souls of every swordsman she beats. Her blades hum with the names of their former owners.",
  "sprite": "assets/tokens/Soul-Render Marilith 8x.png"
 },
 {
  "id": "spectral-tomb-shade",
  "name": "Spectral Tomb-Shade",
  "tier": "minion",
  "tr": 4,
  "budget": 2,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 10,
  "ac": 17,
  "hp": 18,
  "hpDice": null,
  "speeds": {
   "walk": 7,
   "fly": 7
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 10,
   "fin": 17,
   "fort": 10,
   "int": 9,
   "wits": 15,
   "cha": 9
  },
  "saves": {
   "mind": 5,
   "body": 3,
   "evasion": 6
  },
  "skills": {
   "Sneak": 5,
   "Sense Environment": 4,
   "Traverse (Fin)": 5,
   "Intuition": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Slashing": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [
   "Poison",
   "Pinned"
  ],
  "attacks": [
   {
    "name": "Chill Bolt",
    "ap": 3,
    "isSpell": false,
    "atkMod": 7,
    "dice": "1d6+1",
    "dmgType": "Cold",
    "extra": [],
    "range": 15,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Ranged (15)"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Incorporeal Drift",
    "isReaction": false,
    "text": "Can move through solid walls up to 2 m thick."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Spectral Tomb-Shade 8x.png"
 },
 {
  "id": "spire-crag-wyvern",
  "name": "Spire-Crag Wyvern",
  "tier": "elite",
  "tr": 6,
  "budget": 6,
  "size": "Large",
  "type": "Draconid",
  "alignment": "Chaotic Evil",
  "av": 20,
  "ac": 21,
  "hp": 74,
  "hpDice": null,
  "speeds": {
   "walk": 5,
   "fly": 10
  },
  "senses": "Normal Vision",
  "languages": "Draconic, Universal",
  "stats": {
   "str": 27,
   "fin": 20,
   "fort": 13,
   "int": 12,
   "wits": 13,
   "cha": 11
  },
  "saves": {
   "mind": 5,
   "body": 5,
   "evasion": 9
  },
  "skills": {
   "Sense Environment": 3,
   "Traverse (Fin)": 7,
   "Overpower": 10,
   "Intimidate (Str)": 10,
   "Survival": 3,
   "Balance": 7
  },
  "maxTurns": 1,
  "resistances": {
   "Poison": 15
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Venom Stinger",
    "ap": 3,
    "isSpell": false,
    "atkMod": 18,
    "dice": "1d10+12",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Deadly II"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Venomous",
     "Shattering"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Swooping Snatch",
    "ap": 4,
    "oncePerRound": true,
    "dc": 22,
    "save": "Evasion",
    "text": "Dives 8 m and grabs a Medium or smaller target; target saves (DC 22 Evasion) or is Pinned and lifted 4 m into the air."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Spire-Crag Wyvern 8x.png"
 },
 {
  "id": "star-leech-aberration",
  "name": "Star-Leech Aberration",
  "tier": "elite",
  "tr": 5,
  "budget": 5,
  "size": "Medium",
  "type": "Outsider",
  "alignment": "Chaotic Evil",
  "av": 60,
  "ac": 19,
  "hp": 52,
  "hpDice": null,
  "speeds": {
   "walk": 4,
   "fly": 7
  },
  "senses": "Normal Vision",
  "languages": "Void-Speech, Telepathy",
  "stats": {
   "str": 11,
   "fin": 18,
   "fort": 12,
   "int": 21,
   "wits": 12,
   "cha": 11
  },
  "saves": {
   "mind": 4,
   "body": 4,
   "evasion": 7
  },
  "skills": {
   "Sneak": 6,
   "Knowledge (Arcane)": 7,
   "Sense Environment": 3,
   "Intuition": 3,
   "Traverse (Fin)": 6
  },
  "maxTurns": 1,
  "resistances": {
   "Psychic": 15,
   "Magic": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [
   "Fearful"
  ],
  "attacks": [
   {
    "name": "Mind Tentacle",
    "ap": 3,
    "isSpell": false,
    "atkMod": 12,
    "dice": "1d8+7",
    "dmgType": "Psychic",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Hooked"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Life Draining"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Synapse Drain",
    "ap": 2,
    "oncePerRound": true,
    "dc": 18,
    "save": "Resistance (Mind)",
    "text": "Target within 10 m must save (DC 18 Resistance (Mind)) or lose 8 Mana and become Slowed."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 31,
   "atk": 11,
   "dc": 18,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Star-Leech Aberration 8x.png"
 },
 {
  "id": "starlight-peryton",
  "name": "Starlight Peryton",
  "tier": "minion",
  "tr": 4,
  "budget": 2,
  "size": "Medium",
  "type": "Magical Beast",
  "alignment": "Neutral",
  "av": 10,
  "ac": 17,
  "hp": 18,
  "hpDice": null,
  "speeds": {
   "walk": 5,
   "fly": 9
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 10,
   "fin": 17,
   "fort": 10,
   "int": 9,
   "wits": 10,
   "cha": 14
  },
  "saves": {
   "mind": 3,
   "body": 3,
   "evasion": 6
  },
  "skills": {
   "Sneak": 5,
   "Traverse (Fin)": 5,
   "Sense Environment": 2,
   "Deception": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Psychic": 5
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Shadow Antlers",
    "ap": 3,
    "isSpell": false,
    "atkMod": 8,
    "dice": "1d6+2",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly I"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Heartseeker",
    "isReaction": false,
    "text": "Deals +3 damage if it has Advantage on the attack roll."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Starlight Peryton 8x.png"
 },
 {
  "id": "steppe-pack-hound",
  "name": "Steppe Pack Hound",
  "tier": "minion",
  "tr": 1,
  "budget": 0.5,
  "size": "Small",
  "type": "Beast",
  "alignment": "Neutral",
  "av": 0,
  "ac": 12,
  "hp": 2,
  "hpDice": null,
  "speeds": {
   "walk": 7
  },
  "senses": "Keen Scent",
  "languages": "None",
  "stats": {
   "str": 8,
   "fin": 12,
   "fort": 9,
   "int": 8,
   "wits": 10,
   "cha": 8
  },
  "saves": {
   "mind": 1,
   "body": 0,
   "evasion": 2
  },
  "skills": {
   "Sense Environment": 2
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Bite",
    "ap": 3,
    "isSpell": false,
    "atkMod": 3,
    "dice": "1d4+1",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Pack Harrier",
    "isReaction": false,
    "text": "Gains +2 to hit when an ally is adjacent to the target."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Steppe Pack Hound 8x.png"
 },
 {
  "id": "storm-mask-tengu",
  "name": "Storm-Mask Tengu",
  "tier": "elite",
  "tr": 7,
  "budget": 7,
  "size": "Medium",
  "type": "Spirit",
  "alignment": "Chaotic Neutral",
  "av": 30,
  "ac": 25,
  "hp": 87,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 10
  },
  "senses": "Normal Vision",
  "languages": "Sylvan, Universal",
  "stats": {
   "str": 13,
   "fin": 26,
   "fort": 14,
   "int": 12,
   "wits": 22,
   "cha": 12
  },
  "saves": {
   "mind": 10,
   "body": 6,
   "evasion": 12
  },
  "skills": {
   "Traverse (Fin)": 10,
   "Balance": 10,
   "Knowledge (Spiritual)": 3,
   "Intuition": 8,
   "Sense Environment": 8,
   "Intimidate (Cha)": 3,
   "Deception": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Air": 15
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Tachi",
    "ap": 3,
    "isSpell": false,
    "atkMod": 19,
    "dice": "1d10+12",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Two Handed",
     "Light"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Stormcaller"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Fan of Gales",
    "ap": 4,
    "oncePerRound": true,
    "dc": 20,
    "save": "Resistance (Body)",
    "text": "Sweeps a 6 m cone of wind; creatures take 3d8 Air damage and are Shoved 4 m (save (DC 20 Resistance (Body)) for half and no Shoved)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 36,
   "atk": 14,
   "dc": 20,
   "list": []
  },
  "maneuvers": {
   "stamina": 40,
   "atk": 16,
   "dc": 22,
   "list": []
  },
  "lore": "",
  "sprite": "assets/tokens/Storm-Mask Tengu 8x.png"
 },
 {
  "id": "storm-winged-gryphon",
  "name": "Storm-Winged Gryphon",
  "tier": "elite",
  "tr": 6,
  "budget": 6,
  "size": "Large",
  "type": "Magical Beast",
  "alignment": "Neutral",
  "av": 20,
  "ac": 21,
  "hp": 74,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 10
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 27,
   "fin": 20,
   "fort": 13,
   "int": 12,
   "wits": 13,
   "cha": 11
  },
  "saves": {
   "mind": 5,
   "body": 5,
   "evasion": 9
  },
  "skills": {
   "Sense Environment": 3,
   "Traverse (Fin)": 7,
   "Overpower": 10,
   "Intimidate (Str)": 10,
   "Balance": 7,
   "Survival": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Air": 10
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Razor Beak & Talons",
    "ap": 3,
    "isSpell": false,
    "atkMod": 18,
    "dice": "1d10+12",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly I",
     "Hooked"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Stormcaller"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Thunder Dive",
    "ap": 4,
    "oncePerRound": true,
    "dc": 22,
    "save": "Evasion",
    "text": "Dives 8 m from the air, exploding with thunder in a 3 m radius for 3d8 Air damage and Knocked Down (save (DC 22 Evasion) for half)."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Storm-Winged Gryphon 8x.png"
 },
 {
  "id": "strangler-canopy-vine",
  "name": "Strangler Canopy-Vine",
  "tier": "elite",
  "tr": 4,
  "budget": 4,
  "size": "Large",
  "type": "Plant",
  "alignment": "Neutral",
  "av": 40,
  "ac": 17,
  "hp": 44,
  "hpDice": null,
  "speeds": {
   "walk": 3,
   "climb": 6
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 23,
   "fin": 11,
   "fort": 16,
   "int": 11,
   "wits": 11,
   "cha": 10
  },
  "saves": {
   "mind": 3,
   "body": 6,
   "evasion": 3
  },
  "skills": {
   "Sneak": 2,
   "Overpower": 8,
   "Traverse (Str)": 8,
   "Sense Environment": 2
  },
  "maxTurns": 1,
  "resistances": {
   "Bludgeoning": 10
  },
  "vulnerabilities": [
   "Fire",
   "Slashing"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Constricting Tendril",
    "ap": 3,
    "isSpell": false,
    "atkMod": 13,
    "dice": "1d8+9",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 3,
    "traits": [
     "Reach III",
     "Hooked"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Venomous",
     "Repelling"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Choking Coil",
    "ap": 2,
    "oncePerRound": true,
    "dc": 19,
    "save": "Resistance (Body)",
    "text": "Squeezes a grappled target; target saves (DC 19 Resistance (Body)) or becomes Silenced and Pinned."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Strangler Canopy-Vine 8x.png"
 },
 {
  "id": "sun-lotus-petal-sprite",
  "name": "Sun-Lotus Petal-Sprite",
  "tier": "minion",
  "tr": 3,
  "budget": 1.5,
  "size": "Tiny",
  "type": "Plant",
  "alignment": "Neutral",
  "av": 10,
  "ac": 14,
  "hp": 11,
  "hpDice": null,
  "speeds": {
   "walk": 3,
   "fly": 6
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 9,
   "fin": 13,
   "fort": 10,
   "int": 9,
   "wits": 9,
   "cha": 15
  },
  "saves": {
   "mind": 1,
   "body": 2,
   "evasion": 3
  },
  "skills": {
   "Allure": 4,
   "Knowledge (Nature)": 1,
   "Sneak": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Holy": 10
  },
  "vulnerabilities": [
   "Cold"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Pollen Ray",
    "ap": 3,
    "isSpell": false,
    "atkMod": 6,
    "dice": "1d4+1",
    "dmgType": "Holy",
    "extra": [],
    "range": 10,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Ranged (10)"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Soothing Scent",
    "isReaction": false,
    "text": "Adjacent allies gain +1 to Resistance (Mind) checks."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Sun-Lotus Petal-Sprite 8x.png"
 },
 {
  "id": "sunken-coast-corsair",
  "name": "Sunken-Coast Corsair",
  "tier": "minion",
  "tr": 3,
  "budget": 1.5,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Neutral",
  "av": 10,
  "ac": 15,
  "hp": 12,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "swim": 4
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 13,
   "fin": 15,
   "fort": 10,
   "int": 9,
   "wits": 9,
   "cha": 9
  },
  "saves": {
   "mind": 1,
   "body": 2,
   "evasion": 4
  },
  "skills": {
   "Balance": 4,
   "Traverse (Fin)": 4,
   "Intimidate (Cha)": 1
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Flintlock",
    "ap": 3,
    "isSpell": false,
    "atkMod": 6,
    "dice": "1d10+1",
    "dmgType": "Piercing",
    "extra": [],
    "range": 10,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Reload",
     "Ranged (Finesse) (10)",
     "Firearm",
     "Exotic",
     "Skilled"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Sea Legs",
    "isReaction": false,
    "text": "Ignores Balance penalties on moving decks or wet surfaces."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Sunken-Coast Corsair 8x.png"
 },
 {
  "id": "tempest-cloud-djinn",
  "name": "Tempest Cloud-Djinn",
  "tier": "elite",
  "tr": 8,
  "budget": 8,
  "size": "Large",
  "type": "Elemental",
  "alignment": "Neutral",
  "av": 30,
  "ac": 27,
  "hp": 115,
  "hpDice": null,
  "speeds": {
   "walk": 4,
   "fly": 10
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 17,
   "fin": 28,
   "fort": 14,
   "int": 13,
   "wits": 14,
   "cha": 24
  },
  "saves": {
   "mind": 7,
   "body": 7,
   "evasion": 14
  },
  "skills": {
   "Persuasion": 9,
   "Deception": 9,
   "Knowledge (Arcane)": 3,
   "Traverse (Fin)": 11,
   "Sense Environment": 4,
   "Intuition": 4,
   "Allure": 9,
   "Balance": 11
  },
  "maxTurns": 1,
  "resistances": {
   "Air": 20
  },
  "vulnerabilities": [
   "Earth"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Claymore",
    "ap": 3,
    "isSpell": false,
    "atkMod": 23,
    "dice": "2d10+14",
    "dmgType": "Slashing",
    "extra": [],
    "range": 2,
    "ranged": false,
    "reach": 1,
    "traits": [
     "Heavy",
     "Cleave",
     "Reach I",
     "Skilled"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Stormcaller",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Cyclone Vortex",
    "ap": 4,
    "oncePerRound": true,
    "dc": 22,
    "save": "Resistance (Body)",
    "text": "Spins a 4 m radius whirlwind within 15 m; creatures take 3d8 Air damage and are Shoved 4 m (save (DC 22 Resistance (Body)) for half and no Shoved)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 40,
   "atk": 16,
   "dc": 22,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Tempest Cloud-Djinn 8x.png"
 },
 {
  "id": "tempest-storm-dragon",
  "name": "Tempest Storm-Dragon",
  "tier": "solo",
  "tr": 14,
  "budget": 28,
  "size": "Giant",
  "type": "Draconid",
  "alignment": "Chaotic Evil",
  "av": 160,
  "ac": 44,
  "hp": 302,
  "hpDice": null,
  "speeds": {
   "walk": 7,
   "fly": 14
  },
  "senses": "Blindsight 25 m, Dark Sight 40 m",
  "languages": "Draconic, Universal",
  "stats": {
   "str": 28,
   "fin": 47,
   "fort": 24,
   "int": 41,
   "wits": 24,
   "cha": 20
  },
  "saves": {
   "mind": 15,
   "body": 15,
   "evasion": 26
  },
  "skills": {
   "Sense Environment": 9,
   "Traverse (Fin)": 20,
   "Knowledge (Arcane)": 17,
   "Intimidate (Cha)": 7,
   "Balance": 20,
   "Intuition": 9,
   "Endurance": 9,
   "Overpower": 11,
   "Persuasion": 7,
   "Knowledge (History)": 17,
   "Deception": 7,
   "Survival": 9,
   "Inspect Object": 9,
   "Teamwork": 7
  },
  "maxTurns": 2,
  "resistances": {
   "Air": 30,
   "Magic": 15
  },
  "vulnerabilities": [
   "Earth"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Thunder Talons",
    "ap": 3,
    "isSpell": false,
    "atkMod": 44,
    "dice": "2d10+29",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Deadly II",
     "Cleave"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Stormcaller",
     "Homing",
     "Forceful",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Lightning Breath",
    "ap": 4,
    "oncePerRound": true,
    "dc": 33,
    "save": "Evasion",
    "text": "Exhales a 15 m line of sky-lightning; creatures take 6d8 Air damage and are Shocked (save (DC 33 Evasion) for half and no Shocked)."
   },
   {
    "name": "Thunderclap Dive",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Flies 10 m and emits a deafening boom; adjacent enemies lose 1 AP."
   }
  ],
  "abilities": [
   {
    "name": "Storm Rider",
    "isReaction": false,
    "text": "The dragon flies at double speed during storms and cannot be knocked prone while flying."
   },
   {
    "name": "Lightning Rod",
    "isReaction": false,
    "text": "Air damage against the dragon heals it instead, and it can redirect lightning spells cast within 30 meters."
   },
   {
    "name": "Second Phase",
    "isReaction": false,
    "text": "At half Health a storm forms around it. Each creature within 30 meters makes a DC 33 Evasion save at the start of its turn or takes 3d8 air damage."
   },
   {
    "name": "Thunder Answer",
    "isReaction": true,
    "text": "When a creature within 15 meters casts a spell, the dragon calls lightning on it. The caster makes a DC 33 Evasion save or takes 3d10 air damage."
   }
  ],
  "spells": {
   "mana": 69,
   "atk": 30,
   "dc": 33,
   "list": [
    "Minor: Lightning Bolt",
    "Gust",
    "Adept: Lightning Spear",
    "Thunderstorm",
    "Major: Eye of the Storm",
    "Vacuum"
   ]
  },
  "maneuvers": null,
  "lore": "Storm-dragons ride the great storms off the eastern sea and claim the clouds as their territory. Lightning that strikes twice in one place is usually one of them.",
  "sprite": "assets/tokens/Tempest Storm-Dragon 8x.png"
 },
 {
  "id": "temple-guardian",
  "name": "Temple Guardian",
  "tier": "solo",
  "tr": 6,
  "budget": 12,
  "size": "Medium",
  "type": "Golem",
  "alignment": "Lawful Evil",
  "av": 90,
  "ac": 24,
  "hp": 75,
  "hpDice": null,
  "speeds": {
   "walk": 4
  },
  "senses": "Dark Sight 30 m",
  "languages": "Understands Bellsybabble",
  "stats": {
   "str": 12,
   "fin": 12,
   "fort": 26,
   "int": 24,
   "wits": 16,
   "cha": 14
  },
  "saves": {
   "mind": 7,
   "body": 12,
   "evasion": 5
  },
  "skills": {
   "Knowledge (Arcane)": 11,
   "Balance": 5
  },
  "maxTurns": 2,
  "resistances": {
   "Fire": 10,
   "Piercing": 5
  },
  "vulnerabilities": [],
  "immunities": [
   "Poison",
   "Unholy"
  ],
  "condImmunities": [
   "[[Charmed]]",
   "[[Exhausted]]",
   "[[Poisoned]]"
  ],
  "attacks": [
   {
    "name": "Stone Fist",
    "ap": 3,
    "isSpell": false,
    "atkMod": 17,
    "dice": "1d10+8",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 1,
    "traits": [
     "Cleave",
     "Deadly I",
     "Reach I"
    ],
    "magicBonus": 6,
    "magicTraits": [
     "Unholy (+4d4 vs good-aligned creatures)",
     "Entropic",
     "Accuracy III"
    ],
    "note": ""
   },
   {
    "name": "Unholy Bolt",
    "ap": 3,
    "isSpell": false,
    "atkMod": 14,
    "dice": "2d8+8",
    "dmgType": "Unholy",
    "extra": [],
    "range": 20,
    "ranged": true,
    "reach": 0,
    "traits": [],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Flame of Disaster",
    "ap": 4,
    "oncePerRound": true,
    "dc": 21,
    "save": "Evasion",
    "text": "Each creature in a 5 meter radius within 20 meters makes a DC 21 Evasion save. Failure: 2d8 fire and 2d8 magic damage, and [[Cursed]] for 1d4 rounds. Success: half damage and Cursed until the end of its next turn."
   }
  ],
  "abilities": [
   {
    "name": "Construct Body",
    "isReaction": false,
    "text": "The Guardian does not eat, sleep or breathe, and spells cannot heal it."
   },
   {
    "name": "Rune Ward",
    "isReaction": false,
    "text": "The first spell that targets the Guardian each round is cast with disadvantage on the attack, or the target rolls its save with advantage."
   }
  ],
  "spells": {
   "mana": 36,
   "atk": 14,
   "dc": 21,
   "list": [
    "Minor: Curse",
    "Vile Ray",
    "Sphere of Agony",
    "Adept: Mark of the Pit",
    "Chains of Sin"
   ]
  },
  "maneuvers": null,
  "lore": "A violet-eyed construct that guards a fiendish shrine. Runes carved into its body burn when it casts, and its fists strike with the same dark fire.",
  "sprite": "assets/tokens/Temple Guardian 8x.png"
 },
 {
  "id": "temptress",
  "name": "Temptress",
  "tier": "solo",
  "tr": 8,
  "budget": 16,
  "size": "Medium",
  "type": "Fiend",
  "alignment": "Evil",
  "av": 80,
  "ac": 25,
  "hp": 112,
  "hpDice": null,
  "speeds": {
   "walk": 5,
   "fly": 8
  },
  "senses": "Normal Vision",
  "languages": "All",
  "stats": {
   "str": 12,
   "fin": 14,
   "fort": 24,
   "int": 25,
   "wits": 17,
   "cha": 30
  },
  "saves": {
   "mind": 8,
   "body": 12,
   "evasion": 7
  },
  "skills": {
   "Allure": 14,
   "Persuasion": 14,
   "Deception": 13
  },
  "maxTurns": 2,
  "resistances": {
   "Fire": 10,
   "Cold": 10
  },
  "vulnerabilities": [],
  "immunities": [
   "Unholy"
  ],
  "condImmunities": [
   "[[Charmed]]",
   "[[Possessed]]",
   "[[Fearful]]"
  ],
  "attacks": [
   {
    "name": "Touch of Ecstasy",
    "ap": 3,
    "isSpell": false,
    "atkMod": 19,
    "dice": "2d6+11",
    "dmgType": "Psychic",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Hidden"
    ],
    "magicBonus": 8,
    "magicTraits": [
     "Mind Piercing",
     "Leeching (regain 2d4 Mana or 1d6 Stamina)",
     "Entropic"
    ],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Leech of Passion",
    "isReaction": false,
    "text": "A creature not charmed by the Temptress that willingly accepts an act of passion from her has its Magical Armor reduced to 0. She adds that armor to her own until her next full rest."
   },
   {
    "name": "Blessing of the Temptress",
    "isReaction": false,
    "text": "During an act of passion she can bestow her \"blessing\". The creature gains +4 on checks to resist being charmed and resistance 10 to unholy, but takes -5 on checks and saves against her abilities."
   },
   {
    "name": "Seductress",
    "isReaction": false,
    "text": "The Temptress adds her Intelligence modifier to all Charisma-based checks."
   },
   {
    "name": "Unbreakable Will",
    "isReaction": false,
    "text": "Once per round, when she fails a save, she succeeds instead."
   }
  ],
  "spells": {
   "mana": 46,
   "atk": 19,
   "dc": 25,
   "list": [
    "Minor: Fiendish Beguile",
    "Curse",
    "Grasp of The Grave",
    "Calm",
    "Heighten Mind",
    "Heat Object",
    "Adept: Visions of the Mire",
    "Magnetize",
    "Incarnate of Shards",
    "Cloud Mind"
   ]
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Temptress 8x.png"
 },
 {
  "id": "terracotta-sentry",
  "name": "Terracotta Sentry",
  "tier": "minion",
  "tr": 3,
  "budget": 1.5,
  "size": "Medium",
  "type": "Golem",
  "alignment": "Neutral",
  "av": 30,
  "ac": 14,
  "hp": 15,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "Understands creator's language",
  "stats": {
   "str": 13,
   "fin": 9,
   "fort": 15,
   "int": 9,
   "wits": 10,
   "cha": 9
  },
  "saves": {
   "mind": 2,
   "body": 4,
   "evasion": 1
  },
  "skills": {
   "Endurance": 4,
   "Overpower": 3,
   "Teamwork": 1
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 10,
   "Piercing": 10
  },
  "vulnerabilities": [
   "Bludgeoning"
  ],
  "immunities": [],
  "condImmunities": [
   "Poison",
   "Exhausted"
  ],
  "attacks": [
   {
    "name": "Spear",
    "ap": 3,
    "isSpell": false,
    "atkMod": 5,
    "dice": "1d6+1",
    "dmgType": "Piercing",
    "extra": [],
    "range": 3,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Thrown (10)",
     "Two Handed"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Kiln-Hardened",
    "isReaction": false,
    "text": "Gains +2 to Resistance (Body) checks."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Terracotta Sentry 8x.png"
 },
 {
  "id": "throne-bearer-sentinel",
  "name": "Throne-Bearer Sentinel",
  "tier": "solo",
  "tr": 12,
  "budget": 24,
  "size": "Large",
  "type": "Angel",
  "alignment": "Lawful Good",
  "av": 170,
  "ac": 38,
  "hp": 245,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 10
  },
  "senses": "Normal Vision",
  "languages": "Celestial, Universal",
  "stats": {
   "str": 42,
   "fin": 19,
   "fort": 43,
   "int": 18,
   "wits": 22,
   "cha": 18
  },
  "saves": {
   "mind": 13,
   "body": 23,
   "evasion": 11
  },
  "skills": {
   "Overpower": 18,
   "Endurance": 18,
   "Knowledge (Divine)": 6,
   "Intimidate (Str)": 18,
   "Teamwork": 6,
   "Intuition": 8,
   "Sense Environment": 8,
   "Heavy Object Interaction": 18,
   "Balance": 6,
   "Persuasion": 6,
   "Knowledge (History)": 6,
   "Survival": 8
  },
  "maxTurns": 2,
  "resistances": {
   "Holy": 25,
   "Fire": 15,
   "Bludgeoning": 10
  },
  "vulnerabilities": [
   "Unholy"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "War Hammer",
    "ap": 3,
    "isSpell": false,
    "atkMod": 41,
    "dice": "1d8+27",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Piercing"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Holy",
     "Forceful",
     "Harmony",
     "Accuracy II"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Bastion of Heaven",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Allies within 6 m gain +3 AC and 10 Physical Armor until its next turn."
   },
   {
    "name": "Radiant Hammerfall",
    "ap": 4,
    "oncePerRound": true,
    "dc": 33,
    "save": "Evasion",
    "text": "Slams the earth in a 5 m radius for 5d8 Holy and Bludgeoning damage and Knocked Down (save (DC 33 Evasion) for half and no Knocked Down)."
   }
  ],
  "abilities": [
   {
    "name": "Bearer of the Throne",
    "isReaction": false,
    "text": "Allies within 10 meters gain +2 AC. The Sentinel cannot be moved against its will."
   },
   {
    "name": "Holy Bulwark",
    "isReaction": false,
    "text": "The Sentinel has advantage on saves against spells. Unholy damage against it is halved after resistance."
   },
   {
    "name": "Shake It Off",
    "isReaction": false,
    "text": "At the start of each of its turns, the Sentinel ends one condition on itself."
   },
   {
    "name": "Intercept",
    "isReaction": true,
    "text": "When an ally within 5 meters is targeted by an attack, the Sentinel moves to it and becomes the target instead."
   }
  ],
  "spells": {
   "mana": 46,
   "atk": 19,
   "dc": 23,
   "list": [
    "Minor: Rejuvenating Light",
    "Celestial Shroud",
    "Adept: Shield of Light",
    "Aegis of Devotion"
   ]
  },
  "maneuvers": {
   "stamina": 67,
   "atk": 29,
   "dc": 33,
   "list": [
    "Shield Bash",
    "Bouncing Shield",
    "Source Aegis"
   ]
  },
  "lore": "Throne-Bearers carry the empty thrones of the gods to battlefields where the faithful need a sign. Where a Throne-Bearer sets down its burden, no fiend may cross.",
  "sprite": "assets/tokens/Throne-Bearer Sentinel 8x.png"
 },
 {
  "id": "thunder-hoof-kirin",
  "name": "Thunder-Hoof Kirin",
  "tier": "solo",
  "tr": 9,
  "budget": 18,
  "size": "Large",
  "type": "Magical Beast",
  "alignment": "Neutral",
  "av": 50,
  "ac": 30,
  "hp": 140,
  "hpDice": null,
  "speeds": {
   "walk": 10,
   "fly": 10
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 20,
   "fin": 30,
   "fort": 18,
   "int": 16,
   "wits": 35,
   "cha": 16
  },
  "saves": {
   "mind": 17,
   "body": 9,
   "evasion": 15
  },
  "skills": {
   "Knowledge (Divine)": 5,
   "Sense Environment": 14,
   "Intuition": 14,
   "Traverse (Fin)": 12,
   "Knowledge (Nature)": 5,
   "Endurance": 6,
   "Persuasion": 5,
   "Balance": 12,
   "Survival": 14
  },
  "maxTurns": 2,
  "resistances": {
   "Air": 20,
   "Holy": 15
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Lightning Hooves",
    "ap": 3,
    "isSpell": false,
    "atkMod": 30,
    "dice": "1d12+20",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 1,
    "traits": [
     "Deadly II",
     "Light",
     "Reach I"
    ],
    "magicBonus": 9,
    "magicTraits": [
     "Stormcaller",
     "Holy",
     "Homing",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Heavenly Bolt",
    "ap": 4,
    "oncePerRound": true,
    "dc": 27,
    "save": "Evasion",
    "text": "Calls down lightning in a 4 m radius within 20 m; creatures take 4d8 Air damage and are Shocked (save (DC 27 Evasion) for half and no Shocked)."
   },
   {
    "name": "Mist Stride",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Teleports up to 10 m through open air without provoking opportunity attacks."
   }
  ],
  "abilities": [
   {
    "name": "Judge of the Wicked",
    "isReaction": false,
    "text": "The kirin knows the alignment of every creature within 30 meters. Its attacks deal +2d6 air damage to evil creatures."
   },
   {
    "name": "Cloud Walker",
    "isReaction": false,
    "text": "The kirin walks on air as if it were solid ground and never takes falling damage."
   },
   {
    "name": "Unbreakable Will",
    "isReaction": false,
    "text": "Once per round, when it fails a save, it succeeds instead."
   },
   {
    "name": "Storm Ward",
    "isReaction": true,
    "text": "When an ally within 10 meters is hit, the kirin calls a bolt on the attacker. The attacker makes a DC 27 Evasion save or takes 3d8 air damage."
   }
  ],
  "spells": {
   "mana": 53,
   "atk": 22,
   "dc": 27,
   "list": [
    "Minor: Lightning Bolt",
    "Gust",
    "Zap",
    "Adept: Lightning Spear",
    "Thunderstorm",
    "Wall of Wind",
    "Major: Eye of the Storm",
    "Thunderclap Step"
   ]
  },
  "maneuvers": null,
  "lore": "Kirin appear before storms that change the course of kingdoms. They spare the honest and trample the cruel, and no ruler has ever bridled one.",
  "sprite": "assets/tokens/Thunder-Hoof Kirin 8x.png"
 },
 {
  "id": "thunder-pillar-raiju",
  "name": "Thunder-Pillar Raiju",
  "tier": "elite",
  "tr": 5,
  "budget": 5,
  "size": "Medium",
  "type": "Elemental",
  "alignment": "Neutral",
  "av": 20,
  "ac": 21,
  "hp": 52,
  "hpDice": null,
  "speeds": {
   "walk": 9,
   "fly": 9
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 11,
   "fin": 22,
   "fort": 12,
   "int": 11,
   "wits": 18,
   "cha": 11
  },
  "saves": {
   "mind": 7,
   "body": 4,
   "evasion": 9
  },
  "skills": {
   "Traverse (Fin)": 8,
   "Sneak": 8,
   "Sense Environment": 6,
   "Balance": 8,
   "Intuition": 6
  },
  "maxTurns": 1,
  "resistances": {
   "Air": 20
  },
  "vulnerabilities": [
   "Earth"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Lightning Claws",
    "ap": 3,
    "isSpell": false,
    "atkMod": 14,
    "dice": "1d8+9",
    "dmgType": "Air",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Deadly I"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Thunderous"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Spark Dash",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Dashes 6 m in a straight line; creatures passed adjacent to take 1d8 Air damage."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Thunder-Pillar Raiju 8x.png"
 },
 {
  "id": "tidepool-water-weird",
  "name": "Tidepool Water-Weird",
  "tier": "elite",
  "tr": 4,
  "budget": 4,
  "size": "Medium",
  "type": "Elemental",
  "alignment": "Neutral",
  "av": 40,
  "ac": 21,
  "hp": 44,
  "hpDice": null,
  "speeds": {
   "walk": 4,
   "swim": 8
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 11,
   "fin": 19,
   "fort": 16,
   "int": 11,
   "wits": 11,
   "cha": 10
  },
  "saves": {
   "mind": 3,
   "body": 6,
   "evasion": 7
  },
  "skills": {
   "Sneak": 6,
   "Overpower": 2,
   "Traverse (Fin)": 6,
   "Sense Environment": 2
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 15,
   "Bludgeoning": 10
  },
  "vulnerabilities": [
   "Cold"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Crashing Tendril",
    "ap": 3,
    "isSpell": false,
    "atkMod": 12,
    "dice": "1d8+7",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 1,
    "traits": [
     "Hooked",
     "Reach I"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Repelling",
     "Accuracy I"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Undertow Surge",
    "ap": 4,
    "oncePerRound": true,
    "dc": 13,
    "save": "Resistance (Body)",
    "text": "Pulls creatures in a 4 m cone 3 m closer and knocks them Knocked Down (save (DC 13 Resistance (Body)) resists)."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Tidepool Water-Weird 8x.png"
 },
 {
  "id": "tundra-woolly-mammoth",
  "name": "Tundra Woolly Mammoth",
  "tier": "elite",
  "tr": 7,
  "budget": 7,
  "size": "Giant",
  "type": "Beast",
  "alignment": "Neutral",
  "av": 90,
  "ac": 24,
  "hp": 107,
  "hpDice": null,
  "speeds": {
   "walk": 6
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 30,
   "fin": 13,
   "fort": 26,
   "int": 12,
   "wits": 14,
   "cha": 12
  },
  "saves": {
   "mind": 6,
   "body": 12,
   "evasion": 5
  },
  "skills": {
   "Overpower": 12,
   "Endurance": 10,
   "Heavy Object Interaction": 12,
   "Intimidate (Str)": 12,
   "Survival": 4,
   "Sense Environment": 4,
   "Balance": 3
  },
  "maxTurns": 1,
  "resistances": {
   "Cold": 15,
   "Bludgeoning": 5
  },
  "vulnerabilities": [
   "Fire"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Great Tusks",
    "ap": 3,
    "isSpell": false,
    "atkMod": 21,
    "dice": "2d8+14",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Cleave"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Forceful"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Earthshaker Stomp",
    "ap": 4,
    "oncePerRound": true,
    "dc": 24,
    "save": "Evasion",
    "text": "Slams the ground in a 4 m radius; creatures inside take 3d8 Bludgeoning damage and are Knocked Down (save (DC 24 Evasion) for half damage and no Knocked Down)."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Tundra Woolly Mammoth 8x.png"
 },
 {
  "id": "vampire-knight",
  "name": "Vampire Knight",
  "tier": "elite",
  "tr": 10,
  "budget": 10,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Evil",
  "av": 130,
  "ac": 43,
  "hp": 173,
  "hpDice": "10d10+118",
  "speeds": {
   "walk": 9
  },
  "senses": "Dark Sight",
  "languages": "Universal, 1 language of choice",
  "stats": {
   "str": 16,
   "fin": 38,
   "fort": 34,
   "int": 8,
   "wits": 14,
   "cha": 10
  },
  "saves": {
   "mind": 8,
   "body": 18,
   "evasion": 20
  },
  "skills": {
   "Balance": 20,
   "Intuition": 8
  },
  "maxTurns": 1,
  "resistances": {
   "Necrotic": 5,
   "Cold": 5
  },
  "vulnerabilities": [],
  "immunities": [
   "Poison"
  ],
  "condImmunities": [
   "Bleeding",
   "Charmed",
   "Poisoned"
  ],
  "attacks": [
   {
    "name": "Sword of Leeching",
    "ap": 3,
    "isSpell": false,
    "atkMod": 30,
    "dice": "1d10+20",
    "dmgType": "slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Deadly I",
     "Secured. . The attack and damage below include it"
    ],
    "magicBonus": 5,
    "magicTraits": [
     "Leeching",
     "Unholy (ignores 5 resistance",
     "+4d4 vs good-aligned creatures)"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Mist Step",
    "ap": 2,
    "oncePerRound": false,
    "dc": null,
    "save": null,
    "text": "The knight turns to mist and reappears within 10 meters. It does not provoke opportunity attacks."
   }
  ],
  "abilities": [
   {
    "name": "Sanguine Aegis",
    "isReaction": false,
    "text": "Once per round, the knight spends 15 Health to gain 30 Physical Armor until the start of its next turn."
   },
   {
    "name": "Retreat",
    "isReaction": false,
    "text": "Below 30 Health the knight uses Mist Step and flees to report to the forest."
   },
   {
    "name": "Holy Weakness",
    "isReaction": false,
    "text": "Holy damage hits its Health directly. In direct sunlight it can't regain Health."
   }
  ],
  "spells": null,
  "maneuvers": {
   "stamina": 58,
   "atk": 25,
   "dc": 30,
   "list": [
    "Feint",
    "Vital Strike"
   ]
  },
  "lore": "Blooded knights sworn to Morgana Dracul. They ride in threes on Dracul business: collecting tithes, escorting captives, and hunting anyone who crosses the forest. [[Yule]] and [[Dame Ysolde Carmine]] are knights of this order.",
  "sprite": "assets/tokens/Vampire Knight 8x.png"
 },
 {
  "id": "veldir",
  "name": "Veldir",
  "tier": "solo",
  "tr": 5,
  "budget": 10,
  "size": "Large",
  "type": "Fiend",
  "alignment": "Evil",
  "av": 60,
  "ac": 22,
  "hp": 61,
  "hpDice": null,
  "speeds": {
   "walk": 8
  },
  "senses": "Normal Vision",
  "languages": "Bellsybabble, Universal",
  "stats": {
   "str": 24,
   "fin": 16,
   "fort": 20,
   "int": 14,
   "wits": 14,
   "cha": 11
  },
  "saves": {
   "mind": 5,
   "body": 8,
   "evasion": 6
  },
  "skills": {
   "Overpower": 10,
   "Endurance": 8,
   "Sense Environment": 4
  },
  "maxTurns": 2,
  "resistances": {
   "Fire": 5,
   "Cold": 5
  },
  "vulnerabilities": [],
  "immunities": [
   "Unholy"
  ],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Claw",
    "ap": 3,
    "isSpell": false,
    "atkMod": 18,
    "dice": "2d6+13",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Hooked",
     "Cleave",
     "Deadly I"
    ],
    "magicBonus": 5,
    "magicTraits": [
     "Unholy (+4d4 vs good-aligned creatures)",
     "Chilling"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Howl of Despair",
    "ap": 4,
    "oncePerRound": true,
    "dc": 20,
    "save": "Resistance (Mind)",
    "text": "Each enemy within 10 meters makes a DC 20 Resistance (Mind) save. Failure: [[Hopeless]] for 1d4 rounds. Success: [[Fearful]] until the end of its next turn."
   },
   {
    "name": "Savage Charge",
    "ap": 4,
    "oncePerRound": true,
    "dc": 20,
    "save": "Resistance (Body)",
    "text": "The Veldir moves up to its speed in a straight line. Each creature in its path makes a DC 20 Resistance (Body) save. Failure: 3d6 bludgeoning damage and [[Knocked Down]]. Success: half damage."
   }
  ],
  "abilities": [
   {
    "name": "Blood Frenzy",
    "isReaction": false,
    "text": "While its armor is 0, the Veldir gains +2 to attack and damage rolls."
   },
   {
    "name": "Rage",
    "isReaction": false,
    "text": "Three times per day the Veldir rages until the end of its next turn, gaining resistance 5 to all damage and +2 on saves."
   },
   {
    "name": "Unbreakable Will",
    "isReaction": false,
    "text": "Once per round, when it fails a save, it succeeds instead."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "The Harbinger of Despair is a massive, nightmarish demon from the Abyss, embodying the crushing weight of hopelessness. It thrives on fear and feeds on the terror of those who dare face it. Its presence alone can reduce the bravest to cowering wrecks, and its dark powers ensure that any encounter with this demon is a battle against not just a creature but one’s own worst fears. Those who survive an encounter with a Harbinger of Despair often carry scars, both physical and mental, that last a lifetime.",
  "sprite": "assets/tokens/Veldir 8x.png"
 },
 {
  "id": "velvet-succubus",
  "name": "Velvet Succubus",
  "tier": "elite",
  "tr": 7,
  "budget": 7,
  "size": "Medium",
  "type": "Fiend",
  "alignment": "Chaotic Evil",
  "av": 30,
  "ac": 23,
  "hp": 87,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 7
  },
  "senses": "Normal Vision",
  "languages": "Infernal, Universal",
  "stats": {
   "str": 12,
   "fin": 22,
   "fort": 14,
   "int": 12,
   "wits": 14,
   "cha": 25
  },
  "saves": {
   "mind": 6,
   "body": 6,
   "evasion": 10
  },
  "skills": {
   "Allure": 9,
   "Deception": 9,
   "Persuasion": 9,
   "Intuition": 4,
   "Sneak": 8,
   "Knowledge (Demonic)": 3,
   "Sleight of Hand": 8
  },
  "maxTurns": 1,
  "resistances": {
   "Psychic": 15,
   "Fire": 10
  },
  "vulnerabilities": [
   "Holy"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Lacerating Kiss",
    "ap": 3,
    "isSpell": false,
    "atkMod": 17,
    "dice": "1d6+10",
    "dmgType": "Psychic",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Deadly I"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Life Draining",
     "Shadow"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Enthrall",
    "ap": 2,
    "oncePerRound": true,
    "dc": 21,
    "save": "Resistance (Mind)",
    "text": "Target within 12 m must save (DC 21 Resistance (Mind)) or become Charmed (or Dominated if already Charmed)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 39,
   "atk": 15,
   "dc": 21,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Velvet Succubus 8x.png"
 },
 {
  "id": "venom-crest-swamp-drake",
  "name": "Venom-Crest Swamp Drake",
  "tier": "minion",
  "tr": 4,
  "budget": 2,
  "size": "Medium",
  "type": "Draconid",
  "alignment": "Chaotic Evil",
  "av": 40,
  "ac": 19,
  "hp": 22,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "swim": 6
  },
  "senses": "Normal Vision",
  "languages": "Draconic",
  "stats": {
   "str": 10,
   "fin": 15,
   "fort": 17,
   "int": 9,
   "wits": 10,
   "cha": 9
  },
  "saves": {
   "mind": 3,
   "body": 6,
   "evasion": 5
  },
  "skills": {
   "Sneak": 4,
   "Survival": 2,
   "Endurance": 5,
   "Traverse (Fin)": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Poison": 15
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Acid Spit",
    "ap": 3,
    "isSpell": false,
    "atkMod": 7,
    "dice": "1d6+1",
    "dmgType": "Poison",
    "extra": [],
    "range": 10,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Ranged (10)"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Swamp Camouflage",
    "isReaction": false,
    "text": "Gains +3 to Sneak checks in murky water or reeds."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Venom-Crest Swamp Drake 8x.png"
 },
 {
  "id": "verdant-ranger-scout",
  "name": "Verdant Ranger-Scout",
  "tier": "minion",
  "tr": 4,
  "budget": 2,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Lawful Neutral",
  "av": 10,
  "ac": 17,
  "hp": 18,
  "hpDice": null,
  "speeds": {
   "walk": 7
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 10,
   "fin": 17,
   "fort": 10,
   "int": 9,
   "wits": 15,
   "cha": 9
  },
  "saves": {
   "mind": 5,
   "body": 3,
   "evasion": 6
  },
  "skills": {
   "Sneak": 5,
   "Survival": 4,
   "Sense Environment": 4,
   "Knowledge (Nature)": 1
  },
  "maxTurns": 1,
  "resistances": {},
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Heavy Bow",
    "ap": 3,
    "isSpell": false,
    "atkMod": 8,
    "dice": "1d10+2",
    "dmgType": "Piercing",
    "extra": [],
    "range": 30,
    "ranged": true,
    "reach": 0,
    "traits": [
     "Ranged (30)",
     "Two Handed",
     "Skilled"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Forest Ambush",
    "isReaction": false,
    "text": "Gains +2 to hit against targets that have not acted yet in combat."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Verdant Ranger-Scout 8x.png"
 },
 {
  "id": "vespera-blood-starved-monstrosity",
  "name": "Vespera, Blood-Starved Monstrosity",
  "tier": "elite",
  "tr": 12,
  "budget": 12,
  "size": "Large",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 70,
  "ac": 38,
  "hp": 235,
  "hpDice": "12d12+157",
  "speeds": {
   "walk": 6
  },
  "senses": "Blind Sight 20 meters",
  "languages": "Understands Universal, speaks none",
  "stats": {
   "str": 44,
   "fin": 38,
   "fort": 22,
   "int": 8,
   "wits": 14,
   "cha": 12
  },
  "saves": {
   "mind": 9,
   "body": 13,
   "evasion": 21
  },
  "skills": {
   "Overpower": 22,
   "Sense Environment": 7,
   "Intimidate (Str)": 22
  },
  "maxTurns": 2,
  "resistances": {
   "Necrotic": 10,
   "Cold": 10
  },
  "vulnerabilities": [],
  "immunities": [
   "Poison"
  ],
  "condImmunities": [
   "Bleeding",
   "Poisoned",
   "Blind"
  ],
  "attacks": [
   {
    "name": "Rending Claws",
    "ap": 3,
    "isSpell": false,
    "atkMod": 36,
    "dice": "1d10+24",
    "dmgType": "slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Cleave",
     "Deadly I. . The attack and damage below include it"
    ],
    "magicBonus": 6,
    "magicTraits": [
     "Vampiric",
     "Corrosive (+1d8 poison)"
    ],
    "note": ""
   },
   {
    "name": "Gorging Bite",
    "ap": 4,
    "isSpell": false,
    "atkMod": 30,
    "dice": "2d8+6",
    "dmgType": "piercing",
    "extra": [
     {
      "dice": "3d6",
      "type": "necrotic"
     }
    ],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Shriek",
    "ap": 4,
    "oncePerRound": true,
    "dc": 23,
    "save": "Resistance (Body)",
    "text": ", once per round Save: each creature in a 10 meter cone makes a DC 23 Resistance (Body) save. Failure: 6d10 air damage and Deaf until the end of its next turn. Success: half damage, not deaf."
   },
   {
    "name": "Carry Off",
    "ap": 3,
    "oncePerRound": false,
    "dc": null,
    "save": null,
    "text": "Vespera flies up to 12 meters with a creature it is grappling, then drops it. The creature takes 4d6 bludgeoning damage and is Knocked Down."
   }
  ],
  "abilities": [
   {
    "name": "Echo Hunter",
    "isReaction": false,
    "text": "Darkness, Invisible and Blind mean nothing to Vespera within 20 meters. Snuffing the lights only hurts the party."
   },
   {
    "name": "Blood Frenzy",
    "isReaction": false,
    "text": "The first time Vespera drops below half Health (117), she becomes Hastened until the end of her next turn and her Rending Claws deal an extra 1d10."
   },
   {
    "name": "Leashed",
    "isReaction": false,
    "text": "While [[Dame Ysolde Carmine]] is within 30 meters, Vespera is immune to Charmed and Fearful and obeys Ysolde's commands."
   },
   {
    "name": "Feral",
    "isReaction": false,
    "text": "If Ysolde leaves or drops, the leash breaks. At the start of each of Vespera's turns, roll 1d6. On a 1 or 2 she attacks the nearest creature, party member or goblin corpse alike, and spends her whole turn feeding if it's a corpse."
   },
   {
    "name": "Holy Weakness",
    "isReaction": false,
    "text": "Holy damage hits her Health directly. A creature who deals holy damage to her stops her healing from Gorging Bite until the end of her next turn."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "Vespera was once a Dracul fledgling who drank too deep from a dying beast and never stopped changing. The Dracul keep her chained in the deep forest and loose her when they want a place emptied. Only a knight bound to her by blood can call her back.",
  "sprite": "assets/tokens/Vespera, Blood-Starved Monstrosity 8x.png"
 },
 {
  "id": "vespera-starving-vampire-tr-5-solo-boss",
  "name": "Vespera, Starving Vampire (TR 5, solo boss)",
  "tier": "elite",
  "tr": 5,
  "budget": 5,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 20,
  "ac": 20,
  "hp": 57,
  "hpDice": "5d10+30",
  "speeds": {
   "walk": 6
  },
  "senses": "Dark Sight",
  "languages": "Universal, Goblin",
  "stats": {
   "str": 23,
   "fin": 21,
   "fort": 12,
   "int": 8,
   "wits": 8,
   "cha": 13
  },
  "saves": {
   "mind": 2,
   "body": 4,
   "evasion": 8
  },
  "skills": {
   "Sneak": 9,
   "Intimidate": 9
  },
  "maxTurns": 2,
  "resistances": {
   "Necrotic": 10,
   "Cold": 5
  },
  "vulnerabilities": [
   "see Holy Weakness"
  ],
  "immunities": [],
  "condImmunities": [
   "Poisoned",
   "Charmed"
  ],
  "attacks": [
   {
    "name": "Claws",
    "ap": 3,
    "isSpell": false,
    "atkMod": 14,
    "dice": "1d8+9",
    "dmgType": "slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light",
     "Deadly I. . The attack and damage below include it"
    ],
    "magicBonus": 2,
    "magicTraits": [
     "Life Draining"
    ],
    "note": ""
   },
   {
    "name": "Draining Bite",
    "ap": 4,
    "isSpell": false,
    "atkMod": 12,
    "dice": "1d6+7",
    "dmgType": "piercing",
    "extra": [
     {
      "dice": "2d6",
      "type": "necrotic"
     }
    ],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Feed on the Fallen",
    "ap": 2,
    "oncePerRound": false,
    "dc": null,
    "save": null,
    "text": "Vespera drinks from a goblin corpse within 1 meter and regains 2d6 Health. Each corpse feeds her once."
   },
   {
    "name": "Dominate",
    "ap": 3,
    "oncePerRound": false,
    "dc": 19,
    "save": "Resistance (Mind)",
    "text": "One goblin within 10 meters makes a DC 19 Resistance (Mind) save or becomes Dominated by Vespera for 1 minute."
   }
  ],
  "abilities": [
   {
    "name": "Lights Out",
    "isReaction": false,
    "text": "When she arrives, every torch in the room snuffs out. Creatures without Dark Sight are in true darkness until someone relights one (2 AP)."
   },
   {
    "name": "Holy Weakness",
    "isReaction": false,
    "text": "Holy damage hits her Health directly (she's Evil) and stops Feed on the Fallen until the end of her next turn."
   },
   {
    "name": "Mist Retreat",
    "isReaction": false,
    "text": "At 10 Health or less, she turns to mist and flees through cracks. She returns in a later session, healed and angrier."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "Vespera was a minor noble's daughter, turned and abandoned by her maker in the wilds. Too weak to hunt people, she has lived on goblins for a week, and the hunger has made her bold. She speaks politely, apologizes before she bites, and remembers everyone who hurts her.",
  "sprite": null
 },
 {
  "id": "void-eyed-cockatrice",
  "name": "Void-Eyed Cockatrice",
  "tier": "minion",
  "tr": 2,
  "budget": 1,
  "size": "Small",
  "type": "Magical Beast",
  "alignment": "Neutral",
  "av": 0,
  "ac": 13,
  "hp": 6,
  "hpDice": null,
  "speeds": {
   "walk": 4,
   "fly": 6
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 9,
   "fin": 13,
   "fort": 9,
   "int": 9,
   "wits": 11,
   "cha": 9
  },
  "saves": {
   "mind": 2,
   "body": 1,
   "evasion": 3
  },
  "skills": {
   "Traverse (Fin)": 3,
   "Sense Environment": 2
  },
  "maxTurns": 1,
  "resistances": {
   "Earth": 5
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Calcifying Beak",
    "ap": 3,
    "isSpell": false,
    "atkMod": 4,
    "dice": "1d4+1",
    "dmgType": "Piercing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Stiffening Peck",
    "isReaction": false,
    "text": "Targets hit lose 1 m of movement until the end of their next turn."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Void-Eyed Cockatrice 8x.png"
 },
 {
  "id": "void-touched-black-pudding",
  "name": "Void-Touched Black Pudding",
  "tier": "elite",
  "tr": 9,
  "budget": 9,
  "size": "Large",
  "type": "Slime",
  "alignment": "Neutral",
  "av": 110,
  "ac": 28,
  "hp": 155,
  "hpDice": null,
  "speeds": {
   "walk": 5,
   "climb": 5
  },
  "senses": "Blindsight 20 m",
  "languages": "None",
  "stats": {
   "str": 30,
   "fin": 14,
   "fort": 30,
   "int": 14,
   "wits": 15,
   "cha": 14
  },
  "saves": {
   "mind": 7,
   "body": 15,
   "evasion": 7
  },
  "skills": {
   "Overpower": 12,
   "Endurance": 12,
   "Sneak": 4,
   "Traverse (Str)": 12,
   "Heavy Object Interaction": 12,
   "Intimidate (Str)": 12,
   "Sense Environment": 4,
   "Balance": 4,
   "Survival": 4
  },
  "maxTurns": 1,
  "resistances": {
   "Poison": 20,
   "Cold": 15,
   "Slashing": 15
  },
  "vulnerabilities": [
   "Water"
  ],
  "immunities": [],
  "condImmunities": [
   "Blind",
   "Deaf"
  ],
  "attacks": [
   {
    "name": "Corrosive Pseudopod",
    "ap": 3,
    "isSpell": false,
    "atkMod": 24,
    "dice": "1d12+15",
    "dmgType": "Poison",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 2,
    "traits": [
     "Reach II",
     "Cleave"
    ],
    "magicBonus": 4,
    "magicTraits": [
     "Corrosive",
     "Life Draining"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Dissolve Armor",
    "ap": 4,
    "oncePerRound": true,
    "dc": 25,
    "save": "Evasion",
    "text": "Splashes tarry acid in a 4 m radius; creatures take 3d10 Poison damage and become Corroding (save (DC 25 Evasion) for half and no Corroding)."
   }
  ],
  "abilities": [],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Void-Touched Black Pudding 8x.png"
 },
 {
  "id": "vordekai-the-manic",
  "name": "Vordekai the Manic",
  "tier": "solo",
  "tr": 15,
  "budget": 30,
  "size": "Medium",
  "type": "Fiend",
  "alignment": "Chaotic Evil",
  "av": 90,
  "ac": 34,
  "hp": 339,
  "hpDice": null,
  "speeds": {
   "walk": 8
  },
  "senses": "True Vision 30 m",
  "languages": "Bellsybabble, Universal, Elvish, Cryptic",
  "stats": {
   "str": 44,
   "fin": 24,
   "fort": 26,
   "int": 24,
   "wits": 37,
   "cha": 30
  },
  "saves": {
   "mind": 21,
   "body": 16,
   "evasion": 15
  },
  "skills": {
   "Intimidate (Str)": 23,
   "Sense Environment": 19,
   "Overpower": 23
  },
  "maxTurns": 2,
  "resistances": {
   "Holy": 10,
   "Cold": 10,
   "Fire": 10,
   "Air": 10
  },
  "vulnerabilities": [],
  "immunities": [
   "Unholy"
  ],
  "condImmunities": [
   "[[Charmed]]",
   "[[Fearful]]"
  ],
  "attacks": [
   {
    "name": "Twin Manic Blades",
    "ap": 3,
    "isSpell": false,
    "atkMod": 46,
    "dice": "2d8+28",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 1,
    "traits": [
     "Deadly II",
     "Cleave",
     "Reach I"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Unholy (+4d4 vs good-aligned creatures)",
     "Vorpal (ignores physical resistance)",
     "Accuracy III"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Frenzied Whirl",
    "ap": 4,
    "oncePerRound": true,
    "dc": 35,
    "save": "Evasion",
    "text": "Each creature within 3 meters makes a DC 35 Evasion save. Failure: 6d8 slashing damage and [[Bleeding]]. Success: half damage."
   },
   {
    "name": "Manic Laughter",
    "ap": 4,
    "oncePerRound": true,
    "dc": 28,
    "save": "Resistance (Mind)",
    "text": "Each enemy within 15 meters makes a DC 28 Resistance (Mind) save. Failure: 6d6 psychic damage and it spends its next 3 AP attacking the nearest creature. Success: half damage."
   },
   {
    "name": "Blink of Madness",
    "ap": 2,
    "oncePerRound": false,
    "dc": null,
    "save": null,
    "text": "Vordekai teleports up to 10 meters to a space it can see."
   }
  ],
  "abilities": [
   {
    "name": "Manic Frenzy",
    "isReaction": false,
    "text": "Each time Vordekai drops a creature to 0 Health, it regains 3 AP."
   },
   {
    "name": "Unbreakable Will",
    "isReaction": false,
    "text": "Once per round, when it fails a save, it succeeds instead."
   },
   {
    "name": "Second Phase",
    "isReaction": false,
    "text": "At half Health Vordekai laughs until it bleeds. Its attacks gain +2d8 slashing damage and its speed doubles."
   }
  ],
  "spells": null,
  "maneuvers": {
   "stamina": 74,
   "atk": 33,
   "dc": 35,
   "list": [
    "Whirlwind",
    "Ruthless",
    "Overhead Cleave"
   ]
  },
  "lore": "Lore: [[Cities/Koltul/Leadership/Vordekai the Manic|Vordekai the Manic]]",
  "sprite": "assets/tokens/Vordekai the Manic 8x.png"
 },
 {
  "id": "wailing-banshee",
  "name": "Wailing Banshee",
  "tier": "elite",
  "tr": 7,
  "budget": 7,
  "size": "Medium",
  "type": "Undead",
  "alignment": "Neutral Evil",
  "av": 30,
  "ac": 23,
  "hp": 87,
  "hpDice": null,
  "speeds": {
   "walk": 7,
   "fly": 7
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 12,
   "fin": 22,
   "fort": 14,
   "int": 12,
   "wits": 14,
   "cha": 25
  },
  "saves": {
   "mind": 6,
   "body": 6,
   "evasion": 10
  },
  "skills": {
   "Intimidate (Cha)": 9,
   "Sense Environment": 4,
   "Knowledge (History)": 3,
   "Sneak": 8,
   "Deception": 9,
   "Intuition": 4,
   "Traverse (Fin)": 8
  },
  "maxTurns": 1,
  "resistances": {
   "Slashing": 10,
   "Cold": 15
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [
   "Poison",
   "Pinned"
  ],
  "attacks": [
   {
    "name": "Wither Touch",
    "ap": 3,
    "isSpell": false,
    "atkMod": 17,
    "dice": "1d8+10",
    "dmgType": "Necrotic",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 1,
    "traits": [
     "Light",
     "Reach I"
    ],
    "magicBonus": 3,
    "magicTraits": [
     "Chilling"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Death Wail",
    "ap": 4,
    "oncePerRound": true,
    "dc": 21,
    "save": "Resistance (Mind)",
    "text": "Screams in a 6 m radius; living creatures take 3d8 Psychic damage and become Fearful (save (DC 21 Resistance (Mind)) for half and no Fearful)."
   }
  ],
  "abilities": [],
  "spells": {
   "mana": 39,
   "atk": 15,
   "dc": 21,
   "list": []
  },
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Wailing Banshee 8x.png"
 },
 {
  "id": "wasteland-chain-reaver",
  "name": "Wasteland Chain-Reaver",
  "tier": "minion",
  "tr": 4,
  "budget": 2,
  "size": "Medium",
  "type": "Humanoid",
  "alignment": "Neutral Evil",
  "av": 30,
  "ac": 16,
  "hp": 21,
  "hpDice": null,
  "speeds": {
   "walk": 6
  },
  "senses": "Normal Vision",
  "languages": "Universal",
  "stats": {
   "str": 17,
   "fin": 10,
   "fort": 15,
   "int": 9,
   "wits": 10,
   "cha": 9
  },
  "saves": {
   "mind": 3,
   "body": 5,
   "evasion": 3
  },
  "skills": {
   "Overpower": 5,
   "Intimidate (Str)": 5,
   "Endurance": 4,
   "Survival": 2
  },
  "maxTurns": 1,
  "resistances": {
   "Fire": 5
  },
  "vulnerabilities": [],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Hook Sword",
    "ap": 3,
    "isSpell": false,
    "atkMod": 8,
    "dice": "1d4+2",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Defensive",
     "Secured",
     "Hooked",
     "Skilled"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Drag Hook",
    "isReaction": false,
    "text": "Pulls a hit target 1 m closer on a successful attack."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Wasteland Chain-Reaver 8x.png"
 },
 {
  "id": "weeping-paper-yokai",
  "name": "Weeping Paper-Yokai",
  "tier": "minion",
  "tr": 4,
  "budget": 2,
  "size": "Medium",
  "type": "Spirit",
  "alignment": "Chaotic Neutral",
  "av": 10,
  "ac": 17,
  "hp": 18,
  "hpDice": null,
  "speeds": {
   "walk": 6,
   "fly": 6
  },
  "senses": "Normal Vision",
  "languages": "Sylvan, Universal",
  "stats": {
   "str": 10,
   "fin": 17,
   "fort": 10,
   "int": 9,
   "wits": 15,
   "cha": 9
  },
  "saves": {
   "mind": 5,
   "body": 3,
   "evasion": 6
  },
  "skills": {
   "Sneak": 5,
   "Traverse (Fin)": 5,
   "Knowledge (Spiritual)": 1,
   "Sleight of Hand": 5
  },
  "maxTurns": 1,
  "resistances": {
   "Bludgeoning": 15
  },
  "vulnerabilities": [
   "Fire"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "Razor Origami",
    "ap": 3,
    "isSpell": false,
    "atkMod": 8,
    "dice": "1d6+2",
    "dmgType": "Slashing",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 0,
    "traits": [
     "Light"
    ],
    "magicBonus": 0,
    "magicTraits": [],
    "note": ""
   }
  ],
  "actions": [],
  "abilities": [
   {
    "name": "Paper Thin",
    "isReaction": false,
    "text": "Can squeeze through cracks as narrow as 1 cm without slowing."
   }
  ],
  "spells": null,
  "maneuvers": null,
  "lore": "",
  "sprite": "assets/tokens/Weeping Paper-Yokai 8x.png"
 },
 {
  "id": "worldroot-ancient",
  "name": "Worldroot Ancient",
  "tier": "solo",
  "tr": 14,
  "budget": 28,
  "size": "Giant",
  "type": "Plant",
  "alignment": "Neutral",
  "av": 170,
  "ac": 40,
  "hp": 311,
  "hpDice": null,
  "speeds": {
   "walk": 5
  },
  "senses": "Normal Vision",
  "languages": "None",
  "stats": {
   "str": 29,
   "fin": 21,
   "fort": 43,
   "int": 21,
   "wits": 49,
   "cha": 21
  },
  "saves": {
   "mind": 27,
   "body": 24,
   "evasion": 13
  },
  "skills": {
   "Knowledge (Nature)": 7,
   "Knowledge (History)": 7,
   "Endurance": 18,
   "Overpower": 11,
   "Sense Environment": 21,
   "Intuition": 21,
   "Heavy Object Interaction": 11,
   "Persuasion": 7,
   "Survival": 21,
   "Teamwork": 7,
   "Balance": 7,
   "Traverse (Str)": 11,
   "Knowledge (Spiritual)": 7,
   "Knowledge (Divine)": 7
  },
  "maxTurns": 2,
  "resistances": {
   "Earth": 25,
   "Bludgeoning": 15,
   "Cold": 10
  },
  "vulnerabilities": [
   "Fire"
  ],
  "immunities": [],
  "condImmunities": [],
  "attacks": [
   {
    "name": "World-Bough Slam",
    "ap": 3,
    "isSpell": false,
    "atkMod": 34,
    "dice": "2d12+20",
    "dmgType": "Bludgeoning",
    "extra": [],
    "range": 1,
    "ranged": false,
    "reach": 3,
    "traits": [
     "Reach III",
     "Cleave",
     "Heavy"
    ],
    "magicBonus": 10,
    "magicTraits": [
     "Harmony",
     "Forceful",
     "Shattering",
     "Enchanted II"
    ],
    "note": ""
   }
  ],
  "actions": [
   {
    "name": "Forest Awakening",
    "ap": 4,
    "oncePerRound": true,
    "dc": 37,
    "save": "Evasion",
    "text": "Roots erupt in a 7 m radius; enemies take 5d10 Earth damage and are Pinned (save (DC 37 Evasion) for half and no Pinned)."
   },
   {
    "name": "Sap of Renewal",
    "ap": 2,
    "oncePerRound": true,
    "dc": null,
    "save": null,
    "text": "Restores 20 Health to itself and each Plant ally within 10 m."
   }
  ],
  "abilities": [
   {
    "name": "Heart of the Forest",
    "isReaction": false,
    "text": "Plants within 1 kilometer obey the Ancient. All terrain within 20 meters of it is difficult terrain for its enemies."
   },
   {
    "name": "Endless Growth",
    "isReaction": false,
    "text": "The Ancient regains 20 Health at the start of each of its turns while it stands on living soil."
   },
   {
    "name": "Second Phase",
    "isReaction": false,
    "text": "At half Health the Ancient tears free of the earth. It loses Endless Growth, gains 6 meters of speed and its slam deals +3d8 damage."
   },
   {
    "name": "Sap Shield",
    "isReaction": true,
    "text": "When an ally within 15 meters takes damage, the Ancient grants it temporary Health equal to its Wits modifier."
   }
  ],
  "spells": {
   "mana": 77,
   "atk": 34,
   "dc": 37,
   "list": [
    "Minor: Verdant Pulse",
    "Thorn Snare",
    "Find Plants",
    "Adept: Envelop",
    "Binding Vines",
    "Pollen Daze",
    "Major: Heartwood Sanctum",
    "Rebirth",
    "Grand: World Tree",
    "Worldroot March"
   ]
  },
  "maneuvers": null,
  "lore": "Every forest in Sol Inos grew from the roots of the Worldroot Ancients. Druids say that when the last one dies, the forests will follow.",
  "sprite": "assets/tokens/Worldroot Ancient 8x.png"
 }
];
