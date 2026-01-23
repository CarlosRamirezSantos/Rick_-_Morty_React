import { render, screen, fireEvent } from '@testing-library/react';
import { StatusFilter } from './StatusFilter';
import { describe, test, expect, vi} from 'vitest'; 

describe('Pruebas en <StatusFilter />', () => {

    const onChangeMock = vi.fn();

    test('debe de mostrar el valor seleccionado correctamente', () => {
        render( <StatusFilter value="Alive" onChange={onChangeMock} /> );
        
        const select = screen.getByRole('combobox') as HTMLSelectElement;
        expect( select.value ).toBe('Alive');
    });

    test('debe de llamar a onChange cuando se cambia la opción', () => {
        render( <StatusFilter value="" onChange={onChangeMock} /> );
        
        const select = screen.getByRole('combobox');
      
        fireEvent.change( select, { target: { value: 'Dead' } } );

        expect( onChangeMock ).toHaveBeenCalledWith('Dead');
    });

    test('debe de hacer match con el snapshot', () => {
        const { container } = render( <StatusFilter value="" onChange={onChangeMock} /> );
        expect( container ).toMatchSnapshot();
    });

});