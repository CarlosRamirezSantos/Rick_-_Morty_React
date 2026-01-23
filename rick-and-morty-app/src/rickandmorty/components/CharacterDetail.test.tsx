import { render, screen } from '@testing-library/react';
import { CharacterDetail } from './CharacterDetail';
import type { Character } from '../interfaces/character.interface';
import { describe, test, expect} from 'vitest'; 

describe('Pruebas en <CharacterDetail />', () => {

    const character: Character = {
        id: 1,
        name: 'Rick Sanchez',
        status: 'Alive',
        species: 'Human',
        gender: 'Male',
        origin: {
            name: 'Earth (C-137)',
        },
        location: {
            name: 'Citadel of Ricks',
        },
        image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
    };

    test('debe de mostrar el mensaje de "Selecciona un personaje" cuando character es null', () => {
        
        const { container } = render( <CharacterDetail character={null} /> );
        
        expect( screen.getByText('Selecciona un personaje') ).toBeTruthy();
        expect( screen.getByText('Haz clic en una tarjeta para ver sus detalles aquí.') ).toBeTruthy();
        
        expect( container ).toMatchSnapshot();
    });

    test('debe de mostrar la información completa del personaje si existe', () => {
        
        const { container } = render( <CharacterDetail character={character} /> );

        expect( screen.getByText( character.name ) ).toBeTruthy();
        expect( screen.getByText( character.status ) ).toBeTruthy();
        expect( screen.getByText( character.species ) ).toBeTruthy();
        expect( screen.getByText( character.origin.name ) ).toBeTruthy();
        expect( screen.getByText( character.location.name ) ).toBeTruthy();

        const img = screen.getByRole('img') as HTMLImageElement;
        expect( img.src ).toBe( character.image );
        expect( img.alt ).toBe( character.name );

        expect( container ).toMatchSnapshot();
    });

});