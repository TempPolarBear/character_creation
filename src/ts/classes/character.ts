import type Armor from "./armor";
import type Pet from "./pet";
import type Weapon from "./weapon";
import type { CharacterClass } from "../types/domain";

class Character {
    #name: string;
    #characterClass: CharacterClass;
    #attack: number;
    #defense: number;
    #magic: number;
    #gold: number;
    #weapon: Weapon;
    #armor: Armor;
    #pet: Pet;

    declare avatar?: string;

    constructor(
        name: string,
        characterClass: CharacterClass,
        attack: number,
        defense: number,
        magic: number,
        gold: number,
        weapon: Weapon,
        armor: Armor,
        pet: Pet
    ) {
        this.#name = name;
        this.#characterClass = characterClass;
        this.#attack = attack;
        this.#defense = defense;
        this.#magic = magic;
        this.#gold = gold;
        this.#weapon = weapon;
        this.#armor = armor;
        this.#pet = pet;
    }

    get name(): string {
        return this.#name;
    }

    get characterClass(): CharacterClass {
        return this.#characterClass;
    }

    get attack(): number {
        return this.#attack;
    }

    get defense(): number {
        return this.#defense;
    }

    get magic(): number {
        return this.#magic;
    }

    get gold(): number {
        return this.#gold;
    }

    get weapon(): Weapon {
        return this.#weapon;
    }

    get armor(): Armor {
        return this.#armor;
    }

    get pet(): Pet {
        return this.#pet;
    }
}

export default Character;
