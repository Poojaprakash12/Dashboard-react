import React from 'react';

export default function MiniCard({ title, value, subtitle, icon }) {
  return (
    <div className="mini-card card text-black bg-dark p-3 mb-3">
      <div className="d-flex align-items-center">
        <div className="me-3 mini-card-icon">{icon}</div>
        <div>
          <div className="text-muted small">{title}</div>
          <div className="h5 mb-0">{value}</div>
          {subtitle && <div className="small text-muted">{subtitle}</div>}
        </div>
      </div>
    </div>
  );
}
