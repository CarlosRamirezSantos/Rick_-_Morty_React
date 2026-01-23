import { useEffect, useRef } from 'react';

interface Props {
    onSearch: (value: string) => void;
    placeholder?: string;
}

export const SearchBar = ({ onSearch, placeholder = "Buscar..." }: Props) => {

    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    return (
        <div className="search-bar-container">
            <input 
                ref={ inputRef }
                type="text" 
                placeholder={ placeholder }
                onChange={ (e) => onSearch(e.target.value) }
                className="search-input"
            />
        </div>
    );
};