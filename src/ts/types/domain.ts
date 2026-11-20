export type CharacterClass =
    | "Warrior"
    | "Mage"
    | "Archer"
    | "Assassin";

export type Rarity =
    | "Common"
    | "Uncommon"
    | "Rare"
    | "Epic"
    | "Legendary"
    | "Mythical";

export type Enchantment =
    | "None"
    | "Fire"
    | "Ice"
    | "Lightning"
    | "Poison"
    | "Holy"
    | "Darkness";

export interface WeaponData {
    type: string;
    damage: number;
    durability: number;
    enchantment: Enchantment;
    rarity: Rarity;
}

export interface ArmorData {
    type: string;
    material: string;
    defense: number;
    durability: number;
    enchantment: Enchantment;
    rarity: Rarity;
}

export interface PetData {
    name: string;
    species: string;
    buff: string;
    rarity: Rarity;
    attack: number;
}

export type StoredWeaponData = Omit<
    WeaponData,
    "enchantment" | "rarity"
> & {
    enchantment: string;
    rarity: string;
};

export type StoredArmorData = Omit<
    ArmorData,
    "enchantment" | "rarity"
> & {
    enchantment: string;
    rarity: string;
};

export type StoredPetData = Omit<PetData, "rarity"> & {
    rarity: string;
};

export interface StoredCharacter {
    name: string;
    characterClass: string;
    attack: number;
    defense: number;
    magic: number;
    gold: number;
    avatar?: string;
    weapon: StoredWeaponData;
    armor: StoredArmorData;
    pet: StoredPetData;
}
