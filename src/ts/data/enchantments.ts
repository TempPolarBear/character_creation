import type { Enchantment } from "../types/domain";

const enchantments = [
    "None",
    "Fire",
    "Ice",
    "Lightning",
    "Poison",
    "Holy",
    "Darkness",
] as const satisfies readonly Enchantment[];

export default enchantments;
