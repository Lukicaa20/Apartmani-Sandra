import React from "react";
import "../style/Hero.scss";

const Hero = ({ weather }) => {
  console.log(weather);
  let infoItems = weather
    ? [
        `🌡️ Temperature: ${weather.temperature}°C`,
        `💨 Wind speed: ${weather.windspeed} m/s`,
        `🧭 Wind direction: ${weather.winddirection}°`,
        weather.is_day ? "☀️ Daytime" : "🌙 Nighttime",
      ]
    : null;

  console.log(infoItems);
  return (
    <div className="hero">
      <div className="hero-weather">
        {weather ? (
          <div className="weather-card">
            <p>
              <strong>🌡 Temperature:</strong> {weather.temperature} °C
            </p>
            <p>
              <strong>💨 Windspeed:</strong> {weather.windspeed} km/h
            </p>
            <p>
              <strong>🧭 Wind direction:</strong> {weather.winddirection}°
            </p>
            <p>
              <strong>☀️ Day/Night:</strong> {weather.is_day ? "Day" : "Night"}
            </p>
          </div>
        ) : (
          <p>Loading weather...</p>
        )}
      </div>
    </div>
  );
};

export default Hero;
