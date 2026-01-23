import { rickAndMortyApi } from "../api/rick-and-morty.api";
import type { Character } from '../interfaces/character.interface';
import type { RickAndMortyResponse } from "../interfaces/rick-and-morty.response";

export const getCharacters = async (page = 1, name = '', status = ''): Promise<Character[]> => {

    const params: Record<string, string> = {
        page: page.toString() 
    };

    if (name) {
        params.name = name;
    }

    if (status) {
        params.status = status;
    }

    const response = await rickAndMortyApi.get<RickAndMortyResponse>('/character', { params });

    return response.data.results.map(character => ({
        id: character.id,
        name: character.name,
        status: character.status,
        species: character.species,
        image: character.image,
        gender: character.gender,
        origin: { name: character.origin.name },
        location: { name: character.location.name }
    }));
};