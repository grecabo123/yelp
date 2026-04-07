import React from 'react'
import Restaurant from './pages/Restaurant'
import PrimeReact from 'primereact/api';

function App() {
    const API_URL = import.meta.env.VITE_API_BASE_URL;
    const API_KEY = import.meta.env.VITE_API_YELP;
    PrimeReact.ripple = true;
    return (
        <div>
            <Restaurant apiUrl={API_URL} apiKey={API_KEY} />
        </div>
    )
}

export default App