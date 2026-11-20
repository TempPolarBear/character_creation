import type { StoredCharacter } from "../ts/types/domain";
import { getSafeAvatar } from "../ts/utils/avatar";

type CharacterCardProps = {
    character: StoredCharacter;
    index: number;
    onDetails: (character: StoredCharacter) => void;
    onDelete: (index: number) => void;
};

function CharacterCard({
    character,
    index,
    onDetails,
    onDelete,
}: CharacterCardProps) {
    const isLegendary =
        character.weapon.rarity === "Legendary" ||
        character.weapon.rarity === "Mythical";

    return (
        <div className="col-md-4">
            <div className="card shadow-sm h-100 border-0 rounded-4 overflow-hidden">
                <div className="text-center bg-light pt-4">
                    <img
                        src={getSafeAvatar(character.avatar)}
                        alt={character.name || "Character"}
                        className="img-fluid rounded-4"
                        style={{
                            width: "180px",
                            height: "180px",
                            objectFit: "contain",
                        }}
                    />
                </div>

                <div className="card-body text-center">
                    <h5 className="card-title mb-1">
                        ⚔️ {character.name}
                        {isLegendary ? " ⭐" : ""}
                    </h5>

                    <p className="text-body-secondary mb-4">
                        {character.characterClass}
                    </p>

                    <div className="row g-2 mb-4">
                        <Stat icon="⚔️" value={character.attack} label="Attack" />
                        <Stat icon="🛡️" value={character.defense} label="Defense" />
                        <Stat icon="✨" value={character.magic} label="Magic" />
                    </div>

                    <button
                        type="button"
                        className="btn btn-primary w-100 mb-2"
                        onClick={() => onDetails(character)}
                    >
                        <i className="bi bi-eye" /> View Details
                    </button>

                    <button
                        type="button"
                        className="btn btn-outline-danger btn-sm w-100"
                        onClick={() => onDelete(index)}
                    >
                        <i className="bi bi-trash" /> Delete
                    </button>
                </div>
            </div>
        </div>
    );
}

type StatProps = {
    icon: string;
    value: number;
    label: string;
};

function Stat({ icon, value, label }: StatProps) {
    return (
        <div className="col-4">
            <div className="border rounded-3 p-2">
                <div>{icon}</div>
                <strong>{value}</strong>
                <small className="d-block text-body-secondary">{label}</small>
            </div>
        </div>
    );
}

export default CharacterCard;
