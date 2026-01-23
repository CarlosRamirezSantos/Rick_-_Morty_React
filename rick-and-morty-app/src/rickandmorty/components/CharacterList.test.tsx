import { render, screen } from '@testing-library/react';
import { CharacterList } from './CharacterList';
import type { Character } from '../interfaces/character.interface';
import { describe, test, expect, vi} from 'vitest'; 

describe('Pruebas en <CharacterList />', () => {

    const characters: Character[] = [
        {
            id: 1,
            name: 'Rick Sanchez',
            status: 'Alive',
            species: 'Human',
            gender: 'Male',
            origin: { name: 'Earth'},
            location: { name: 'Citadel'},
            image: 'https://rick.jpg'
        },
        {
            id: 2,
            name: 'Morty Smith',
            status: 'Alive',
            species: 'Human',
            gender: 'Male',
            origin: { name: 'Earth'},
            location: { name: 'Citadel'},
            image: 'https://morty.jpg'
        }
    ];

    const onCharacterSelectMock = vi.fn();

    test('debe de hacer match con el snapshot', () => {
        
        const { container } = render( 
            <CharacterList 
                characters={characters} 
                onCharacterSelect={onCharacterSelectMock} 
            /> 
        );
        
        expect( container ).toMatchSnapshot();
    });

    test('debe de mostrar el número correcto de tarjetas (items)', () => {
        
        render( 
            <CharacterList 
                characters={characters} 
                onCharacterSelect={onCharacterSelectMock} 
            /> 
        );

        const images = screen.getAllByRole('img');
        
        expect( images.length ).toBe( characters.length );
    });

    test('debe de mostrar los nombres de los personajes', () => {
        
        render( 
            <CharacterList 
                characters={characters} 
                onCharacterSelect={onCharacterSelectMock} 
            /> 
        );

        expect( screen.getByText( characters[0].name ) ).toBeTruthy();
        expect( screen.getByText( characters[1].name ) ).toBeTruthy();
    });

});