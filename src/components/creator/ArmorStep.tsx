import {
    useEffect,
    useRef,
    useState,
} from "react";
import type { ArmorData } from "../../ts/types/domain";
import { generateArmorStats } from "../../ts/utils/generators";

export type ArmorStepData = ArmorData;

type ArmorStepProps = {
    isVisible: boolean;
    resetVersion: number;
    generationVersion: number;
    onBack: () => void;
    onNext: (data: ArmorStepData) => void;
    onValidation: (message: string) => void;
};

function ArmorStep({
    isVisible,
    resetVersion,
    generationVersion,
    onBack,
    onNext,
    onValidation,
}: ArmorStepProps) {
    const [armorType, setArmorType] = useState("");
    const [armorMaterial, setArmorMaterial] = useState("");
    const [stats, setStats] = useState<ReturnType<typeof generateArmorStats> | null>(null);
    const previousResetVersion = useRef(resetVersion);
    const previousGenerationVersion = useRef(generationVersion);

    useEffect(() => {
        if (previousResetVersion.current === resetVersion) {
            return;
        }

        previousResetVersion.current = resetVersion;
        setArmorType("");
        setArmorMaterial("");
        setStats(null);
    }, [resetVersion]);

    useEffect(() => {
        if (previousGenerationVersion.current === generationVersion) {
            return;
        }

        previousGenerationVersion.current = generationVersion;
        setStats(generateArmorStats());
    }, [generationVersion]);

    function handleNext() {
        if (!armorType && !armorMaterial) {
            onValidation("Please choose armor type and material.");
            return;
        }

        if (!armorType) {
            onValidation("Please choose an armor type.");
            return;
        }

        if (!armorMaterial) {
            onValidation("Please choose armor material.");
            return;
        }

        if (!stats) {
            return;
        }

        onNext({
            type: armorType,
            material: armorMaterial,
            ...stats,
        });
    }

    return (
        <div id="armorStep" className={isVisible ? "" : "d-none"}>
            <div className="card-header bg-primary text-white text-center py-4">
                <h1 className="h2 mb-2">
                    <i className="bi bi-shield-fill me-2" />
                    Create Your Armor
                </h1>
                <p className="mb-0 text-white-50">
                    Choose your armor and strengthen your hero
                </p>
            </div>

            <div className="card-body p-4 p-md-5">
                <div className="row g-4">
                    <div className="col-12">
                        <label htmlFor="armorType" className="form-label fw-semibold">
                            🛡️ Type
                        </label>
                        <select
                            id="armorType"
                            className="form-select"
                            value={armorType}
                            onChange={event => setArmorType(event.target.value)}
                        >
                            <option value="" disabled>Select type</option>
                            <option value="Light Armor">🥋 Light Armor</option>
                            <option value="Medium Armor">🛡️ Medium Armor</option>
                            <option value="Heavy Armor">🪖 Heavy Armor</option>
                        </select>
                    </div>

                    <div className="col-12">
                        <label htmlFor="armorMaterial" className="form-label fw-semibold">
                            ⛓️ Material
                        </label>
                        <select
                            id="armorMaterial"
                            className="form-select"
                            value={armorMaterial}
                            onChange={event => setArmorMaterial(event.target.value)}
                        >
                            <option value="" disabled>Select material</option>
                            <option value="Leather">Leather</option>
                            <option value="Steel">Steel</option>
                            <option value="Iron">Iron</option>
                            <option value="Mithril">Mithril</option>
                            <option value="Dragon Scale">Dragon Scale</option>
                        </select>
                    </div>

                    <ArmorStatField id="armorDefense" label="🛡️ Defense" value={stats?.defense} />
                    <ArmorStatField id="armorDurability" label="🛠️ Durability" value={stats?.durability} />
                    <ArmorTextField id="armorEnchantment" label="✨ Enchantment" value={stats?.enchantment} />

                    <div className="col-md-6">
                        <label htmlFor="armorRarity" className="form-label fw-semibold">
                            🏆 Rarity
                        </label>
                        <select
                            id="armorRarity"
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
                        className="btn btn-primary btn-lg px-4"
                        onClick={handleNext}
                    >
                        Next <i className="bi bi-arrow-right ms-2" />
                    </button>
                </div>
            </div>
        </div>
    );
}

type ArmorStatFieldProps = {
    id: string;
    label: string;
    value: number | undefined;
};

function ArmorStatField({ id, label, value }: ArmorStatFieldProps) {
    return (
        <div className="col-md-6">
            <label htmlFor={id} className="form-label fw-semibold">{label}</label>
            <input type="number" id={id} className="form-control" value={value ?? ""} readOnly />
        </div>
    );
}

type ArmorTextFieldProps = {
    id: string;
    label: string;
    value: string | undefined;
};

function ArmorTextField({ id, label, value }: ArmorTextFieldProps) {
    return (
        <div className="col-md-6">
            <label htmlFor={id} className="form-label fw-semibold">{label}</label>
            <input type="text" id={id} className="form-control" value={value ?? ""} readOnly />
        </div>
    );
}

export default ArmorStep;
