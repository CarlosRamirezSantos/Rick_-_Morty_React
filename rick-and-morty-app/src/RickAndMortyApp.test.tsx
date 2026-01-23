import { describe, test, expect } from 'vitest';
import { render } from '@testing-library/react';
import { RickAndMortyApp } from './RickAndMortyApp';

describe('Pruebas en <RickAndMortyApp />', () => {

    test('debe de hacer match con el snapshot', () => {
        
        // Renderizamos la aplicación completa
        const { container } = render( <RickAndMortyApp /> );
        
        // Comprobamos que visualmente sea igual a la "foto" guardada
        expect( container ).toMatchSnapshot();
        
    });

});