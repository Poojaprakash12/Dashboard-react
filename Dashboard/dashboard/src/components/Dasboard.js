import React, { useState, useEffect } from 'react';
import MiniCard from './MiniCard';
import RecentActivity from './RecentActivity';
import WeeklyChart from './WeeklyChart';
import SetGoal from './SetGoal';
import '../styles/dashboard.css';
// import API from '../api';

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [recent, setRecent] = useState([]);
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    // UI only: if you have backend, replace with real fetches
    // Example UI mock:
    setSummary({ total: 240, text: 'You are doing GREAT' });
    setRecent([
      { type: 'Electricity', desc: '350 kg this month', points: '350 n2c' },
      { type: 'Transportation', desc: '680 kg monthly', points: '680 n2c' }
    ]);
    setChartData({ labels: ['Nov','Dec','Jan','Feb','Mar'], values: [2.5,7.5,3.0,9.0,5.0] });
  }, []);

  return (
    <div className="dashboard-wrapper container py-4">
      <div className="row gy-3">
        <div className="col-12">
            <h3>Dashboard</h3>
          <div className="card p-3 bg-dark text-black d-flex justify-content-between align-items-center">
            <div>
              {/* <div className="small text-muted">Dashboard</div> */}
              
              <div className="h5 mb-0">CO₂ calculated:<span className="text-success h4 ms-2">{summary?.total}kg</span></div>
              <div className="small text-muted ">{summary?.text}</div>
            </div>
            {/* <div className="hamburger">≡</div> */}
          </div>
        </div>

        <div className="col-12 col-md-6">
          <MiniCard title="Electricity" value="350 kg" subtitle="this month" icon="🔌" />
          <MiniCard title="Water" value="180 kg" subtitle="this month" icon="💧" />
        </div>

        <div className="col-12 col-md-6">
          <WeeklyChart dataPoints={chartData} />
        </div>

        <div className="col-12 col-md-6">
          <RecentActivity items={recent} />
        </div>

        <div className="col-12 col-md-6">
          <SetGoal currentGoal={800} />
        </div>
      </div>
    </div>
  );
}
