import {
    useEffect,
    useRef,
    useState,
} from "react";
import type { CharacterClass } from "../../ts/types/domain";
import { generateCharacterStats } from "../../ts/utils/generators";

type CharacterStats = {
    attack: number;
    defense: number;
    magic: number;
    gold: number;
};

export type CharacterStepData = CharacterStats & {
    name: string;
    characterClass: CharacterClass;
    avatar: string;
};

type CharacterStepProps = {
    isVisible: boolean;
    resetVersion: number;
    onNext: (data: CharacterStepData) => void;
    onValidation: (message: string) => void;
};

const initialAvatar =
    "https://placehold.co/200x250?text=Choose+Class";

const defaultAvatar =
    "https://placehold.co/200x250/e9ecef/6c757d?text=Choose+Class";

const characterColors: Record<CharacterClass, string> = {
    Warrior: "b6d7a8",
    Mage: "c9b6e4",
    Archer: "b6e0d5",
    Assassin: "d4a5a5",
};

function CharacterStep({
    isVisible,
    resetVersion,
    onNext,
    onValidation,
}: CharacterStepProps) {
    const [name, setName] = useState("");
    const [characterClass, setCharacterClass] =
        useState<CharacterClass | "">("");
    const [stats, setStats] = useState<CharacterStats | null>(null);
    const [avatar, setAvatar] = useState(initialAvatar);
    const previousResetVersion = useRef(resetVersion);

    useEffect(() => {
        if (previousResetVersion.current === resetVersion) {
            return;
        }

        previousResetVersion.current = resetVersion;

        setName("");
        setCharacterClass("");
        setStats(null);
        setAvatar(defaultAvatar);
    }, [resetVersion]);

    function generateAvatar(selectedClass: CharacterClass) {
        const seed = `${selectedClass}-${Date.now()}-${Math.random()}`;

        return `https://api.dicebear.com/10.x/adventurer/svg?seed=${seed}&backgroundColor=${characterColors[selectedClass]}`;
    }

    function handleClassChange(value: string) {
        if (!value) {
            setCharacterClass("");
            setStats(null);
            setAvatar(defaultAvatar);
            return;
        }

        const selectedClass = value as CharacterClass;

        setCharacterClass(selectedClass);
        setStats(generateCharacterStats(selectedClass));
        setAvatar(generateAvatar(selectedClass));
    }

    function handleRandomizeAvatar() {
        if (!characterClass) {
            onValidation("Please choose a character class first.");
            return;
        }

        setAvatar(generateAvatar(characterClass));
    }

    function handleNext() {
        const trimmedName = name.trim();

        if (!trimmedName && !characterClass) {
            onValidation("Please enter character name and choose a class.");
            return;
        }

        if (!trimmedName) {
            onValidation("Please enter character name.");
            return;
        }

        if (!characterClass || !stats) {
            onValidation("Please choose a character class.");
            return;
        }

        onNext({
            name: trimmedName,
            characterClass,
            avatar,
            ...stats,
        });
    }

    return (
        <div id="characterStep" className={isVisible ? "" : "d-none"}>
            <div className="card-header bg-dark text-white text-center py-4">
                <h1 className="h2 mb-2">
                    <i className="bi bi-person-fill me-2" />
                    Create Your Character
                </h1>
                <p className="mb-0 text-white-50">
                    Choose your hero and discover their abilities
                </p>
            </div>

            <div className="card-body p-4 p-md-5">
                <div className="row align-items-center g-4">
                    <div className="col-md-5 text-center">
                        <div className="mb-3">
                            <img
                                src={avatar}
                                alt="Character avatar"
                                className="img-fluid rounded-4"
                                style={{ maxHeight: "250px" }}
                            />
                        </div>
                        <button
                            type="button"
                            className="btn btn-outline-dark mb-3"
                            disabled={!characterClass}
                            onClick={handleRandomizeAvatar}
                        >
                            🎲 Randomize Avatar
                        </button>
                        <h2 className="h2">{name.trim() || "Your Character"}</h2>
                        <p className="text-body-secondary fs-5 mb-0">
                            {characterClass || "Choose your class"}
                        </p>
                    </div>

                    <div className="col-md-7">
                        <div className="mb-4">
                            <label htmlFor="characterName" className="form-label fw-semibold">
                                👤 Name
                            </label>
                            <input
                                type="text"
                                id="characterName"
                                className="form-control"
                                placeholder="Enter character name"
                                value={name}
                                onChange={event => setName(event.target.value)}
                            />
                        </div>

                        <div className="mb-4">
                            <label htmlFor="characterClass" className="form-label fw-semibold">
                                ⚔️ Class
                            </label>
                            <select
                                id="characterClass"
                                className="form-select"
                                value={characterClass}
                                onChange={event => handleClassChange(event.target.value)}
                            >
                                <option value="" disabled>Select class</option>
                                <option value="Warrior">🛡️ Warrior</option>
                                <option value="Mage">🔮 Mage</option>
                                <option value="Archer">🏹 Archer</option>
                                <option value="Assassin">🗡️ Assassin</option>
                            </select>
                        </div>

                        <div className="row g-3">
                            <StatField id="characterAttack" label="⚔️ Attack" value={stats?.attack} />
                            <StatField id="characterDefense" label="🛡️ Defense" value={stats?.defense} />
                            <StatField id="characterMagic" label="✨ Magic" value={stats?.magic} />
                            <StatField id="characterGold" label="💰 Gold" value={stats?.gold} />
                        </div>
                    </div>
                </div>

                <div className="d-flex justify-content-end mt-4">
                    <button
                        type="button"
                        className="btn btn-dark btn-lg px-4"
                        onClick={handleNext}
                    >
                        Next <i className="bi bi-arrow-right ms-2" />
                    </button>
                </div>
            </div>
        </div>
    );
}

type StatFieldProps = {
    id: string;
    label: string;
    value: number | undefined;
};

function StatField({ id, label, value }: StatFieldProps) {
    return (
        <div className="col-md-6">
            <label htmlFor={id} className="form-label fw-semibold">{label}</label>
            <input
                type="number"
                id={id}
                className="form-control"
                value={value ?? ""}
                readOnly
            />
        </div>
    );
}

export default CharacterStep;
