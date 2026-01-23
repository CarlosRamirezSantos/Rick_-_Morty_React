import { fireEvent, render, screen } from '@testing-library/react';
import { SearchBar } from './SearchBar';
import { vi } from 'vitest';
import { describe, test, expect, beforeEach} from 'vitest'; 

describe('Pruebas en <SearchBar />', () => {

    const onSearchMock = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
    });

    test('debe de hacer match con el snapshot', () => {
        const { container } = render( <SearchBar onSearch={onSearchMock} /> );
        expect( container ).toMatchSnapshot();
    });

    test('debe de llamar a onSearch cuando el input cambia', () => {
        
        render( <SearchBar onSearch={onSearchMock} /> );
        
        const input = screen.getByRole('textbox') as HTMLInputElement;
        
        fireEvent.change( input, { target: { value: 'Rick' } } );

        expect( onSearchMock ).toHaveBeenCalledWith('Rick');
    });

});