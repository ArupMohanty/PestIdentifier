import axios from 'axios';
import { Pest, QuoteRequest } from '../types'; // Import types

const API_BASE_URL = 'https://api.pestcontrol.com'; // Replace with your actual API base URL

// Use the Pest type for the response
export const fetchPestInfo = async (pestId: number): Promise<Pest> => {
    try {
        const response = await axios.get(`${API_BASE_URL}/pests/${pestId}`);
        return response.data;
    } catch (error) {
        // It's better to let the caller handle the error message
        console.error('Error fetching pest information:', error);
        throw error;
    }
};

// Use the QuoteRequest type for the payload
export const submitQuoteRequest = async (quoteData: QuoteRequest): Promise<any> => {
    try {
        const response = await axios.post(`${API_BASE_URL}/quotes`, quoteData);
        return response.data;
    } catch (error) {
        console.error('Error submitting quote request:', error);
        throw error;
    }
};