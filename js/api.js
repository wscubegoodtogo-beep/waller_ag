const API_KEY = 'URXOdXa2MF7eatueJ8j4sktPpQlsFIjzLEyjWEkQeAKtt8lxJ6bwYivc';
const BASE_URL = 'https://api.pexels.com/v1';

const getHeaders = () => ({
    'Authorization': API_KEY
});

export const fetchWallpapers = async (query = '', page = 1, orientation = '') => {
    try {
        let url;
        const perPage = 20;
        
        if (query) {
            url = `${BASE_URL}/search?query=${encodeURIComponent(query)}&per_page=${perPage}&page=${page}`;
            if (orientation) {
                url += `&orientation=${orientation}`;
            }
        } else {
            // For curated, orientation is not directly supported, so if there's no query but an orientation is selected, we inject a generic query
            if (orientation) {
                url = `${BASE_URL}/search?query=background&orientation=${orientation}&per_page=${perPage}&page=${page}`;
            } else {
                url = `${BASE_URL}/curated?per_page=${perPage}&page=${page}`;
            }
        }

        const response = await fetch(url, { headers: getHeaders() });
        
        if (!response.ok) {
            throw new Error(`Error: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error("Failed to fetch wallpapers:", error);
        throw error;
    }
};
