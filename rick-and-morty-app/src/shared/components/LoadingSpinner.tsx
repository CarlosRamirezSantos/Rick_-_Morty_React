export const LoadingSpinner = () => {
    return (
        <div style={{ textAlign: 'center', padding: '20px', color: '#007bff' }}>
            <div className="spinner"></div>
            <p>Cargando datos...</p>
            {/* Si tienes un CSS global, mejor pon esto allí */}
            <style>{`
                .spinner {
                    border: 4px solid #f3f3f3;
                    border-top: 4px solid #3498db;
                    border-radius: 50%;
                    width: 30px;
                    height: 30px;
                    animation: spin 1s linear infinite;
                    margin: 0 auto 10px;
                }
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
};