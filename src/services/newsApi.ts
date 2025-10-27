import axios from 'axios';

const NEWS_API_URL = 'https://api.spaceflightnewsapi.net/v4/articles?limit=10';

export const fetchNewsArticles = async () => {
    try {
        const response = await axios.get(NEWS_API_URL);
        return response.data;
    } catch (error) {
        console.error('Error fetching news articles:', error);
        throw error;
    }
};