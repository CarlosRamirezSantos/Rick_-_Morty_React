import { describe, test, expect } from 'vitest';
import { render } from '@testing-library/react';
import { RickAndMortyApp } from './RickAndMortyApp';

describe('Pruebas en <RickAndMortyApp />', () => {

    test('debe de hacer match con el snapshot', () => {
        
        const { container } = render( <RickAndMortyApp /> );
        
        expect( container ).toMatchSnapshot();
        
    });

});