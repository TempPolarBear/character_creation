import type { Rarity } from "../types/domain";

const rarities = [
    "Common",
    "Uncommon",
    "Rare",
    "Epic",
    "Legendary",
    "Mythical",
] as const satisfies readonly Rarity[];

export default rarities;
