import { useState } from "react";


const SearchWeather = () => {
  const [weather, setWeather] = useState(null);
  const [change, setChange] = useState("");
  const [error, setError] = useState("");
  const [bgImage, setBgImage] = useState("default");

  const api = {
    key: "84a91d53b4be7963cf2f60d71c980ea6",
    url: "https://api.openweathermap.org/data/2.5/weather",
  };

  const weatherBackgrounds = {
    Clear:
      "url('https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1920&q=80')",
    Clouds:
      "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80')",
    Rain:
      "url('https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1920&q=80')",
    Snow:
      "url('https://images.unsplash.com/photo-1608889175123-6784d8de72ef?auto=format&fit=crop&w=1920&q=80')",
    Thunderstorm:
      "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1920&q=80')",
    Mist:
      "url('https://images.unsplash.com/photo-1485217988980-11786ced9454?auto=format&fit=crop&w=1920&q=80')",
    default:
      "url('https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1920&q=80')",
  };

  function getWeather() {
    if (!change) {
      setError("Please enter a city name 🌍");
      setWeather(null);
      return;
    }

    fetch(`${api.url}?q=${change}&appid=${api.key}&units=metric`)
      .then((res) => {
        if (!res.ok) throw new Error("City not found");
        return res.json();
      })
      .then((data) => {
        setWeather(data);
        setError("");
        let mainWeather = data.weather[0].main;
        setBgImage(weatherBackgrounds[mainWeather] || weatherBackgrounds.default);
      })
      .catch(() => {
        setError("City not found ");
        setWeather(null);
        setBgImage(weatherBackgrounds.default);
      });
  }

  return (
    <div
      className="weather-container"
      style={{ backgroundImage: bgImage }}
    >
      <div className="overlay">
        <h1 className="title">🌍 Weather Report</h1>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city name..."
            onChange={(e) => setChange(e.target.value)}
            className="search-input"
          />
          <button onClick={getWeather} className="search-btn">
            Search 🔍
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        {!weather && !error && (
          <p className="instruction">loading!!...</p>
        )}

        {weather && (
          <div className="weather-card fade-in">
            <h2>{weather.name}</h2>
            <p className="temp">{Math.round(weather.main.temp)}°C</p>
            <p className="desc">{weather.weather[0].description}</p>
            <p>Humidity: {weather.main.humidity}%</p>
            <p>Wind: {weather.wind.speed} m/s</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchWeather;
