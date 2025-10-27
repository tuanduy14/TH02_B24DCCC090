import axios from 'axios';

const BASE_URL = 'https://wttr.in/';

export const fetchWeatherData = async (city: string) => {
    try {
        const response = await axios.get(`${BASE_URL}${city}?format=j1`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching weather data');
    }
};