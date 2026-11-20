import type { StoredCharacter } from "../types/domain";

const STORAGE_KEY = "characters";

function isRecord(value: unknown): value is Record<string, unknown> {
    return value !== null && typeof value === "object" && !Array.isArray(value);
}

function validateStoredCharacter(value: unknown): value is StoredCharacter {
    if (!isRecord(value)) {
        return false;
    }

    const weapon = value.weapon;
    const armor = value.armor;
    const pet = value.pet;

    return (
        typeof value.name === "string" &&
        typeof value.characterClass === "string" &&
        typeof value.attack === "number" &&
        typeof value.defense === "number" &&
        typeof value.magic === "number" &&
        typeof value.gold === "number" &&
        (!("avatar" in value) || typeof value.avatar === "string") &&
        isRecord(weapon) &&
        typeof weapon.type === "string" &&
        typeof weapon.damage === "number" &&
        typeof weapon.durability === "number" &&
        typeof weapon.enchantment === "string" &&
        typeof weapon.rarity === "string" &&
        isRecord(armor) &&
        typeof armor.type === "string" &&
        typeof armor.material === "string" &&
        typeof armor.defense === "number" &&
        typeof armor.durability === "number" &&
        typeof armor.enchantment === "string" &&
        typeof armor.rarity === "string" &&
        isRecord(pet) &&
        typeof pet.name === "string" &&
        typeof pet.species === "string" &&
        typeof pet.buff === "string" &&
        typeof pet.rarity === "string" &&
        typeof pet.attack === "number"
    );
}

function serializeCharacter(character: StoredCharacter): StoredCharacter {
    return {
        name: character.name,
        characterClass: character.characterClass,
        attack: character.attack,
        defense: character.defense,
        magic: character.magic,
        gold: character.gold,
        avatar: character.avatar,
        weapon: {
            type: character.weapon.type,
            damage: character.weapon.damage,
            durability: character.weapon.durability,
            enchantment: character.weapon.enchantment,
            rarity: character.weapon.rarity,
        },
        armor: {
            type: character.armor.type,
            material: character.armor.material,
            defense: character.armor.defense,
            durability: character.armor.durability,
            enchantment: character.armor.enchantment,
            rarity: character.armor.rarity,
        },
        pet: {
            name: character.pet.name,
            species: character.pet.species,
            buff: character.pet.buff,
            rarity: character.pet.rarity,
            attack: character.pet.attack,
        },
    };
}

function saveCharacters(characters: readonly StoredCharacter[]): boolean {
    try {
        const charactersToSave = characters.map(serializeCharacter);

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(charactersToSave)
        );

        return true;
    } catch (error) {
        console.error("Cannot save characters:", error);
        return false;
    }
}

function loadCharacters(): StoredCharacter[] {
    let savedCharacters: string | null;

    try {
        savedCharacters = localStorage.getItem(STORAGE_KEY);
    } catch (error) {
        console.error("Cannot read characters:", error);
        return [];
    }

    if (!savedCharacters) {
        return [];
    }

    try {
        const parsedCharacters: unknown = JSON.parse(savedCharacters);

        if (!Array.isArray(parsedCharacters)) {
            return [];
        }

        return parsedCharacters.filter(validateStoredCharacter);
    } catch (error) {
        console.error("Cannot load characters:", error);
        return [];
    }
}

export {
    loadCharacters,
    saveCharacters,
    validateStoredCharacter,
};
