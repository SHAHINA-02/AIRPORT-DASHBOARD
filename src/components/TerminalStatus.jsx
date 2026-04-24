import React from 'react';

const TerminalStatus = ({ data }) => {
  if (!data || !data.terminals) return null;

  const getProgressColor = (percentage) => {
    if (percentage < 40) return '#4caf50'; // green
    if (percentage < 70) return '#ffeb3b'; // yellow
    return '#f44336'; // red
  };

  return (
    <div className="terminal-status-container">
      <h2 className="section-title gold-text">Terminal Crowd Levels</h2>
      <div className="terminals-grid">
        {data.terminals.map((terminal, idx) => (
          <div key={idx} className="terminal-row">
            <div className="terminal-meta">
              <span className="terminal-name">{terminal.name}</span>
              <span className="crowd-label" style={{ color: getProgressColor(terminal.percentage) }}>
                {terminal.crowd}
              </span>
              <span className="wait-time">Est. Wait: {terminal.waitTime}m</span>
            </div>
            <div className="progress-bg">
              <div 
                className="progress-bar" 
                style={{ 
                  width: `${terminal.percentage}%`, 
                  backgroundColor: getProgressColor(terminal.percentage),
                  boxShadow: `0 0 10px ${getProgressColor(terminal.percentage)}`
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TerminalStatus;
