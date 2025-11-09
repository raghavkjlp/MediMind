import React, { useState } from "react";
import * as XLSX from "xlsx";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function CompanyDashboard() {
  const [data, setData] = useState([]);
  const [summary, setSummary] = useState({
    totalSales: 0,
    avgSales: 0,
    topProduct: "",
  });

  // Handle file upload
  const handleFile = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = (evt) => {
      const workbook = XLSX.read(evt.target.result, { type: "binary" });
      const sheet = workbook.SheetNames[0];
      const json = XLSX.utils.sheet_to_json(workbook.Sheets[sheet]);
      setData(json);

      // Simple analytics
      if (json.length > 0) {
        const totalSales = json.reduce((acc, row) => acc + (row.Sales || 0), 0);
        const avgSales = (totalSales / json.length).toFixed(2);
        const grouped = json.reduce((acc, row) => {
          acc[row.Product] = (acc[row.Product] || 0) + row.Sales;
          return acc;
        }, {});
        const topProduct = Object.entries(grouped).sort((a, b) => b[1] - a[1])[0]?.[0];
        setSummary({ totalSales, avgSales, topProduct });
      }
    };
    reader.readAsBinaryString(file);
  };

  return (
    <div className="dashboard">
      <h2>Company Dashboard</h2>
      <p>
        Upload your company’s sales data to visualize trends, detect seasonal demand, 
        and make smarter production decisions using AI-powered analytics.
      </p>

      {/* Upload Section */}
      <div
        style={{
          border: "2px dashed #0077cc",
          padding: "2rem",
          borderRadius: "10px",
          background: "#f0f8ff",
          textAlign: "center",
          margin: "2rem 0",
        }}
      >
        <p style={{ fontSize: "1.1rem" }}>
          📤 <b>Upload .xlsx, .xls or .csv file</b> containing Date, Sales, and Product columns
        </p>
        <input type="file" accept=".xlsx,.xls,.csv" onChange={handleFile} />
      </div>

      {/* Summary Cards */}
      {data.length > 0 && (
        <>
          <div className="dashboard-cards">
            <div className="card">
              <h3>Total Sales</h3>
              <p>₹ {summary.totalSales.toLocaleString()}</p>
            </div>
            <div className="card">
              <h3>Average Sales</h3>
              <p>₹ {summary.avgSales}</p>
            </div>
            <div className="card">
              <h3>Top Product</h3>
              <p>{summary.topProduct || "N/A"}</p>
            </div>
          </div>

          {/* Data Preview */}
          <h3 style={{ marginTop: "2.5rem" }}>📊 Data Preview</h3>
          <div style={{ overflowX: "auto" }}>
            <table className="data-table">
              <thead>
                <tr>
                  {Object.keys(data[0]).map((k) => (
                    <th key={k}>{k}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map((row, i) => (
                  <tr key={i}>
                    {Object.values(row).map((v, j) => (
                      <td key={j}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Line Chart */}
          <h3 style={{ marginTop: "2.5rem" }}>📈 Sales Trend</h3>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="Date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="Sales"
                stroke="#0077cc"
                strokeWidth={2}
                name="Actual Sales"
              />
              <Line
                type="monotone"
                dataKey="Forecast"
                stroke="#00c49f"
                strokeDasharray="5 5"
                name="Predicted Trend"
              />
            </LineChart>
          </ResponsiveContainer>

          {/* AI Insights */}
          <div
            style={{
              marginTop: "2.5rem",
              background: "#f1f5ff",
              borderLeft: "6px solid #0077cc",
              padding: "1.5rem",
              borderRadius: "10px",
            }}
          >
            <h3>💡 Smart Insights</h3>
            <ul style={{ textAlign: "justify", color: "#444" }}>
              <li>
                📈 The system identifies high-performing medicines and forecasts future demand trends.
              </li>
              <li>
                🧠 AI analyzes seasonal demand spikes to help optimize production and distribution.
              </li>
              <li>
                🏭 Companies can reduce wastage and increase availability with predictive analytics.
              </li>
              <li>
                🔍 Sales trends can be compared across months to detect performance shifts.
              </li>
            </ul>
          </div>
        </>
      )}
    </div>
  );
}

export default CompanyDashboard;
