import React, { useState } from 'react';

export default function SetGoal({ currentGoal }) {
  const [goal, setGoal] = useState('');
  const [msg, setMsg] = useState('');
  const save = () => {
    // UI only now — if later integrate, call API
    setMsg('Goal saved (UI-only)');
    setGoal('');
  };
  return (
    <div className="card p-3 bg-dark text-black">
      <h6 className="mb-2">Set Goal</h6>
      {currentGoal && <div className="text-success mb-2">Current: {currentGoal} kg / month</div>}
      <div className="d-flex gap-2">
        <input className="form-control form-control-sm" placeholder="e.g. 800" value={goal} onChange={e=>setGoal(e.target.value)} />
        <button className="btn btn-success btn-sm" onClick={save}>Save</button>
      </div>
      {msg && <div className="small mt-2 text-muted">{msg}</div>}
    </div>
  );
}
