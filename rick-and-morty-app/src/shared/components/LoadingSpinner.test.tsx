import { render, screen } from '@testing-library/react';
import { LoadingSpinner } from './LoadingSpinner';
import { describe, test, expect} from 'vitest'; 

describe('Pruebas en <LoadingSpinner />', () => {

    test('debe de hacer match con el snapshot', () => {
        const { container } = render( <LoadingSpinner /> );
        expect( container ).toMatchSnapshot();
    });

    test('debe de mostrar el texto de "Cargando datos..."', () => {
        render( <LoadingSpinner /> );
        expect( screen.getByText('Cargando datos...') ).toBeTruthy();
    });

});