import React from 'react';

function Alerts({ alerts }) {
  return (
    <div className="alerts">
      <h2>Alerts</h2>
      <ul>
        {alerts.map(alert => (
          <li key={alert.id}>
            {alert.message} ({alert.type}) on {alert.date}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Alerts;
