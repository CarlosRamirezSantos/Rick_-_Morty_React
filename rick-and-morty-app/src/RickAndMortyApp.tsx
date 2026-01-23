import { useCharacters } from "./rickandmorty/hooks/useCharacters";
import { CharacterList } from "./rickandmorty/components/CharacterList";
import { CharacterDetail } from "./rickandmorty/components/CharacterDetail";
import { StatusFilter } from "./rickandmorty/components/StatusFilter";
import { LoadMoreButton } from "./rickandmorty/components/LoadMoreButton"; 
import { SearchBar } from "./shared/components/SearchBar";
import { LoadingSpinner } from "./shared/components/LoadingSpinner";
import { CustomHeader } from "./shared/components/CustomHeader";
import { ErrorMessage } from "./shared/components/ErrorMessage";

export const RickAndMortyApp = () => {

    const { 
        characters, 
        isLoading, 
        hasError, 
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
                    <StatusFilter 
                        value={ statusFilter } 
                        onChange={ handleFilterChange } 
                    />
                </div>
            </div>

            { hasError && <ErrorMessage message="Error al cargar los datos. Revisa tu conexión." /> }

            <div className="main-content">
                
                <div className="list-column">
                    <CharacterList 
                        characters={ characters } 
                        onCharacterSelect={ onCharacterSelect }
                    />

                    <div className="load-more-container">
                        { isLoading 
                            ? <LoadingSpinner />
                            : (characters.length > 0 && !hasError) && (
                                <LoadMoreButton 
                                    onClick={ handleLoadMore }
                                    disabled={ isLoading }
                                />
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