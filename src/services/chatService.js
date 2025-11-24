import axios from 'axios';

const API_URL = 'http://localhost:8080/api/chat';

export const sendMessageToGemini = async (message) => {
    try {
        const response = await axios.post(API_URL, { message });
        return response.data.response;
    } catch (error) {
        console.error("Error communicating with chatbot:", error);
        throw error;
    }
};
