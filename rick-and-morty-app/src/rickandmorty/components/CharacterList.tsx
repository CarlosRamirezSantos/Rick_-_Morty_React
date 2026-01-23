import { CharacterItem } from "./CharacterCard";
import type { Character } from "../interfaces/character.interface";

interface Props {
    characters: Character[];
    onCharacterSelect: (character: Character) => void;
}

export const CharacterList = ({ characters, onCharacterSelect }: Props) => {
    return (
        <div className="card-grid">
            {characters.map((character) => (
                <CharacterItem 
                    key={character.id} 
                    character={character} 
                    onClick={onCharacterSelect}
                />
            ))}
        </div>
    );
};