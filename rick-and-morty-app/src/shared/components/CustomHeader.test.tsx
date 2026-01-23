import { render, screen } from '@testing-library/react';
import { CustomHeader } from './CustomHeader';
import { describe, test, expect} from 'vitest'; 

describe('Pruebas en <CustomHeader />', () => {

    test('debe de hacer match con el snapshot', () => {
        const { container } = render( <CustomHeader title="Rick and Morty" /> );
        expect( container ).toMatchSnapshot();
    });

    test('debe de mostrar el título enviado por props', () => {
        const title = 'Hola Mundo';
        render( <CustomHeader title={title} /> );

        expect( screen.getByRole('heading', { level: 1 }).innerHTML ).toContain( title );
    });

});