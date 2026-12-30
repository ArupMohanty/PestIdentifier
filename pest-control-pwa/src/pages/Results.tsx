import React from 'react';
import { useLocation } from 'react-router-dom';

const Results: React.FC = () => {
    const location = useLocation();
    const { pest, quote } = location.state || { pest: 'Unknown', quote: 'N/A' };

    return (
        <div className="results-container">
            <h1>Pest Identification Results</h1>
            <h2>Pest Identified: {pest}</h2>
            <h3>Estimated Quote: {quote}</h3>
            <p>Thank you for using our service! If you have any questions or need further assistance, please contact us.</p>
        </div>
    );
};

export default Results;