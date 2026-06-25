import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div>
        <h2>Admin Panel</h2>
        <p>Product Management System</p>
      </div>

      <div className="nav-links">
        <Link to="/admin">Dashboard</Link>
        <Link to="/admin/products">Products</Link>

        <span className="admin-name">{user?.name || "Admin"}</span>

        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;