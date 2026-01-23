interface Props {
    title: string;
}

export const CustomHeader = ({ title }: Props) => {
    return (
        <header style={{ 
            textAlign: 'center', 
            marginBottom: '30px', 
            paddingBottom: '20px', 
            borderBottom: '1px solid #eee' 
        }}>
            <h1 style={{ fontSize: '2.5rem', color: '#333' }}>{ title }</h1>
        </header>
    );
};