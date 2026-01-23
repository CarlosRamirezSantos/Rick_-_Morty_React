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
        <div className="app-container">
            
            <CustomHeader title="Rick and Morty App" />

            <div className="filters-container">
                <div className="search-wrapper">
                    <SearchBar onSearch={ handleSearch } />
                </div>
                
                <div className="filter-wrapper">
                    <select 
                        value={ statusFilter }
                        onChange={ (e) => handleFilterChange(e.target.value) }
                        className="status-select"
                    >
                        <option value="">Todos</option>
                        <option value="Alive">Vivos</option>
                        <option value="Dead">Muertos</option>
                        <option value="unknown">Desconocidos</option>
                    </select>
                </div>
            </div>

            <div className="main-content">
                
                <div className="list-column">
                    <CharacterList 
                        characters={ characters } 
                        onCharacterSelect={ onCharacterSelect }
                    />

                    <div className="load-more-container">
                        { isLoading 
                            ? <LoadingSpinner />
                            : characters.length > 0 && (
                                <button 
                                    onClick={ handleLoadMore }
                                    className="btn-primary"
                                >
                                    Cargar más personajes
                                </button>
                            )
                        }
                    </div>
                </div>
                
                <div className="detail-column">
                    <CharacterDetail character={ selectedCharacter } />
                </div>

            </div>
        </div>
    );
};