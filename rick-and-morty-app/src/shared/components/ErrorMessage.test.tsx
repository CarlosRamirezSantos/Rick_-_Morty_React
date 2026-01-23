import { render, screen } from '@testing-library/react';
import { ErrorMessage } from './ErrorMessage';
import { describe, test, expect} from 'vitest'; 

describe('Pruebas en <ErrorMessage />', () => {

    test('debe de hacer match con el snapshot', () => {
        const { container } = render( <ErrorMessage /> );
        expect( container ).toMatchSnapshot();
    });

    test('debe de mostrar el mensaje por defecto', () => {
        render( <ErrorMessage /> );
        expect( screen.getByText(/Ha ocurrido un error inesperado/i) ).toBeTruthy();
    });

    test('debe de mostrar el mensaje personalizado', () => {
        const msg = "Error de conexión 500";
        render( <ErrorMessage message={msg} /> );

        expect( screen.getByText(`⚠️ ${msg}`) ).toBeTruthy();
    });

    test('debe de tener la clase CSS error-message', () => {
        const { container } = render( <ErrorMessage /> );
        
        const div = container.querySelector('div');
        expect( div?.className ).toContain('error-message');
    });

});