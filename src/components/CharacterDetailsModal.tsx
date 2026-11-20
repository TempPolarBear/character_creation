import {
    useEffect,
    useRef,
} from "react";
import { createPortal } from "react-dom";
import type { StoredCharacter } from "../ts/types/domain";
import { getSafeAvatar } from "../ts/utils/avatar";

type BootstrapModalInstance = {
    show: () => void;
};

type BootstrapModalApi = {
    Modal: {
        getOrCreateInstance: (element: Element) => BootstrapModalInstance;
    };
};

declare global {
    interface Window {
        bootstrap?: BootstrapModalApi;
    }
}

type CharacterDetailsModalProps = {
    character: StoredCharacter | null;
    onClose: () => void;
};

function CharacterDetailsModal({
    character,
    onClose,
}: CharacterDetailsModalProps) {
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const modalElement = modalRef.current;

        if (!modalElement) {
            return;
        }

        const handleHidden = () => onClose();

        modalElement.addEventListener("hidden.bs.modal", handleHidden);

        return () => {
            modalElement.removeEventListener("hidden.bs.modal", handleHidden);
        };
    }, [onClose]);

    useEffect(() => {
        if (!character || !modalRef.current || !window.bootstrap) {
            return;
        }

        window.bootstrap.Modal
            .getOrCreateInstance(modalRef.current)
            .show();
    }, [character]);

    return createPortal(
        <div
            ref={modalRef}
            className="modal fade"
            id="characterModal"
            tabIndex={-1}
            aria-hidden="true"
        >
            <div className="modal-dialog modal-lg modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">Character</h5>
                        <button
                            type="button"
                            className="btn-close"
                            data-bs-dismiss="modal"
                            aria-label="Close"
                        />
                    </div>

                    <div className="modal-body">
                        {character && <CharacterDetails character={character} />}
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
}

type CharacterDetailsProps = {
    character: StoredCharacter;
};

function CharacterDetails({ character }: CharacterDetailsProps) {
    return (
        <>
            <div className="text-center mb-4">
                <img
                    src={getSafeAvatar(character.avatar)}
                    alt={character.name || "Character"}
                    className="img-fluid rounded-4"
                    style={{ maxWidth: "220px" }}
                />
            </div>

            <h2 className="text-center mb-2">⚔️ {character.name || "Unknown"}</h2>
            <h5 className="text-center text-muted mb-4">
                {character.characterClass || "Unknown class"}
            </h5>

            <DetailCard title="📊 Statistics">
                <DetailRow icon="⚔️" label="Attack" value={character.attack || 0} />
                <DetailRow icon="🛡️" label="Defense" value={character.defense || 0} />
                <DetailRow icon="✨" label="Magic" value={character.magic || 0} />
                <DetailRow icon="💰" label="Gold" value={character.gold || 0} />
            </DetailCard>

            <DetailCard title="⚔️ Weapon">
                <DetailRow label="Type" value={character.weapon.type || "Unknown"} />
                <DetailRow label="Damage" value={character.weapon.damage || 0} />
                <DetailRow label="Durability" value={character.weapon.durability || 0} />
                <DetailRow
                    label="Enchantment"
                    value={character.weapon.enchantment || "None"}
                />
                <RarityRow rarity={character.weapon.rarity || "Common"} />
            </DetailCard>

            <DetailCard title="🛡️ Armor">
                <DetailRow label="Type" value={character.armor.type || "Unknown"} />
                <DetailRow label="Material" value={character.armor.material || "Unknown"} />
                <DetailRow label="Defense" value={character.armor.defense || 0} />
                <DetailRow label="Durability" value={character.armor.durability || 0} />
                <DetailRow
                    label="Enchantment"
                    value={character.armor.enchantment || "None"}
                />
                <RarityRow rarity={character.armor.rarity || "Common"} />
            </DetailCard>

            <DetailCard title="🐾 Pet">
                <DetailRow label="Name" value={character.pet.name || "Unknown"} />
                <DetailRow label="Species" value={character.pet.species || "Unknown"} />
                <DetailRow label="Buff" value={character.pet.buff || "None"} />
                <DetailRow label="Attack" value={character.pet.attack || 0} />
                <RarityRow rarity={character.pet.rarity || "Common"} />
            </DetailCard>
        </>
    );
}

type DetailCardProps = {
    title: string;
    children: React.ReactNode;
};

function DetailCard({ title, children }: DetailCardProps) {
    return (
        <div className="card mb-3">
            <div className="card-header fw-bold">{title}</div>
            <div className="card-body">{children}</div>
        </div>
    );
}

type DetailRowProps = {
    icon?: string;
    label: string;
    value: string | number;
};

function DetailRow({ icon = "", label, value }: DetailRowProps) {
    return (
        <p>
            {icon} <strong>{label}:</strong> {value}
        </p>
    );
}

function RarityRow({ rarity }: { rarity: string }) {
    return (
        <p>
            <strong>Rarity:</strong> <RarityBadge rarity={rarity} />
        </p>
    );
}

function RarityBadge({ rarity }: { rarity: string }) {
    const rarityStyles: Record<string, string> = {
        Common: "badge bg-secondary",
        Uncommon: "badge bg-success",
        Rare: "badge bg-primary",
        Epic: "badge bg-dark",
        Legendary: "badge bg-warning text-dark",
        Mythical: "badge bg-danger",
    };

    const rarityLabels: Record<string, string> = {
        Common: "⚪ Common",
        Uncommon: "🟢 Uncommon",
        Rare: "🔵 Rare",
        Epic: "🟣 Epic",
        Legendary: "⭐ Legendary",
        Mythical: "🔥 Mythical",
    };

    return (
        <span className={rarityStyles[rarity] || "badge bg-secondary"}>
            {rarityLabels[rarity] || rarity || "Unknown"}
        </span>
    );
}

export default CharacterDetailsModal;
