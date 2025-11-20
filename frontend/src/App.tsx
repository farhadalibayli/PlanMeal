import React from 'react';
import HomePage from './pages/HomePage.tsx'; // Explicitly specifying the .tsx extension

const App: React.FC = () => {
    return (
        <React.StrictMode>
            <HomePage />
        </React.StrictMode>
    );
};

export default App;