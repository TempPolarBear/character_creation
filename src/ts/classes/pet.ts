import type {
    PetData,
    Rarity,
} from "../types/domain";

class Pet implements PetData {
    #name: string;
    #species: string;
    #buff: string;
    #rarity: Rarity;
    #attack: number;

    constructor(
        name: string,
        species: string,
        buff: string,
        rarity: Rarity,
        attack: number
    ) {
        this.#name = name;
        this.#species = species;
        this.#buff = buff;
        this.#rarity = rarity;
        this.#attack = attack;
    }

    get name(): string {
        return this.#name;
    }

    get species(): string {
        return this.#species;
    }

    get buff(): string {
        return this.#buff;
    }

    get rarity(): Rarity {
        return this.#rarity;
    }

    get attack(): number {
        return this.#attack;
    }
}

export default Pet;
