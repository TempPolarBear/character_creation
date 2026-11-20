import {
    useEffect,
    useRef,
    useState,
} from "react";
import type { WeaponData } from "../../ts/types/domain";
import { generateWeaponStats } from "../../ts/utils/generators";

export type WeaponStepData = WeaponData;

type WeaponStepProps = {
    isVisible: boolean;
    resetVersion: number;
    generationVersion: number;
    onBack: () => void;
    onNext: (data: WeaponStepData) => void;
    onValidation: (message: string) => void;
};

function WeaponStep({
    isVisible,
    resetVersion,
    generationVersion,
    onBack,
    onNext,
    onValidation,
}: WeaponStepProps) {
    const [weaponType, setWeaponType] = useState("");
    const [stats, setStats] = useState<ReturnType<typeof generateWeaponStats> | null>(null);
    const previousResetVersion = useRef(resetVersion);
    const previousGenerationVersion = useRef(generationVersion);

    useEffect(() => {
        if (previousResetVersion.current === resetVersion) {
            return;
        }

        previousResetVersion.current = resetVersion;
        setWeaponType("");
        setStats(null);
    }, [resetVersion]);

    useEffect(() => {
        if (previousGenerationVersion.current === generationVersion) {
            return;
        }

        previousGenerationVersion.current = generationVersion;
        setStats(generateWeaponStats());
    }, [generationVersion]);

    function handleNext() {
        if (!weaponType) {
            onValidation("Please choose a weapon type.");
            return;
        }

        if (!stats) {
            return;
        }

        onNext({
            type: weaponType,
            ...stats,
        });
    }

    return (
        <div id="weaponStep" className={isVisible ? "" : "d-none"}>
            <div className="card-header bg-danger text-white text-center py-4">
                <h1 className="h2 mb-2">
                    <i className="bi bi-lightning-fill me-2" />
                    Create Your Weapon
                </h1>
                <p className="mb-0 text-white-50">
                    Choose your weapon and prepare for battle
                </p>
            </div>

            <div className="card-body p-4 p-md-5">
                <div className="row g-4">
                    <div className="col-12">
                        <label htmlFor="weaponType" className="form-label fw-semibold">
                            🗡️ Type
                        </label>
                        <select
                            id="weaponType"
                            className="form-select"
                            value={weaponType}
                            onChange={event => setWeaponType(event.target.value)}
                        >
                            <option value="" disabled>Select type</option>
                            <option value="Sword">⚔️ Sword</option>
                            <option value="Bow">🏹 Bow</option>
                            <option value="Dagger">🗡️ Dagger</option>
                            <option value="Staff">🪄 Staff</option>
                            <option value="Axe">🪓 Axe</option>
                        </select>
                    </div>

                    <WeaponStatField id="weaponDamage" label="⚔️ Damage" value={stats?.damage} />
                    <WeaponStatField id="weaponDurability" label="🛠️ Durability" value={stats?.durability} />
                    <WeaponTextField id="weaponEnchantment" label="✨ Enchantment" value={stats?.enchantment} />

                    <div className="col-md-6">
                        <label htmlFor="weaponRarity" className="form-label fw-semibold">
                            🏆 Rarity
                        </label>
                        <select
                            id="weaponRarity"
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
                        className="btn btn-danger btn-lg px-4"
                        onClick={handleNext}
                    >
                        Next <i className="bi bi-arrow-right ms-2" />
                    </button>
                </div>
            </div>
        </div>
    );
}

type WeaponStatFieldProps = {
    id: string;
    label: string;
    value: number | undefined;
};

function WeaponStatField({ id, label, value }: WeaponStatFieldProps) {
    return (
        <div className="col-md-6">
            <label htmlFor={id} className="form-label fw-semibold">{label}</label>
            <input type="number" id={id} className="form-control" value={value ?? ""} readOnly />
        </div>
    );
}

type WeaponTextFieldProps = {
    id: string;
    label: string;
    value: string | undefined;
};

function WeaponTextField({ id, label, value }: WeaponTextFieldProps) {
    return (
        <div className="col-md-6">
            <label htmlFor={id} className="form-label fw-semibold">{label}</label>
            <input type="text" id={id} className="form-control" value={value ?? ""} readOnly />
        </div>
    );
}

export default WeaponStep;
