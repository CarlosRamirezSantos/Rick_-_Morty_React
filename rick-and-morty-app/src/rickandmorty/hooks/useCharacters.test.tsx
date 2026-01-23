import { renderHook, waitFor } from '@testing-library/react';
import { describe, test, expect } from 'vitest'; // 👈 IMPORTANTE
import { useCharacters } from './useCharacters';

describe('Pruebas en el hook useCharacters', () => {

    test('debe de regresar el estado inicial', () => {
        const { result } = renderHook( () => useCharacters() );
        const { characters, isLoading } = result.current;

        expect( characters.length ).toBe(0);
        expect( isLoading ).toBe(true);
    });

    test('debe de retornar un arreglo de personajes y isLoading en false', async() => {
        const { result } = renderHook( () => useCharacters() );

        // waitFor viene de testing-library, pero trabaja bien con vitest
        await waitFor(
            () => expect( result.current.characters.length ).toBeGreaterThan(0),
            { timeout: 3000 }
        );

        const { characters, isLoading } = result.current;

        expect( characters.length ).toBeGreaterThan(0);
        expect( isLoading ).toBeFalsy();
    });

});