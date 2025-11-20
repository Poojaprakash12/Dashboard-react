import React from 'react';

export default function RecentActivity({ items }) {
  return (
    <div className="card p-3 mb-3 bg-dark text-black">
      <h6 className="mb-3">Recent Activity</h6>
      <div className="list-group list-group-flush">
        {items?.length ? items.map((it, idx) => (
          <div key={idx} className="d-flex justify-content-between align-items-center py-2 border-bottom">
            <div>
              <div className="fw-semibold">{it.type}</div>
              <div className="small text-muted">{it.desc}</div>
            </div>
            <div className="text-success small">{it.points ?? ''}</div>
          </div>
        )) : <div className="text-muted small">No activity yet</div>}
      </div>
    </div>
  );
}
