import type { Character } from "../interfaces/character.interface";

interface Props {
    character: Character | null; // Puede ser null si no has seleccionado a nadie
}

export const CharacterDetail = ({ character }: Props) => {
    
    if (!character) {
        return (
            <div style={{ 
                padding: '20px', 
                border: '2px dashed #ccc', 
                borderRadius: '10px',
                textAlign: 'center',
                color: '#777',
                height: 'fit-content'
            }}>
                <h3>Selecciona un personaje</h3>
                <p>Haz clic en una tarjeta para ver sus detalles aquí.</p>
            </div>
        );
    }

    return (
        <div style={{ 
            border: '1px solid #e0e0e0',
            borderRadius: '10px',
            padding: '20px',
            boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
            backgroundColor: 'white',
            position: 'sticky', // TRUCO: Se queda fijo al hacer scroll
            top: '20px'
        }}>
            <h2 style={{ color: '#007bff' }}>{character.name}</h2>
            <img 
                src={character.image} 
                alt={character.name} 
                style={{ width: '100%', borderRadius: '10px', marginBottom: '15px' }}
            />
            
            <p><strong>Estado:</strong> {character.status}</p>
            <p><strong>Especie:</strong> {character.species}</p>
            {/* Aquí podrías añadir más datos si la API los trae */}
            
            <div style={{ marginTop: '20px', fontSize: '0.9rem', color: '#555' }}>
                <p>Este panel se mantiene visible aunque cambies el filtro o la búsqueda.</p>
            </div>
        </div>
    );
};