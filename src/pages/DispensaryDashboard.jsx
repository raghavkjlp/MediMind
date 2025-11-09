import React, { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

function DispensaryDashboard() {
  const [inventory] = useState([
    { name: "Paracetamol", expiry: "2025-03-12", stock: 20 },
    { name: "Amoxicillin", expiry: "2024-12-08", stock: 5 },
    { name: "Ibuprofen", expiry: "2026-01-15", stock: 12 },
    { name: "Cetrizine", expiry: "2025-08-21", stock: 9 },
  ]);

  const lowStock = inventory.filter((m) => m.stock < 10).length;
  const expiringSoon = inventory.filter(
    (m) => new Date(m.expiry) < new Date("2025-05-01")
  ).length;

  return (
    <div className="dashboard">
      <h2>Dispensary Dashboard</h2>
      <p>
        Monitor your medicine inventory, sales trends, and expiry alerts in real-time. 
        MediMind ensures every shelf is optimized and every medicine is ready for your patients.
      </p>

      {/* Small summary cards */}
      <div className="dashboard-cards">
        <div className="card">
          <h3>Total Medicines</h3>
          <p>{inventory.length}</p>
        </div>
        <div className="card">
          <h3>Low Stock Alerts</h3>
          <p style={{ color: "#e63946" }}>{lowStock}</p>
        </div>
        <div className="card">
          <h3>Expiring Soon</h3>
          <p style={{ color: "#ff9f1c" }}>{expiringSoon}</p>
        </div>
      </div>

      {/* Inventory Table */}
      <h3 style={{ marginTop: "2rem" }}>Medicine Inventory</h3>
      <table className="data-table">
        <thead>
          <tr>
            <th>Medicine</th>
            <th>Expiry</th>
            <th>Stock</th>
          </tr>
        </thead>
        <tbody>
          {inventory.map((m, i) => (
            <tr key={i}>
              <td>{m.name}</td>
              <td
                style={{
                  color: new Date(m.expiry) < new Date("2025-05-01") ? "#ff9f1c" : "black",
                  fontWeight:
                    new Date(m.expiry) < new Date("2025-05-01") ? "600" : "normal",
                }}
              >
                {m.expiry}
              </td>
              <td style={{ color: m.stock < 10 ? "#e63946" : "black" }}>{m.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Bar Chart */}
      <h3 style={{ marginTop: "2rem" }}>Stock Overview</h3>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <BarChart width={600} height={300} data={inventory}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="stock" fill="#0077cc" />
        </BarChart>
      </div>

      {/* Smart Tips */}
      <div style={{ marginTop: "2rem" }}>
        <h3>💡 Smart Alerts</h3>
        <ul style={{ textAlign: "justify", color: "#444" }}>
          <li>🚨 Medicines with low stock are highlighted in <b style={{ color: "#e63946" }}>red</b>.</li>
          <li>⚠️ Expiring medicines are marked in <b style={{ color: "#ff9f1c" }}>orange</b>.</li>
          <li>📈 Use stock analytics to reorder efficiently and avoid wastage.</li>
          <li>📦 MediMind automatically prioritizes alerts based on expiry and sales velocity.</li>
        </ul>
      </div>
    </div>
  );
}

export default DispensaryDashboard;
