# Elation Data Contract

This document records the current data shape used by the Vanilla JavaScript
application and defines a small, conceptual direction for Elation 1.0 data
types. It is documentation only: it does not change runtime code, persistence,
or gameplay rules.

Status labels used below:

- **CURRENT** — implemented and used by the application today.
- **FUTURE** — a planned TypeScript/Elation 1.0 concept, not implemented yet.

## 1. Current Character Model

### CURRENT: `Character`

`Character` is a domain class in `src/ts/classes/character.ts`. It composes a
`Weapon`, `Armor`, and `Pet`. Its constructor receives the fields below except
for `avatar`.

| Field | Expected type | Required in current creation | Source | Saved in `localStorage` |
| --- | --- | --- | --- | --- |
| `name` | `string` | Yes | Trimmed character-name input | Yes |
| `characterClass` | `string` | Yes | Character-class select | Yes |
| `attack` | `number` | Yes | Generated character stats | Yes |
| `defense` | `number` | Yes | Generated character stats | Yes |
| `magic` | `number` | Yes | Generated character stats | Yes |
| `gold` | `number` | Yes | Generated character stats (`100` today) | Yes |
| `avatar` | `string` URL | Yes for newly created characters; optional when loading older valid saves | Generated DiceBear URL or the current placeholder image | Yes when present |
| `weapon` | `Weapon` instance at runtime / weapon-shaped object after load | Yes | Weapon form value plus generated weapon stats | Yes |
| `armor` | `Armor` instance at runtime / armor-shaped object after load | Yes | Armor form values plus generated armor stats | Yes |
| `pet` | `Pet` instance at runtime / pet-shaped object after load | Yes | Pet form values plus generated pet stats | Yes |

`avatar` is currently assigned after construction in `basic.js`
(`character.avatar = characterAvatar.src`). It is a public property on the
created instance, not a private field or getter. The TypeScript `Character`
contract now declares it as optional without initializing a runtime property,
preserving this behavior.

Current generated class values are `Warrior`, `Mage`, `Archer`, and `Assassin`.
The storage validator requires a string but does not currently restrict saved
classes to that list, preserving compatibility with valid existing records.

## 2. Equipment Contracts

### CURRENT: `Weapon`

| Field | Expected type | Source | Saved |
| --- | --- | --- | --- |
| `type` | `string` | Weapon type select | Yes |
| `damage` | `number` | `generateWeaponStats()` | Yes |
| `durability` | `number` | `generateWeaponStats()` | Yes |
| `enchantment` | `string` | `generateWeaponStats()` from `data/enchantments.ts` | Yes |
| `rarity` | `string` | `generateWeaponStats()` from `data/rarities.ts` | Yes |

### CURRENT: `Armor`

| Field | Expected type | Source | Saved |
| --- | --- | --- | --- |
| `type` | `string` | Armor type select | Yes |
| `material` | `string` | Armor material select | Yes |
| `defense` | `number` | `generateArmorStats()` | Yes |
| `durability` | `number` | `generateArmorStats()` | Yes |
| `enchantment` | `string` | `generateArmorStats()` from `data/enchantments.ts` | Yes |
| `rarity` | `string` | `generateArmorStats()` from `data/rarities.ts` | Yes |

### CURRENT: `Pet`

| Field | Expected type | Source | Saved |
| --- | --- | --- | --- |
| `name` | `string` | Trimmed pet-name input | Yes |
| `species` | `string` | Pet species select | Yes |
| `buff` | `string` | `generatePetStats()` from `data/buffs.ts` | Yes |
| `rarity` | `string` | `generatePetStats()` from `data/rarities.ts` | Yes |
| `attack` | `number` | `generatePetStats()` | Yes |

No additional equipment fields are part of the current contract.

## 3. Current Stored Character

### CURRENT: `StoredCharacter` shape in practice

The `characters` `localStorage` key contains a JSON array. Before saving,
`serializeCharacter()` in `src/ts/utils/storage.ts` produces plain objects with
this shape:

```js
{
  name: string,
  characterClass: string,
  attack: number,
  defense: number,
  magic: number,
  gold: number,
  avatar: string, // may be absent in an older compatible record
  weapon: {
    type: string,
    damage: number,
    durability: number,
    enchantment: string,
    rarity: string,
  },
  armor: {
    type: string,
    material: string,
    defense: number,
    durability: number,
    enchantment: string,
    rarity: string,
  },
  pet: {
    name: string,
    species: string,
    buff: string,
    rarity: string,
    attack: number,
  },
}
```

`JSON.parse()` does **not** restore `Character`, `Weapon`, `Armor`, or `Pet`
instances. Loaded records are plain objects and current rendering reads their
properties directly. `loadCharacters()` rejects malformed JSON, non-array
values, and records that lack the required current structure.

The current storage contract must remain backward compatible. In particular,
the key remains `characters`, and records matching the existing valid shape
must continue to load.

## 4. Future Data Types

Phases 3 and 4 implement the current types marked below in
`src/ts/types/domain.ts`. The remaining entries are **FUTURE** conceptual types
for later Elation 1.0 work.

| Future type | Purpose and approximate data | Model status |
| --- | --- | --- |
| `CharacterClass` | A union of the four current class names. | Current, implemented TypeScript type |
| `Race` | A selected race such as Human, Elf, Dwarf, Orc, or Ogre, including only data needed by the future creator/domain. | Future |
| `Rarity` | A union of the existing rarity names. | Current, implemented TypeScript type |
| `Enchantment` | A union of the existing enchantment names. | Current, implemented TypeScript type |
| `BaseStats` | Numeric base character stats, initially attack, defense, magic, and gold. | Current fields, future grouping |
| `StatModifier` | A small representation of a source and one or more stat changes. | Future |
| `FinalStats` | The calculated stats after modifiers are applied. | Future |
| `Appearance` | Selected supported appearance options, such as gender, hair, body, face, racial traits, clothing, pants, and shoes. | Future |
| `WeaponData` | Plain persisted weapon data matching the current five weapon fields. | Current, implemented TypeScript interface |
| `ArmorData` | Plain persisted armor data matching the current six armor fields. | Current, implemented TypeScript interface |
| `PetData` | Plain persisted pet data matching the current five pet fields. | Current, implemented TypeScript interface |
| `CharacterDraft` | Temporary creator values while the user moves through creation steps. | Future |
| `StoredCharacter` | Plain, serializable final character data used by local storage and, later, an API boundary. | Current, implemented TypeScript interface |

The remaining types should be introduced gradually when the corresponding
domain/data work is explicitly started. They should not force a new game system
or change current balance values.

## 5. Character Draft vs Stored Character

### FUTURE: `CharacterDraft`

`CharacterDraft` is temporary creator state. It may be incomplete while a user
is choosing values. It will eventually contain the selected class, avatar,
generated preview stats, draft equipment choices, and later Race and
Appearance selections. It should not be treated as a valid completed character
or persisted automatically.

Today, this draft state is spread across form controls in `basic.js` and the
module-scoped `weaponStats`, `armorStats`, and `petStats` values. This document
does not change that implementation.

### CURRENT/FUTURE: `StoredCharacter`

`StoredCharacter` is the complete, serializable result of character creation.
Today it is the plain-object shape written by `serializeCharacter()`. In the
future it should stay independent from UI state and remain suitable for local
storage or a future API. A stored character must contain the complete current
character, weapon, armor, and pet structure; it must not depend on DOM values
or class-instance prototypes.

## 6. Stats Model

### FUTURE direction

The planned calculation direction is:

```text
BaseStats + StatModifier[] = FinalStats
```

- `BaseStats` holds the character's starting numeric values.
- `StatModifier` represents an effect from a future Race, Class synergy,
  equipment, buff/debuff, or D20 result.
- `FinalStats` is the result displayed or used after applying the modifiers.

No calculation, modifier format, ordering rule, or balance number is defined
at this stage. The purpose is to avoid future systems directly overwriting
unrelated stat fields throughout the UI.

## 7. Backward Compatibility

- The `localStorage` key remains exactly `characters`.
- Existing valid saves with the current nested weapon, armor, and pet fields
  must continue to load.
- Older otherwise-valid saves may omit `avatar`; rendering uses a fallback.
- The current save structure receives no `version` field in this phase.
- When a future change genuinely alters the persisted structure, introduce an
  explicit version and a compatibility/migration plan at that time.

## 8. Data Ownership

| Area | Owns |
| --- | --- |
| Domain/game logic | `Character`, `Weapon`, `Armor`, `Pet`, generated statistics, and the data values that describe gameplay entities. |
| Creator draft state | In-progress form selections and generated values before successful completion. Currently this lives in DOM controls and `basic.js` module variables. |
| Stored character | The serializable plain-object result handled by `storage.ts` under the `characters` key. |
| UI-only state | Current creator step, visible modal state, preview rendering, button state, and DOM element references. |

This ownership description is a guide for gradual future work. It does not add
new runtime layers now.

## 9. Open Questions for Later TypeScript Work

1. **Avatar ownership:** should `avatar` become an explicit `Character` field
   in the future domain model, or remain a property of serializable character
   data outside the class? The migration should make one choice explicitly
   while preserving existing saves.
2. **Stats meaning:** current `attack`, `defense`, `magic`, and `gold` are the
   generated values displayed and stored today. Before implementing modifiers,
   decide whether `gold` belongs in `BaseStats` or in a separate resource model.
3. **Allowed-value policy:** current loading validates primitive shapes but does
   not restrict saved rarity, enchantment, class, or species strings to known
   lists. TypeScript can make current generated values explicit later, but any
   stricter load policy needs a compatibility decision first.

No other contract decision is required before beginning a minimal TypeScript
foundation. Race, Appearance, D20, and other future systems remain out of
scope until separately requested.
