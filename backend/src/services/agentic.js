import axios from 'axios';

const AGENTIC_API_URL = process.env.AGENTIC_API_URL;

export const fetchOptimizationData = async () => {
    try {
        const response = await axios.get(`${AGENTIC_API_URL}/optimization`);
        return response.data;
    } catch (error) {
        console.error('Error fetching optimization data:', error);
        throw error;
    }
};

export const updateResourceUsage = async (resourceId, usageData) => {
    try {
        const response = await axios.put(`${AGENTIC_API_URL}/resources/${resourceId}`, usageData);
        return response.data;
    } catch (error) {
        console.error('Error updating resource usage:', error);
        throw error;
    }
};