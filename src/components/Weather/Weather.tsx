import React, { useState } from 'react';
import axios from 'axios';

const Weather: React.FC = () => {
    const [city, setCity] = useState<string>('');
    const [weatherData, setWeatherData] = useState<any>(null);
    const [error, setError] = useState<string>('');

    const fetchWeather = async () => {
        if (!city) return;

        try {
            const response = await axios.get(`https://wttr.in/${city}?format=j1`);
            setWeatherData(response.data);
            setError('');
        } catch (err) {
            setError('Could not fetch weather data. Please try again.');
            setWeatherData(null);
        }
    };

    return (
        <div>
            <h1>Weather Application</h1>
            <input
                type="text"
                placeholder="Enter city name"
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />
            <button onClick={fetchWeather}>Get Weather</button>

            {error && <p>{error}</p>}

            {weatherData && (
                <div>
                    <h2>Weather in {city}</h2>
                    <p>Temperature: {weatherData.current_condition[0].temp_C} °C</p>
                    <p>Condition: {weatherData.current_condition[0].weatherDesc[0].value}</p>
                </div>
            )}
        </div>
    );
};

export default Weather;