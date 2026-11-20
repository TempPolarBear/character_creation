import type { StoredCharacter } from "../ts/types/domain";
import CharacterCard from "./CharacterCard";

type CharacterListProps = {
    characters: readonly StoredCharacter[];
    onDetails: (character: StoredCharacter) => void;
    onDelete: (index: number) => void;
};

function CharacterList({
    characters,
    onDetails,
    onDelete,
}: CharacterListProps) {
    return (
        <>
            {characters.map((character, index) => (
                <CharacterCard
                    key={`${index}-${character.name}`}
                    character={character}
                    index={index}
                    onDetails={onDetails}
                    onDelete={onDelete}
                />
            ))}
        </>
    );
}

export default CharacterList;
