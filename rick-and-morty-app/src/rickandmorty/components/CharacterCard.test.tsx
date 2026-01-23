import { render, screen, fireEvent } from '@testing-library/react';
import { describe, test, expect, vi } from 'vitest'; 
import { CharacterItem } from './CharacterCard';
import type { Character } from '../interfaces/character.interface';


describe('Pruebas en <CharacterCard />', () => {

    const character: Character = {
        id: 1,
        name: 'Rick Sanchez',
        status: 'Alive',
        species: 'Human',
        image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
        gender: 'Male',
        origin: { name: 'Earth (C-137)' },
        location: { name: 'Earth (Replacement Dimension)' }
    };

    const onClickMock = vi.fn(); 

    test('debe de hacer match con el snapshot', () => {
        const { container } = render( 
            <CharacterItem character={character} onClick={onClickMock} /> 
        );
        expect( container ).toMatchSnapshot();
    });

    test('debe de mostrar la imagen con el URL y el ALT indicado', () => {
        render( <CharacterItem character={character} onClick={onClickMock} /> );
        
        const { src, alt } = screen.getByRole('img') as HTMLImageElement;
        expect( src ).toBe( character.image );
        expect( alt ).toBe( character.name );
    });

    test('debe de mostrar el nombre del componente', () => {
        render( <CharacterItem character={character} onClick={onClickMock} /> );
        expect( screen.getByText( character.name ) ).toBeTruthy();
    });

    test('debe de llamar a onClick al hacer click', () => {
        render( <CharacterItem character={character} onClick={onClickMock} /> );

        const image = screen.getByRole('img');
        fireEvent.click( image );

        expect( onClickMock ).toHaveBeenCalledTimes(1);
        expect( onClickMock ).toHaveBeenCalledWith( character );
    });

});