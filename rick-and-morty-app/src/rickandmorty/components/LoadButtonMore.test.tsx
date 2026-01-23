import { render, screen, fireEvent } from '@testing-library/react';
import { LoadMoreButton } from './LoadMoreButton';
import { describe, test, expect, vi, beforeEach} from 'vitest'; 

describe('Pruebas en <LoadMoreButton />', () => {

    const onClickMock = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
    });

    test('debe de hacer match con el snapshot', () => {
        const { container } = render( <LoadMoreButton onClick={onClickMock} /> );
        expect( container ).toMatchSnapshot();
    });

    test('debe de llamar a onClick cuando se hace click', () => {
        render( <LoadMoreButton onClick={onClickMock} /> );
        
        const button = screen.getByRole('button');
        fireEvent.click( button );

        expect( onClickMock ).toHaveBeenCalled();
    });

    test('debe de estar deshabilitado si se envía la prop disabled', () => {
        render( <LoadMoreButton onClick={onClickMock} disabled={true} /> );

        const button = screen.getByRole('button') as HTMLButtonElement;

        expect( button.disabled ).toBeTruthy();
    });

});