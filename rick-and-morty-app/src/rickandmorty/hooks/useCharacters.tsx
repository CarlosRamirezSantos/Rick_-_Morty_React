import { useEffect, useState, useRef } from "react";
import { getCharacters } from "../actions/get-characters.action"; 
import type { Character } from "../interfaces/character.interface";

export const useCharacters = () => {

    const [characters, setCharacters] = useState<Character[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false); 
    const [statusFilter, setStatusFilter] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
    const [page, setPage] = useState(1);
    const requestCount = useRef(0);

    useEffect(() => {
        
        const loadCharacters = async () => {
            setIsLoading(true);
            setHasError(false);

            try {

                requestCount.current += 1;
                console.log(`Petición API número: ${requestCount.current}`);

                const newCharacters = await getCharacters(page, statusFilter, searchTerm);
                
                if (page === 1) {
                    setCharacters(newCharacters);
                } else {
                    setCharacters(prev => [...prev, ...newCharacters]);
                }
            } catch (error) {

                setHasError(true);
                console.error("Error cargando personajes:", error);
            } finally {
                setIsLoading(false);
            }
        };

        loadCharacters();

    }, [page, statusFilter, searchTerm]);

    const handleSearch = (value: string) => {
        setSearchTerm(value);
        setPage(1);
    };

    const handleFilterChange = (value: string) => {
        setStatusFilter(value);
        setPage(1);
    };

    const handleLoadMore = () => {
        setPage(prev => prev + 1);
    };

    const onCharacterSelect = (character: Character) => {
        setSelectedCharacter(character);
    };

    return {
        characters,
        isLoading,
        hasError, 
        statusFilter,
        selectedCharacter,
        handleSearch,
        handleFilterChange,
        handleLoadMore,
        onCharacterSelect
    };
};