import { useState } from "react";
import axios from "axios";
import WeatherCard from "./components/WeatherCard";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const getWeather = async () => {
    try {
      setError("");
      setWeather(null);
      setLoading(true);

      const geoRes = await axios.get(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
      );

      if (!geoRes.data.results || geoRes.data.results.length === 0) {
        setError("❌ City not found!");
        setLoading(false);
        return;
      }

      const { latitude, longitude, name, country } = geoRes.data.results[0];

      const weatherRes = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );

      setWeather({ ...weatherRes.data.current_weather, name, country });
    } catch (err) {
      setError("⚠️ Something went wrong. Try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-sky-400 to-blue-600 px-4">
      <h1 className="text-4xl font-extrabold text-white drop-shadow mb-8">
        🌤 Weather Now
      </h1>

      <div className="flex w-full max-w-md gap-2">
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="flex-1 px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
        <button
          onClick={getWeather}
          className="px-5 py-2 bg-yellow-400 text-black font-semibold rounded-xl hover:bg-yellow-500 transition shadow-md"
        >
          Search
        </button>
      </div>

      {loading && <p className="text-white mt-6">⏳ Fetching weather...</p>}
      {error && <p className="text-red-200 font-semibold mt-6">{error}</p>}

      {weather && (
        <div className="mt-8">
          <WeatherCard
            city={`${weather.name}, ${weather.country}`}
            weather={weather}
          />
        </div>
      )}
    </div>
  );
}
