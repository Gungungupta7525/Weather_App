export default function WeatherCard({ city, weather }) {
  return (
    <div className="bg-white shadow-2xl rounded-2xl p-6 text-center w-72 transform hover:scale-105 transition">
      <h2 className="text-xl font-bold text-gray-800 mb-2">{city}</h2>
      <p className="text-5xl font-extrabold text-blue-600 mb-2">
        {weather.temperature}°C
      </p>
      <p className="text-gray-600">💨 Wind: {weather.windspeed} km/h</p>
      <p className="text-gray-600">🧭 Direction: {weather.winddirection}°</p>
    </div>
  );
}
