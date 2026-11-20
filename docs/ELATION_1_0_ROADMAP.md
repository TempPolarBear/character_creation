# Elation 1.0 — Roadmap

## Purpose of the Document

This document describes the development plan for **Elation 1.0** — the first full version of the project.

Elation started as a small Character Creator built with JavaScript, but is gradually evolving into the foundation of a future fantasy RPG.

Core development principles:

- do not rewrite the project unnecessarily;
- do not change the architecture without a reason;
- preserve already working functionality;
- separate technical changes from new game features;
- implement large changes through small independent stages;
- test the project after every important step.

---

# 1. Current Project State

Elation currently has a basic Character Creator.

Main entities:

- Character
- Weapon
- Armor
- Pet

The current structure uses:

- JavaScript;
- ES Modules;
- DOM API;
- Bootstrap;
- Vite;
- LocalStorage;
- classes;
- OOP;
- composition;
- generators;
- separate utility modules;
- separate data arrays.

Character uses composition and contains:

Character
├── Weapon
├── Armor
└── Pet

---

# 2. Technical Foundation

## Project Audit

- analyze the current architecture;
- check the file structure;
- check dependencies between modules;
- find duplicated logic;
- verify existing functionality;
- identify potential problems before scaling the project.

## Architecture

- preserve the current architecture;
- gradually scale the architecture;
- separate data / classes / utils / UI;
- prepare the structure for the future RPG;
- prepare for future TypeScript usage;
- prepare for future React usage;
- prepare the backend structure.

## Entry Point

- check the current entry point;
- gradually migrate to `main.js`;
- remove duplication between entry points;
- connect only one main entry point;
- verify that handlers are initialized only once.

## DOM and Events

- optimize DOM operations;
- check Event Listeners;
- avoid duplicated handlers;
- centralize UI logic where necessary.

## LocalStorage

- save characters;
- load characters;
- serialize data;
- deserialize data;
- validate stored data structure;
- maintain compatibility with future Character expansion.

## Validation

- validate character name;
- validate Race;
- validate Class;
- validate Appearance;
- validate Weapon;
- validate Armor;
- validate Pet;
- validate invalid data;
- protect against corrupted LocalStorage data.

## Security

- check `innerHTML`;
- safely render user data;
- protect against XSS;
- validate LocalStorage data;
- prepare secure backend API integration;
- do not store API keys in the frontend.

---

# 3. Character Creator

## Main Creation Flow

Race
→ Class
→ Appearance
→ Weapon
→ Armor
→ Pet
→ Final Character

## Character

- name;
- Race;
- Class;
- Appearance;
- Weapon;
- Armor;
- Pet;
- Stats;
- Buffs;
- Debuffs;
- Resistances;
- Weaknesses;
- Traits.

---

# 4. Race System

## Main Races

- Human
- Elf
- Dwarf
- Orc
- Ogre

## Race Properties

- base bonuses;
- base debuffs;
- characteristics;
- racial abilities;
- racial Traits;
- Resistances;
- Weaknesses;
- visual features;
- influence on future Story Mode;
- influence on NPC Relations;
- influence on Economy.

## Race Relations

- relationships between races;
- base attitude;
- relationship scale from -100 to +100;
- Hostile;
- Unfriendly;
- Neutral;
- Friendly;
- Allied.

## Relationship Effects

- NPC attitude;
- access to merchants;
- prices;
- item availability;
- possibility of refusing trade;
- future Reputation System.

---

# 5. Class System

## Main Classes

- Warrior
- Mage
- Archer
- Assassin

## Class Properties

- base bonuses;
- base debuffs;
- Class Traits;
- Class Abilities;
- influence on Stats;
- influence on Weapon;
- influence on Armor;
- influence on the future progression system.

## Race + Class

- independent Race and Class selection;
- no strict restrictions;
- Race/Class Synergy;
- additional Buffs;
- additional Debuffs;
- unique combinations.

---

# 6. Appearance System

## Main Parameters

- Gender;
- Body;
- Face;
- Hair;
- Racial Features;
- Clothing;
- Pants;
- Shoes.

## Racial Visual Features

- ear shape;
- horns;
- skin;
- eyes;
- other racial characteristics.

## Character Preview

- permanent Character Preview;
- update Preview when parameters change;
- Race affects appearance;
- Class affects visual styling;
- Pet is displayed together with the Character.

---

# 7. Weapon System

## Weapon

- weapon type;
- characteristics;
- material;
- rarity;
- Enchantments;
- Buffs;
- Debuffs;
- random generation.

## Materials

- Iron;
- Mithril;
- Infernium;
- Froststeel;
- Darksteel.

## Material Effects

- Attack;
- Defense;
- Magic;
- Speed;
- Resistances;
- Weaknesses;
- Elemental Effects.

---

# 8. Armor System

## Armor

- armor type;
- characteristics;
- material;
- rarity;
- Enchantments;
- Buffs;
- Debuffs;
- random generation.

## Armor Effects

- Defense;
- Speed;
- Resistances;
- Weaknesses;
- additional Traits.

---

# 9. Pet System

## Pet

- Pet type;
- appearance;
- properties;
- rarity;
- Buffs;
- Debuffs;
- visual integration with Character.

## Future Development

- Pet level;
- Stats;
- Abilities;
- Mood;
- Relationship;
- Pet progression;
- Pet participation in battles.

---

# 10. Character Stats

## Main Characteristics

- Attack;
- Defense;
- Magic;
- Gold;
- Speed.

## Additional Systems

- Resistances;
- Weaknesses;
- Traits;
- Elemental Effects.

## Final Stat Calculation

Race
→ Class
→ Weapon
→ Armor
→ Pet
→ Buffs/Debuffs
→ Final Stats

---

# 11. Buff / Debuff System

## Buffs

- Attack;
- Defense;
- Magic;
- Speed;
- Gold;
- Resistances;
- Elemental Bonuses.

## Debuffs

- reduced Attack;
- reduced Defense;
- reduced Magic;
- reduced Speed;
- Weaknesses;
- negative Traits.

## Buff/Debuff Sources

- Race;
- Class;
- Weapon;
- Armor;
- Pet;
- Materials;
- Enchantments;
- Race/Class Synergy;
- D20.

---

# 12. Random Generation

## Random Stats

- random stat generation;
- different value ranges;
- Race dependency;
- Class dependency;
- Equipment dependency.

## Random Items

- random Weapon;
- random Armor;
- random Pet;
- random Material;
- random Rarity;
- random Enchantments;
- random Buffs;
- random Debuffs.

## Rarity

- Common;
- Rare;
- Epic;
- Legendary;
- Mythic.

---

# 13. D20 System

## Final Roll

- one final roll after character creation;
- result from 1 to 20;
- no reroll.

## Results

- 1–10 — no additional effect;
- 11–14 — Minor Bonus;
- 15–19 — Major Bonus;
- 20 — Critical Success.

## D20 Effects

- modify Stats;
- add a Buff;
- reduce a Debuff;
- increase Gold;
- change Rarity;
- add an Effect;
- special result on Critical Success.

## Future Usage

- world events;
- dialogues;
- ability checks;
- battles;
- random events;
- Story Mode.

---

# 14. Final Character Screen

## Character Profile

- name;
- Race;
- Class;
- full Character Preview;
- Pet Preview;
- Final Stats;
- Buffs;
- Debuffs;
- Resistances;
- Weaknesses.

## Item Cards

- Weapon Card;
- Armor Card;
- Pet Card.

## Final Result

- final Character statistics;
- D20 result;
- final Buffs/Debuffs;
- final Equipment;
- ability to save the Character.

---

# 15. Save System

## Character Storage

- Save Character;
- Load Character;
- Character List;
- Character Details;
- Delete Character.

## Character Data

- Character;
- Race;
- Class;
- Appearance;
- Weapon;
- Armor;
- Pet;
- Stats;
- Buffs;
- Debuffs;
- D20 Result.

## Future Account System

- authentication;
- character synchronization;
- character storage in a database.

---

# 16. Authentication

## Login Methods

- Telegram;
- Google;
- Email + Password.

## Future Login Methods

- Apple;
- Facebook.

## Account System

- Registration;
- Login;
- Logout;
- User Profile;
- Character Storage;
- Cloud Save.

## Email Policy

- block specific unwanted email providers;
- validate the domain on the backend;
- allow the provider list to be expanded.

---

# 17. Localization

## Languages

- English;
- Ukrainian.

## Localization System

- Language Switcher;
- UI translations;
- Game Data translations;
- Race translations;
- Class translations;
- Weapon translations;
- Armor translations;
- Pet translations;
- Error messages;
- save the selected language.

---

# 18. Themes

## Light Theme

- fantasy parchment style;
- light theme;
- gold and brown elements;
- fantasy-book style.

## Dark Theme

- dark fantasy style;
- blue and purple shades;
- magic glow;
- night fantasy style.

## Theme System

- Theme Switcher;
- save the selected theme;
- adapt all main UI components.

---

# 19. UI / UX

## Welcome Screen

- Elation Logo;
- Start;
- Continue;
- Saved Characters;
- Settings.

## Character Creation

- Race;
- Class;
- Appearance;
- Weapon;
- Armor;
- Pet;
- Finish.

## Navigation

- Previous;
- Next;
- Randomize;
- Finish.

## Character Preview

- permanent Preview;
- update Preview without page reload;
- display Pet.

## Responsive Design

- Desktop;
- Tablet;
- Mobile.

---

# 20. Visual System

## Assets

- Characters;
- Races;
- Weapons;
- Armor;
- Pets;
- Backgrounds;
- Icons;
- UI Elements.

## Visual Effects

- Animations;
- Transitions;
- Hover Effects;
- Magic Effects;
- Rarity Effects;
- D20 Animation.

## Audio

- UI Sounds;
- Character Creation Sounds;
- D20 Roll Sound;
- Success Sounds;
- Error Sounds;
- Audio Controls.

## Asset Management

- image optimization;
- audio optimization;
- license verification;
- assets structure;
- Lazy Loading where necessary.

---

# 21. Developer Tools

## Error Logging

- JavaScript Errors;
- Runtime Errors;
- API Errors;
- critical errors;
- error context.

## Telegram Notifications

- automatic notification about critical errors;
- error message;
- error type;
- page;
- time;
- browser information;
- stack trace.

## AI Error Analysis

- send error to backend;
- AI error analysis;
- identify possible cause;
- identify problematic location;
- recommendations for fixing the issue;
- send analysis result to Telegram.

## AI Security

- OpenAI API only through the backend;
- API keys are not stored in the frontend;
- API request control;
- access restrictions.

---

# 22. AI Assistant

## Elation AI Guide

- separate AI module;
- user assistance;
- Race explanations;
- Class explanations;
- Weapon explanations;
- Armor explanations;
- Pet explanations;
- Stats explanations;
- Buff/Debuff explanations;
- Character Build recommendations.

## Character Context

- Race;
- Class;
- Appearance;
- Weapon;
- Armor;
- Pet;
- Stats;
- Buffs;
- Debuffs.

## Future Development

- AI NPC;
- AI Dialogues;
- AI Story;
- AI Quest System;
- AI World Interaction.

---

# 23. Testing

## Unit Tests

- Classes;
- Utils;
- Generators;
- Stats;
- Buffs;
- Debuffs;
- Rarity;
- D20;
- Random Generation.

## Integration Tests

- Character Creation;
- Race + Class;
- Equipment;
- Save/Load;
- Final Character;
- Localization;
- Theme.

## Manual QA

- Desktop;
- Tablet;
- Mobile;
- different browsers;
- different screen sizes.

---

# 24. Optimization

## JavaScript

- logic optimization;
- reduce duplication;
- generator optimization;
- handler optimization.

## DOM

- minimize DOM operations;
- optimize rendering;
- avoid unnecessary re-renders.

## Assets

- image optimization;
- audio optimization;
- Lazy Loading;
- caching.

## Build

- Vite;
- Production Build;
- Bundle Optimization;
- Bundle Size check.

## Performance

- Loading Speed;
- Runtime Performance;
- Memory Usage;
- Responsive Performance.

---

# 25. Documentation

## README

- README English;
- README Ukrainian.

## Project Documentation

- Project Structure;
- Architecture;
- OOP;
- Character System;
- Race System;
- Class System;
- Equipment;
- D20 System;
- Save System;
- Localization;
- Development Notes.

## Roadmap

- Elation 1.0;
- Elation 1.5;
- Elation 2.0;
- Elation 3.0;
- Elation 4.0;
- Elation 5.0;
- Elation 6.0.

---

# 26. Release

## Final Check

- Character Creation;
- Race;
- Class;
- Appearance;
- Weapon;
- Armor;
- Pet;
- Stats;
- Buffs;
- Debuffs;
- D20;
- Final Character;
- Save/Load;
- Localization;
- Themes;
- Responsive Design.

## Technical Check

- Tests;
- Security;
- Performance;
- Assets;
- Build;
- Browser Compatibility.

## Release

- Production Build;
- Final Bug Fixes;
- Documentation;
- Elation 1.0 Release.

---

# Elation 1.0 Result

Character Creator
→ Race
→ Class
→ Appearance
→ Weapon
→ Armor
→ Pet
→ Stats
→ Buffs/Debuffs
→ D20
→ Final Character
→ Save Character

Elation 1.0 = a full Character Creator and the technical foundation for the future Fantasy RPG.