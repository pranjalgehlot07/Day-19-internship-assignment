import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalRevenue: 0
  });

  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const { data } = await API.get("/admin/dashboard/stats");
      setStats(data);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <>
      <Navbar />

      <main className="container">
        <div className="page-header">
          <h1>Dashboard Statistics</h1>
          <p>Overview of users, orders, products, and revenue.</p>
        </div>

        {loading ? (
          <h3>Loading dashboard...</h3>
        ) : (
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Users</h3>
              <p>{stats.totalUsers}</p>
            </div>

            <div className="stat-card">
              <h3>Total Orders</h3>
              <p>{stats.totalOrders}</p>
            </div>

            <div className="stat-card">
              <h3>Total Products</h3>
              <p>{stats.totalProducts}</p>
            </div>

            <div className="stat-card">
              <h3>Total Revenue</h3>
              <p>₹{stats.totalRevenue}</p>
            </div>
          </div>
        )}
      </main>
    </>
  );
};

export default Dashboard;