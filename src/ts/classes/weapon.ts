import type {
    Enchantment,
    Rarity,
    WeaponData,
} from "../types/domain";

class Weapon implements WeaponData {
    #type: string;
    #damage: number;
    #durability: number;
    #enchantment: Enchantment;
    #rarity: Rarity;

    constructor(
        type: string,
        damage: number,
        durability: number,
        enchantment: Enchantment,
        rarity: Rarity
    ) {
        this.#type = type;
        this.#damage = damage;
        this.#durability = durability;
        this.#enchantment = enchantment;
        this.#rarity = rarity;
    }

    get type(): string {
        return this.#type;
    }

    get damage(): number {
        return this.#damage;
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

export default Weapon;
