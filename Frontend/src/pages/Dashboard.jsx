

import React from "react";

const Dashboard = () => {
  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ marginBottom: "1rem" }}>Admin Dashboard</h1>
      <p style={{ marginBottom: "2rem" }}>
        Welcome back, Admin! Here’s an overview of your website performance.
      </p>

      {/* Stats Section */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "1rem",
          marginBottom: "2rem",
        }}
      >
        <div style={cardStyle}>
          <h3>Total Products</h3>
          <p style={numberStyle}>152</p>
        </div>
        <div style={cardStyle}>
          <h3>Total Users</h3>
          <p style={numberStyle}>1,240</p>
        </div>
        <div style={cardStyle}>
          <h3>Orders Today</h3>
          <p style={numberStyle}>35</p>
        </div>
        <div style={cardStyle}>
          <h3>Revenue</h3>
          <p style={numberStyle}>₹52,000</p>
        </div>
      </div>

      {/* Recent Orders */}
      <div style={{ marginBottom: "2rem" }}>
        <h2>Recent Orders</h2>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Status</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#1001</td>
              <td>Rahul Sharma</td>
              <td style={{ color: "green" }}>Completed</td>
              <td>₹3,200</td>
            </tr>
            <tr>
              <td>#1002</td>
              <td>Anjali Gupta</td>
              <td style={{ color: "orange" }}>Pending</td>
              <td>₹2,100</td>
            </tr>
            <tr>
              <td>#1003</td>
              <td>Amit Singh</td>
              <td style={{ color: "red" }}>Cancelled</td>
              <td>₹0</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* User List */}
      <div style={{ marginBottom: "2rem" }}>
        <h2>New Users</h2>
        <ul>
          <li>Rohit Kumar – Joined 2h ago</li>
          <li>Priya Mehta – Joined 5h ago</li>
          <li>Arjun Yadav – Joined 1 day ago</li>
        </ul>
      </div>

      {/* Activity */}
      <div>
        <h2>Admin Activity</h2>
        <p>✔ Product “Smartphone Pro” added.</p>
        <p>✔ User “Rahul Sharma” order approved.</p>
        <p>⚠ Low stock alert: “Wireless Earbuds”.</p>
      </div>
    </div>
  );
};

// Styles
const cardStyle = {
  background: "#f4f4f4",
  padding: "1rem",
  borderRadius: "8px",
  textAlign: "center",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
};

const numberStyle = {
  fontSize: "1.5rem",
  fontWeight: "bold",
  marginTop: "0.5rem",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  marginTop: "1rem",
};

tableStyle.th = tableStyle.td = {
  border: "1px solid #ccc",
  padding: "0.5rem",
  textAlign: "left",
};

export default Dashboard;
