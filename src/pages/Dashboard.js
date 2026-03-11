import React, { useEffect, useState } from "react";
import "./Dashboard.css";

export default function Dashboard() {

  const [stats, setStats] = useState({
    total_requests: 0,
    toxic: 0,
    non_toxic: 0
  });

  useEffect(() => {

    fetch("http://127.0.0.1:8000/stats")
      .then(res => res.json())
      .then(data => setStats(data));

  }, []);

  return (

    <div className="dashboard-container">

      <h1>System Analytics Dashboard</h1>

      <div className="dashboard-grid">

        <div className="dash-card">
          <h3>Total Requests</h3>
          <p>{stats.total_requests}</p>
        </div>

        <div className="dash-card toxic">
          <h3>Toxic Comments</h3>
          <p>{stats.toxic}</p>
        </div>

        <div className="dash-card safe">
          <h3>Non Toxic</h3>
          <p>{stats.non_toxic}</p>
        </div>

      </div>

    </div>

  );
}