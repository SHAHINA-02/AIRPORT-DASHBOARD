import React from 'react';

const WeatherWidget = ({ data }) => {
  if (!data) return null;

  return (
    <div className="weather-widget">
      <div className="weather-header">
        <h3>Dubai Skyline 🌆</h3>
        <span className="condition-tag">{data.condition}</span>
      </div>
      <div className="weather-main">
        <h1 className="temp-display">{data.temp}°C</h1>
        <div className="weather-details">
          <div className="detail-item">
            <span className="label">Feels Like</span>
            <span className="value">{data.feelsLike}°C</span>
          </div>
          <div className="detail-item">
            <span className="label">Humidity</span>
            <span className="value">{data.humidity}%</span>
          </div>
          <div className="detail-item">
            <span className="label">Wind</span>
            <span className="value">{data.wind}</span>
          </div>
          <div className="detail-item">
            <span className="label">UV Index</span>
            <span className="value gold-text">{data.uvIndex}</span>
          </div>
        </div>
      </div>
      <div className="sun-times">
        <span>🌅 Sunrise: {data.sunrise}</span>
        <span>🌇 Sunset: {data.sunset}</span>
      </div>
    </div>
  );
};

export default WeatherWidget;
