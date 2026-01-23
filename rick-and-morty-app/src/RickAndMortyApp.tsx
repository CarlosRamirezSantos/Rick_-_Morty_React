import { useCharacters } from "./rickandmorty/hooks/useCharacters";
import { CharacterList } from "./rickandmorty/components/CharacterList";
import { CharacterDetail } from "./rickandmorty/components/CharacterDetail";
import { SearchBar } from "./shared/components/SearchBar";
import { LoadingSpinner } from "./shared/components/LoadingSpinner";
import { CustomHeader } from "./shared/components/CustomHeader";

export const RickAndMortyApp = () => {

    const { 
        characters, 
        isLoading, 
        statusFilter, 
        selectedCharacter, 
        handleSearch, 
        handleFilterChange, 
        handleLoadMore,
        onCharacterSelect 
    } = useCharacters();

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            
            {/* 1. Header Compartido */}
            <CustomHeader title="Rick and Morty App" />

            {/* 2. Barra de Búsqueda y Filtros */}
            <div style={{ display: 'flex', gap: '15px', marginBottom: '30px' }}>
                <div style={{ flex: 3 }}>
                    <SearchBar onSearch={ handleSearch } />
                </div>
                
                <div style={{ flex: 1 }}>
                    <select 
                        value={ statusFilter }
                        onChange={ (e) => handleFilterChange(e.target.value) }
                        style={{ 
                            width: '100%', 
                            padding: '12px', 
                            borderRadius: '8px', 
                            border: '1px solid #ccc' 
                        }}
                    >
                        <option value="">Todos</option>
                        <option value="Alive">Vivos</option>
                        <option value="Dead">Muertos</option>
                        <option value="unknown">Desconocidos</option>
                    </select>
                </div>
            </div>

            {/* 3. Contenido Principal */}
            <div style={{ display: 'flex', gap: '30px', alignItems: 'flex-start' }}>
                
                {/* Lista de Personajes */}
                <div style={{ flex: 2 }}>
                    <CharacterList 
                        characters={ characters } 
                        onCharacterSelect={ onCharacterSelect }
                    />

                    <div style={{ marginTop: '20px' }}>
                        { isLoading 
                            ? <LoadingSpinner />
                            : characters.length > 0 && (
                                <button 
                                    onClick={ handleLoadMore }
                                    className="btn-primary" // Asumiendo que tienes CSS global
                                    style={{ 
                                        width: '100%', 
                                        padding: '10px', 
                                        cursor: 'pointer',
                                        backgroundColor: '#007bff',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '5px'
                                    }}
                                >
                                    Cargar más personajes
                                </button>
                            )
                        }
                    </div>
                </div>
                
                <div style={{ flex: 1 }}>
                    <CharacterDetail character={ selectedCharacter } />
                </div>

            </div>
        </div>
    );
};