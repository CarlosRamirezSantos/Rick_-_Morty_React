interface Props {
    message?: string;
}

export const ErrorMessage = ({ message = "Ha ocurrido un error inesperado." }: Props) => {
    return (
        <div className="error-message">
            ⚠️ { message }
        </div>
    );
};