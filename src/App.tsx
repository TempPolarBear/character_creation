import {
    useCallback,
    useState,
} from "react";
import CharacterDetailsModal from "./components/CharacterDetailsModal";
import CharacterList from "./components/CharacterList";
import ValidationModal from "./components/ValidationModal";
import ArmorStep, {
    type ArmorStepData,
} from "./components/creator/ArmorStep";
import CharacterStep, {
    type CharacterStepData,
} from "./components/creator/CharacterStep";
import PetStep, {
    type PetStepData,
} from "./components/creator/PetStep";
import WeaponStep, {
    type WeaponStepData,
} from "./components/creator/WeaponStep";
import type { StoredCharacter } from "./ts/types/domain";
import { createCharacter } from "./ts/utils/createCharacter";
import {
    loadCharacters,
    saveCharacters,
} from "./ts/utils/storage";

type CreatorStep = "character" | "weapon" | "armor" | "pet";

function App() {
    const [characters, setCharacters] = useState<StoredCharacter[]>(
        () => loadCharacters()
    );
    const [selectedCharacter, setSelectedCharacter] =
        useState<StoredCharacter | null>(null);
    const [validationMessage, setValidationMessage] = useState<string | null>(null);
    const [currentStep, setCurrentStep] = useState<CreatorStep>("character");
    const [characterData, setCharacterData] = useState<CharacterStepData | null>(null);
    const [weaponData, setWeaponData] = useState<WeaponStepData | null>(null);
    const [armorData, setArmorData] = useState<ArmorStepData | null>(null);
    const [characterStepResetVersion, setCharacterStepResetVersion] = useState(0);
    const [weaponStepResetVersion, setWeaponStepResetVersion] = useState(0);
    const [weaponStepGenerationVersion, setWeaponStepGenerationVersion] = useState(0);
    const [armorStepResetVersion, setArmorStepResetVersion] = useState(0);
    const [armorStepGenerationVersion, setArmorStepGenerationVersion] = useState(0);
    const [petStepResetVersion, setPetStepResetVersion] = useState(0);
    const [petStepGenerationVersion, setPetStepGenerationVersion] = useState(0);

    const showValidationMessage = useCallback((message: string) => {
        setValidationMessage(message);
    }, []);

    const resetCreator = useCallback(() => {
        setCharacterData(null);
        setWeaponData(null);
        setArmorData(null);
        setCurrentStep("character");
        setCharacterStepResetVersion(version => version + 1);
        setWeaponStepResetVersion(version => version + 1);
        setArmorStepResetVersion(version => version + 1);
        setPetStepResetVersion(version => version + 1);
    }, []);

    function handleCharacterNext(data: CharacterStepData) {
        setCharacterData(data);
        setWeaponData(null);
        setArmorData(null);
        setCurrentStep("weapon");
        setWeaponStepGenerationVersion(version => version + 1);
    }

    function handleWeaponNext(data: WeaponStepData) {
        setWeaponData(data);
        setArmorData(null);
        setCurrentStep("armor");
        setArmorStepGenerationVersion(version => version + 1);
    }

    function handleArmorNext(data: ArmorStepData) {
        setArmorData(data);
        setCurrentStep("pet");
        setPetStepGenerationVersion(version => version + 1);
    }

    function handlePetFinish(data: PetStepData) {
        if (!characterData || !weaponData || !armorData) {
            showValidationMessage("Please complete all steps before creating your character.");
            return;
        }

        const character = createCharacter({
            ...characterData,
            weapon: weaponData,
            armor: armorData,
            pet: data,
        });
        const nextCharacters = [...characters, character];

        if (!saveCharacters(nextCharacters)) {
            showValidationMessage("Character could not be saved. Please try again.");
            return;
        }

        setCharacters(nextCharacters);
        setSelectedCharacter(character);
        resetCreator();
    }

    function handleDelete(index: number) {
        const nextCharacters = characters.filter((_, characterIndex) => (
            characterIndex !== index
        ));

        if (!saveCharacters(nextCharacters)) {
            return;
        }

        setCharacters(nextCharacters);
    }

    return (
        <div className="container py-5">
            <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
                <CharacterStep
                    isVisible={currentStep === "character"}
                    resetVersion={characterStepResetVersion}
                    onNext={handleCharacterNext}
                    onValidation={showValidationMessage}
                />
                <WeaponStep
                    isVisible={currentStep === "weapon"}
                    resetVersion={weaponStepResetVersion}
                    generationVersion={weaponStepGenerationVersion}
                    onBack={() => setCurrentStep("character")}
                    onNext={handleWeaponNext}
                    onValidation={showValidationMessage}
                />
                <ArmorStep
                    isVisible={currentStep === "armor"}
                    resetVersion={armorStepResetVersion}
                    generationVersion={armorStepGenerationVersion}
                    onBack={() => setCurrentStep("weapon")}
                    onNext={handleArmorNext}
                    onValidation={showValidationMessage}
                />
                <PetStep
                    isVisible={currentStep === "pet"}
                    resetVersion={petStepResetVersion}
                    generationVersion={petStepGenerationVersion}
                    onBack={() => setCurrentStep("armor")}
                    onFinish={handlePetFinish}
                    onValidation={showValidationMessage}
                />
            </div>

            <section className="mt-5">
                <h2 className="h3 mb-4">📜 Created Characters</h2>
                <div className="row g-4">
                    <CharacterList
                        characters={characters}
                        onDetails={setSelectedCharacter}
                        onDelete={handleDelete}
                    />
                </div>
            </section>

            <CharacterDetailsModal
                character={selectedCharacter}
                onClose={() => setSelectedCharacter(null)}
            />
            <ValidationModal
                message={validationMessage}
                onClose={() => setValidationMessage(null)}
            />
        </div>
    );
}

export default App;
