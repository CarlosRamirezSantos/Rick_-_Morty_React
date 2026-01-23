import type { Character } from "../interfaces/character.interface";

interface Props {
    character: Character;
    onClick: (character: Character) => void; 
}

export const CharacterItem = ({ character, onClick }: Props) => {
    return (
        <div 
            className="character-card" 
            onClick={ () => onClick(character) }
        >
            <img src={ character.image } alt={ character.name } />
            <p>{ character.name }</p>
        </div>
    );
};