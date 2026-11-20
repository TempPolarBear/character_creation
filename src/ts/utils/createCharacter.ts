import Armor from "../classes/armor";
import Character from "../classes/character";
import Pet from "../classes/pet";
import Weapon from "../classes/weapon";
import type {
    ArmorData,
    PetData,
    WeaponData,
} from "../types/domain";

type CharacterCreationData = {
    name: string;
    characterClass: Character["characterClass"];
    attack: number;
    defense: number;
    magic: number;
    gold: number;
    avatar: string;
    weapon: WeaponData;
    armor: ArmorData;
    pet: PetData;
};

function createCharacter(data: CharacterCreationData): Character {
    const weapon = new Weapon(
        data.weapon.type,
        data.weapon.damage,
        data.weapon.durability,
        data.weapon.enchantment,
        data.weapon.rarity
    );
    const armor = new Armor(
        data.armor.type,
        data.armor.material,
        data.armor.defense,
        data.armor.durability,
        data.armor.enchantment,
        data.armor.rarity
    );
    const pet = new Pet(
        data.pet.name,
        data.pet.species,
        data.pet.buff,
        data.pet.rarity,
        data.pet.attack
    );
    const character = new Character(
        data.name,
        data.characterClass,
        data.attack,
        data.defense,
        data.magic,
        data.gold,
        weapon,
        armor,
        pet
    );

    character.avatar = data.avatar;

    return character;
}

export {
    createCharacter,
};

export type {
    CharacterCreationData,
};
