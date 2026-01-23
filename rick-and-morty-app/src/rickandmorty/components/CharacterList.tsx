import { CharacterItem } from "./CharacterCard";
import type { Character } from "../interfaces/character.interface";

interface Props {
    characters: Character[];
    // Recibimos la función del padre
    onCharacterSelect: (character: Character) => void; 
}

export const CharacterList = ({ characters, onCharacterSelect }: Props) => {
    return (
        <div style={{ /* tus estilos de grid... */ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '15px' }}>
            {characters.map((character) => (
                <CharacterItem 
                    key={character.id} 
                    character={character} 
                    onClick={onCharacterSelect} // Pasamos la función
                />
            ))}
        </div>
    );
};