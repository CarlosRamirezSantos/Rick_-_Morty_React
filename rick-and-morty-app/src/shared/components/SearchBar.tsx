import { useEffect, useRef } from 'react';

interface Props {
    onSearch: (value: string) => void;
    placeholder?: string;
}

export const SearchBar = ({ onSearch, placeholder = "Buscar..." }: Props) => {

    const inputRef = useRef<HTMLInputElement>(null);

    // Requisito: Foco automático al entrar
    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    return (
        <div className="search-bar-container" style={{ margin: '0 0 20px 0' }}>
            <input 
                ref={ inputRef }
                type="text" 
                placeholder={ placeholder }
                onChange={ (e) => onSearch(e.target.value) }
                style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid #ccc',
                    fontSize: '1rem'
                }}
            />
        </div>
    );
};