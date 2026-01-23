import type { Character } from "../interfaces/character.interface";

interface Props {
    character: Character | null;
}

export const CharacterDetail = ({ character }: Props) => {
    
    if (!character) {
        return (
            <div className="detail-empty">
                <h3>Selecciona un personaje</h3>
                <p>Haz clic en una tarjeta para ver sus detalles aquí.</p>
            </div>
        );
    }

    return (
        <div className="detail-card">
            <h2>{character.name}</h2>
            <img 
                src={character.image} 
                alt={character.name} 
            />
            
            <p><strong>Estado:</strong> {character.status}</p>
            <p><strong>Especie:</strong> {character.species}</p>
            <p><strong>Género:</strong> {character.gender}</p>
            <p><strong>Origen:</strong> {character.origin.name}</p>
            <p><strong>Ubicación:</strong> {character.location.name}</p>
        </div>
    );
};