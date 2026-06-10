import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";
import "../css/Dashboard.css";

function Dashboard() {
  const [stats, setStats] = useState({
    users: 0,
    trains: 0,
    bookings: 0,
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await api.get(
        "bookings/dashboard/"
      );

      setStats(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="dashboard-container">
        <h1>Admin Dashboard</h1>

        <div className="dashboard-cards">

          <div className="dashboard-card">
            <h2>{stats.users}</h2>
            <p>Total Users</p>
          </div>

          <div className="dashboard-card">
            <h2>{stats.trains}</h2>
            <p>Total Trains</p>
          </div>

          <div className="dashboard-card">
            <h2>{stats.bookings}</h2>
            <p>Total Bookings</p>
          </div>

        </div>
      </div>
    </>
  );
}

export default Dashboard;