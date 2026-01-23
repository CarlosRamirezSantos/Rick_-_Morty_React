import { rickAndMortyApi } from "../api/rick-and-morty.api"; // Ojo a la mayúscula, revisa cómo llamaste al archivo
import type { Character } from '../interfaces/character.interface';
import type { RickAndMortyResponse } from "../interfaces/rick-and-morty.response";

// Definimos valores por defecto en los paréntesis (Estilo compañero)
export const getCharacters = async (page = 1, name = '', status = ''): Promise<Character[]> => {
   
    // 1. Creamos el objeto solo con la página (que siempre es obligatoria)
    // Convertimos page a string para que encaje con el tipo Record (opcional, pero estricto)
    const params: Record<string, string> = {
        page: page.toString() 
    };

    // 2. Si hay texto de búsqueda, lo añadimos
    if (name) {
        params.name = name;
    }

    // 3. Si hay estado (y no está vacío), lo añadimos
    if (status) {
        params.status = status;
    }

    // 4. Llamada a la API
    const response = await rickAndMortyApi.get<RickAndMortyResponse>('/character', { params });

    // 5. Mapeo (Limpieza de datos)
    // Quitamos 'gender' si no lo pusiste en tu interfaz Character.
    return response.data.results.map(character => ({
        id: character.id,
        name: character.name,
        status: character.status, // TypeScript sabe que es 'Alive' | 'Dead' | ... gracias a nuestra interfaz
        species: character.species,
        image: character.image
    }));
};