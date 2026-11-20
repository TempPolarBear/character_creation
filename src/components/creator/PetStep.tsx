import {
    useEffect,
    useRef,
    useState,
} from "react";
import type { PetData } from "../../ts/types/domain";
import { generatePetStats } from "../../ts/utils/generators";

export type PetStepData = PetData;

type PetStepProps = {
    isVisible: boolean;
    resetVersion: number;
    generationVersion: number;
    onBack: () => void;
    onFinish: (data: PetStepData) => void;
    onValidation: (message: string) => void;
};

function PetStep({
    isVisible,
    resetVersion,
    generationVersion,
    onBack,
    onFinish,
    onValidation,
}: PetStepProps) {
    const [name, setName] = useState("");
    const [species, setSpecies] = useState("");
    const [stats, setStats] = useState<ReturnType<typeof generatePetStats> | null>(null);
    const previousResetVersion = useRef(resetVersion);
    const previousGenerationVersion = useRef(generationVersion);

    useEffect(() => {
        if (previousResetVersion.current === resetVersion) {
            return;
        }

        previousResetVersion.current = resetVersion;
        setName("");
        setSpecies("");
        setStats(null);
    }, [resetVersion]);

    useEffect(() => {
        if (previousGenerationVersion.current === generationVersion) {
            return;
        }

        previousGenerationVersion.current = generationVersion;
        setStats(generatePetStats());
    }, [generationVersion]);

    function handleFinish() {
        const trimmedName = name.trim();

        if (!trimmedName && !species) {
            onValidation("Please enter pet name and choose a species.");
            return;
        }

        if (!trimmedName) {
            onValidation("Please enter pet name.");
            return;
        }

        if (!species) {
            onValidation("Please choose a pet species.");
            return;
        }

        if (!stats) {
            return;
        }

        onFinish({
            name: trimmedName,
            species,
            ...stats,
        });
    }

    return (
        <div id="petStep" className={isVisible ? "" : "d-none"}>
            <div className="card-header bg-success text-white text-center py-4">
                <h1 className="h2 mb-2">
                    <i className="bi bi-heart-fill me-2" />
                    Create Your Pet
                </h1>
                <p className="mb-0 text-white-50">
                    Choose your companion and discover their power
                </p>
            </div>

            <div className="card-body p-4 p-md-5">
                <div className="row g-4">
                    <div className="col-md-6">
                        <label htmlFor="petName" className="form-label fw-semibold">
                            🐾 Name
                        </label>
                        <input
                            type="text"
                            id="petName"
                            className="form-control"
                            placeholder="Enter pet name"
                            value={name}
                            onChange={event => setName(event.target.value)}
                        />
                    </div>

                    <div className="col-md-6">
                        <label htmlFor="petSpecies" className="form-label fw-semibold">
                            🐺 Species
                        </label>
                        <select
                            id="petSpecies"
                            className="form-select"
                            value={species}
                            onChange={event => setSpecies(event.target.value)}
                        >
                            <option value="" disabled>Select species</option>
                            <option value="Wolf">🐺 Wolf</option>
                            <option value="Dragon">🐉 Dragon</option>
                            <option value="Fox">🦊 Fox</option>
                            <option value="Eagle">🦅 Eagle</option>
                            <option value="Cat">🐈 Cat</option>
                        </select>
                    </div>

                    <PetTextField id="petBuff" label="💎 Buff" value={stats?.buff} />

                    <div className="col-md-6">
                        <label htmlFor="petRarity" className="form-label fw-semibold">
                            🏆 Rarity
                        </label>
                        <select
                            id="petRarity"
                            className="form-select"
                            value={stats?.rarity ?? ""}
                            disabled
                            onChange={() => {}}
                        >
                            <option value="" disabled>Select rarity</option>
                            <option value="Common">Common</option>
                            <option value="Uncommon">Uncommon</option>
                            <option value="Rare">Rare</option>
                            <option value="Epic">Epic</option>
                            <option value="Legendary">Legendary</option>
                            <option value="Mythical">Mythical</option>
                        </select>
                    </div>

                    <PetStatField id="petAttack" label="⚔️ Attack" value={stats?.attack} />
                </div>

                <div className="d-flex justify-content-between mt-4">
                    <button
                        type="button"
                        className="btn btn-outline-dark btn-lg px-4"
                        onClick={onBack}
                    >
                        <i className="bi bi-arrow-left me-2" />Back
                    </button>
                    <button
                        type="button"
                        className="btn btn-success btn-lg px-4"
                        onClick={handleFinish}
                    >
                        <i className="bi bi-person-plus me-2" />Create Character
                    </button>
                </div>
            </div>
        </div>
    );
}

type PetTextFieldProps = {
    id: string;
    label: string;
    value: string | undefined;
};

function PetTextField({ id, label, value }: PetTextFieldProps) {
    return (
        <div className="col-md-6">
            <label htmlFor={id} className="form-label fw-semibold">{label}</label>
            <input type="text" id={id} className="form-control" value={value ?? ""} readOnly />
        </div>
    );
}

type PetStatFieldProps = {
    id: string;
    label: string;
    value: number | undefined;
};

function PetStatField({ id, label, value }: PetStatFieldProps) {
    return (
        <div className="col-12">
            <label htmlFor={id} className="form-label fw-semibold">{label}</label>
            <input type="number" id={id} className="form-control" value={value ?? ""} readOnly />
        </div>
    );
}

export default PetStep;
