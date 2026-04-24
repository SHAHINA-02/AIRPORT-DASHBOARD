import React, { useState, useEffect } from 'react';
import LiveBadge from './components/LiveBadge';
import WeatherWidget from './components/WeatherWidget';
import FlightCard from './components/FlightCard';
import TerminalStatus from './components/TerminalStatus';
import './App.css';

function App() {
  const [flights, setFlights] = useState([]);
  const [weather, setWeather] = useState(null);
  const [terminals, setTerminals] = useState(null);
  const [countdown, setCountdown] = useState(10);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [flightsRes, weatherRes, terminalRes] = await Promise.all([
        fetch('/api/flights'),
        fetch('/api/weather'),
        fetch('/api/terminal')
      ]);
      
      const flightsData = await flightsRes.json();
      const weatherData = await weatherRes.json();
      const terminalData = await terminalRes.json();

      setFlights(flightsData);
      setWeather(weatherData);
      setTerminals(terminalData);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
    
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          fetchData();
          return 10;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>
        <p className="gold-text">Initializing Dashboard...</p>
      </div>
    );
  }

  const departures = flights.filter(f => f.type === 'Departure');
  const arrivals = flights.filter(f => f.type === 'Arrival');

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-left">
          <h1>✈ Dubai Airport Live</h1>
          <LiveBadge />
        </div>
        <div className="refresh-timer">
          Refreshing in <span className="gold-text">{countdown}s</span>
        </div>
      </header>

      <main className="dashboard-content">
        <section className="weather-section">
          <WeatherWidget data={weather} />
        </section>

        <section className="flights-section">
          <h2 className="section-title gold-text">Departures</h2>
          <div className="flights-grid">
            {departures.map(flight => (
              <FlightCard key={flight.id} flight={flight} />
            ))}
          </div>
        </section>

        <section className="flights-section">
          <h2 className="section-title gold-text">Arrivals</h2>
          <div className="flights-grid">
            {arrivals.map(flight => (
              <FlightCard key={flight.id} flight={flight} />
            ))}
          </div>
        </section>

        <section className="terminal-section">
          <TerminalStatus data={terminals} />
        </section>
      </main>

      <footer className="dashboard-footer">
        <p>Data simulated for portfolio purposes · LUXURY EDITION</p>
      </footer>
    </div>
  );
}

export default App;
