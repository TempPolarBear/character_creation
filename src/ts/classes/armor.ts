import type {
    ArmorData,
    Enchantment,
    Rarity,
} from "../types/domain";

class Armor implements ArmorData {
    #type: string;
    #material: string;
    #defense: number;
    #durability: number;
    #enchantment: Enchantment;
    #rarity: Rarity;

    constructor(
        type: string,
        material: string,
        defense: number,
        durability: number,
        enchantment: Enchantment,
        rarity: Rarity
    ) {
        this.#type = type;
        this.#material = material;
        this.#defense = defense;
        this.#durability = durability;
        this.#enchantment = enchantment;
        this.#rarity = rarity;
    }

    get type(): string {
        return this.#type;
    }

    get material(): string {
        return this.#material;
    }

    get defense(): number {
        return this.#defense;
    }

    get durability(): number {
        return this.#durability;
    }

    get enchantment(): Enchantment {
        return this.#enchantment;
    }

    get rarity(): Rarity {
        return this.#rarity;
    }
}

export default Armor;
