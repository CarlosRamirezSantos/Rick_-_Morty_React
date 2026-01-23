import type { Character } from "../interfaces/character.interface";

interface Props {
    character: Character;
    // Nueva prop: Función que recibe el personaje al hacer click
    onClick: (character: Character) => void; 
}

export const CharacterItem = ({ character, onClick }: Props) => {
    return (
        <div 
            onClick={() => onClick(character)} // Cuando hacen click, avisamos
            className="card" 
            style={{ 
                /* ... tus estilos de siempre ... */
                cursor: 'pointer', // Para que salga la manita
                border: '1px solid #ccc',
                borderRadius: '10px',
                overflow: 'hidden',
                marginBottom: '10px',
                transition: 'transform 0.2s'
            }}
            // Pequeña animación al pasar el ratón (opcional)
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
            <img src={ character.image } alt={ character.name } style={{ width: '100%' }} />
            <p style={{ padding: '5px', textAlign: 'center' }}>{ character.name }</p>
        </div>
    );
};