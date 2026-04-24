import React from 'react';

const FlightCard = ({ flight }) => {
  const getStatusClass = (status) => {
    switch (status) {
      case 'On Time': return 'status-on-time';
      case 'Boarding': return 'status-boarding';
      case 'Delayed': return 'status-delayed';
      case 'Landed':
      case 'Departed': return 'status-past';
      default: return '';
    }
  };

  return (
    <div className="flight-card">
      <div className="flight-info-top">
        <span className="flight-number">{flight.flightNumber}</span>
        <span className="airline-name">{flight.airline}</span>
      </div>
      
      <div className="flight-route">
        <div className="route-point">
          <span className="city">{flight.origin}</span>
        </div>
        <div className="route-arrow">✈</div>
        <div className="route-point">
          <span className="city">{flight.destination}</span>
        </div>
      </div>

      <div className="flight-details-grid">
        <div className="detail">
          <span className="label">Time</span>
          <span className="value">{flight.scheduledTime}</span>
        </div>
        <div className="detail">
          <span className="label">Terminal</span>
          <span className="value">{flight.terminal}</span>
        </div>
        <div className="detail">
          <span className="label">Gate</span>
          <span className="value">{flight.gate}</span>
        </div>
      </div>

      <div className={`status-badge ${getStatusClass(flight.status)}`}>
        {flight.status}
        {flight.status === 'Delayed' && <span className="delay-mins"> (+{flight.delay}m)</span>}
      </div>
    </div>
  );
};

export default FlightCard;
