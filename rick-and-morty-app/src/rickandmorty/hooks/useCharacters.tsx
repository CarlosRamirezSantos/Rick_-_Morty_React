import { useEffect, useRef, useState } from "react";
import { getCharacters } from "../actions/get-characters.action";
import type { Character } from "../interfaces/character.interface";

export const useCharacters = () => {

    const [characters, setCharacters] = useState<Character[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [query, setQuery] = useState(""); 
    const [statusFilter, setStatusFilter] = useState("");

    // NUEVO REQUISITO 5: Estado para el personaje seleccionado
    const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);

    // REQUISITO 7: Persistencia (useRef)
    // Guardamos cuántas veces hemos llamado a la API. 
    // Al cambiar .current, NO se repinta el componente (Requisito cumplido).
    const requestCount = useRef(0);

    const loadCharacters = async () => {
        setIsLoading(true);
        requestCount.current += 1; // Aumentamos contador silenciosamente
        console.log("Peticiones API realizadas:", requestCount.current); // Para verificar

        const newCharacters = await getCharacters(page, query, statusFilter);

        if (page === 1) {
            setCharacters(newCharacters);
        } else {
            setCharacters(prev => [...prev, ...newCharacters]);
        }
        
        setIsLoading(false);
    };

    useEffect(() => {
        loadCharacters();
    }, [page, query, statusFilter]);

    const handleLoadMore = () => setPage(prev => prev + 1);
    
    const handleSearch = (value: string) => {
        setQuery(value);
        setPage(1);
    };

    const handleFilterChange = (value: string) => {
        setStatusFilter(value);
        setPage(1);
    };

    // NUEVO MÉTODO: Para seleccionar personaje
    const onCharacterSelect = (character: Character) => {
        setSelectedCharacter(character);
    };

    return {
        characters,
        isLoading,
        statusFilter,
        selectedCharacter, // Exportamos el seleccionado
        requestCount: requestCount.current, // Exportamos el dato persistente (opcional)
        handleLoadMore,
        handleSearch,
        handleFilterChange,
        onCharacterSelect // Exportamos la función de selección
    };
};