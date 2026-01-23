interface Props {
    value: string;
    onChange: (value: string) => void;
}

export const StatusFilter = ({ value, onChange }: Props) => {
    return (
        <select 
            value={ value }
            onChange={ (event) => onChange(event.target.value) }
            className="status-select"
        >
            <option value="">Todos</option>
            <option value="Alive">Vivos</option>
            <option value="Dead">Muertos</option>
            <option value="unknown">Desconocidos</option>
        </select>
    );
};