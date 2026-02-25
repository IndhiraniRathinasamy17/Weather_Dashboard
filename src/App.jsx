import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [city, setCity] = useState("Delhi");
  const [date, setDate] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "4fa205a72bee43b5bde60205262502";

  const fetchWeatherByDate = async () => {
    try {
      setError("");
      setWeather(null);

      if (!date) {
        setError("Please select a date");
        return;
      }

      const response = await axios.get(
        "https://api.weatherapi.com/v1/history.json",
        {
          params: {
            key: API_KEY,
            q: city,
            dt: date,
          },
        }
      );

      const data = response.data.forecast.forecastday[0];

      setWeather({
        location: response.data.location.name,
        condition: data.day.condition.text,
        temp: data.day.avgtemp_c,
        humidity: data.day.avghumidity,
        pressure: data.day.totalprecip_mm,
        max: data.day.maxtemp_c,
        min: data.day.mintemp_c,
      });

    } catch (err) {
      console.log(err.response?.data);
      setError("Failed to fetch weather data");
    }
  };

    return (
    <div>
      <h1>Sky Log🩵</h1>
      <h3><i>🫧Revisiting the skies of yesterday☀️.</i></h3>

      {/* Wrapping inputs in a div forces the card below them */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="input"
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="input"
        />

        <button onClick={fetchWeatherByDate} className="button">
          Search Weather
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="card">
          <h2>{weather.location}</h2>
          <p><strong>Condition:</strong> {weather.condition}</p>
          <p><strong>Temperature&#x1F321;:</strong> {weather.temp} °C</p>
          <p><strong>min Temperature🥶:</strong> {weather.min} °C</p>
          <p><strong>max Temperature🥵:</strong> {weather.max} °C</p>
          <p><strong>Pressure:</strong> {weather.pressure} °C</p>
          <p><strong>Humidity:</strong> {weather.humidity} %</p>
        </div>
      )}
    </div>
  );
}

export default App;