import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    console.log("Token:", token);
    if (!token) {
      navigate("/login");
      return;
    }

    const userData = localStorage.getItem("user");
    console.log("User data from localStorage:", userData);
    if (userData) {
      try {
        const parsedUser = JSON.parse(userData);
        console.log("Parsed user:", parsedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error("Error parsing user data:", error);
        // If user data is corrupted, create a default user object
        setUser({ 
          full_name: "User", 
          username: "user", 
          email: "user@example.com" 
        });
      }
    } else {
      // If no user data in localStorage, create a default user object
      console.log("No user data found, using default");
      setUser({ 
        full_name: "User", 
        username: "user", 
        email: "user@example.com" 
      });
    }
    setLoading(false);
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="auth-container">
        <div className="auth-box">
          <h2>Loading...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1> Restaurant Table Reservation System</h1>
        <button className="logout-btn" onClick={logout}>Logout</button>
      </div>

      <div className="dashboard-content">
        <div className="welcome-section">
          <h2>Welcome, {user.full_name}! </h2>
          <p className="user-info">@{user.username} | {user.email}</p>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <h3>My Reservations</h3>
            <p>View and manage your table bookings</p>
            <button className="card-btn">View Reservations</button>
          </div>

          <div className="dashboard-card">
            <h3>New Reservation</h3>
            <p>Book a table at your favorite restaurant</p>
            <button className="card-btn">Book Now</button>
          </div>

          <div className="dashboard-card">
            <h3>Restaurants</h3>
            <p>Browse available restaurants and menus</p>
            <button className="card-btn">Browse</button>
          </div>

          <div className="dashboard-card">
            <h3>My Reviews</h3>
            <p>Share your dining experiences</p>
            <button className="card-btn">View Reviews</button>
          </div>

          <div className="dashboard-card">
            <h3>Profile Settings</h3>
            <p>Update your account information</p>
            <button className="card-btn">Edit Profile</button>
          </div>

          <div className="dashboard-card">
            <h3>Notifications</h3>
            <p>Reservation reminders and updates</p>
            <button className="card-btn">View All</button>
          </div>
        </div>

        <div className="quick-stats">
          <div className="stat-item">
            <h4>0</h4>
            <p>Active Reservations</p>
          </div>
          <div className="stat-item">
            <h4>0</h4>
            <p>Past Visits</p>
          </div>
          <div className="stat-item">
            <h4>0</h4>
            <p>Favorite Restaurants</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
