interface Props {
    title: string;
}

export const CustomHeader = ({ title }: Props) => {
    return (
        <header className="custom-header">
            <h1>{ title }</h1>
        </header>
    );
};