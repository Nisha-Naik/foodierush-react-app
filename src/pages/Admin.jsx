import { useState } from "react";
import { foods } from "../data/foods";
import { useApp } from "../context/AppContext";
import "./Admin.css";

const STATS = [
  { label: "Total Orders", value: "1,284", icon: "📦", change: "+12% today" },
  { label: "Revenue", value: "₹3,24,500", icon: "💰", change: "+8% this week" },
  { label: "Active Users", value: "8,420", icon: "👤", change: "+5% this month" },
  { label: "Menu Items", value: foods.length, icon: "🍽️", change: "Items listed" },
];

export default function Admin({ navigate }) {
  const { user, orders } = useApp();
  const [activeTab, setActiveTab] = useState("dashboard");

  if (!user || user.email !== "admin@foodierush.com") return (
    <div className="page">
      <div className="empty-state">
        <div style={{fontSize: 48}}>🚫</div>
        <h2>Access Denied</h2>
        <p style={{color:"var(--muted)"}}>Admin only. Login with admin@foodierush.com</p>
        <button className="btn-ghost" onClick={() => navigate("home")}>Go Home</button>
      </div>
    </div>
  );

  return (
    <div className="page">
      <div className="container admin-page">
        <div className="admin-header">
          <div>
            <h1 className="section-title">Admin Dashboard</h1>
            <p style={{color:"var(--muted)",marginTop:4}}>Welcome back, {user.name} 👋</p>
          </div>
          <div className="admin-tabs">
            {["dashboard", "orders", "menu"].map(tab => (
              <button key={tab} className={`tab-btn ${activeTab === tab ? "active" : ""}`} onClick={() => setActiveTab(tab)}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {activeTab === "dashboard" && (
          <>
            <div className="stats-grid">
              {STATS.map(s => (
                <div key={s.label} className="stat-card glass">
                  <div className="stat-icon">{s.icon}</div>
                  <div className="stat-val">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                  <div className="stat-change">{s.change}</div>
                </div>
              ))}
            </div>

            <div className="admin-charts">
              <div className="chart-card glass">
                <h3>Revenue This Week</h3>
                <div className="bar-chart">
                  {[["Mon",65],["Tue",80],["Wed",55],["Thu",90],["Fri",75],["Sat",100],["Sun",88]].map(([day, pct]) => (
                    <div key={day} className="bar-col">
                      <div className="bar" style={{height: `${pct}%`}}></div>
                      <span>{day}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="chart-card glass">
                <h3>Top Categories</h3>
                <div className="cat-stats">
                  {[["🍔 Burgers",42],["🍕 Pizza",28],["🍣 Sushi",18],["🍰 Desserts",12]].map(([cat, pct]) => (
                    <div key={cat} className="cat-row">
                      <span>{cat}</span>
                      <div className="cat-bar"><div style={{width:`${pct}%`}}></div></div>
                      <span>{pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === "orders" && (
          <div className="admin-orders">
            <h3 style={{fontFamily:"var(--font-head)",marginBottom:20}}>Recent Orders</h3>
            {orders.length === 0 ? (
              <p style={{color:"var(--muted)"}}>No orders yet</p>
            ) : (
              <table className="orders-table">
                <thead>
                  <tr>
                    <th>Order ID</th><th>Items</th><th>Total</th><th>Date</th><th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o.id}>
                      <td className="order-id-cell">{o.id}</td>
                      <td style={{color:"var(--muted)",fontSize:13}}>{o.items.join(", ")}</td>
                      <td style={{color:"var(--brand)",fontWeight:600}}>₹{o.total}</td>
                      <td style={{color:"var(--muted)",fontSize:13}}>{o.date}</td>
                      <td><span className="status-pill confirmed">{o.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {activeTab === "menu" && (
          <div className="menu-admin">
            <div className="menu-admin-header">
              <h3 style={{fontFamily:"var(--font-head)"}}>Menu Items ({foods.length})</h3>
              <button className="btn-primary">+ Add Item</button>
            </div>
            <div className="menu-table-wrap">
              <table className="orders-table">
                <thead>
                  <tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Rating</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {foods.map(f => (
                    <tr key={f.id}>
                      <td><img src={f.image} alt={f.name} className="menu-thumb" /></td>
                      <td style={{fontWeight:500}}>{f.name}</td>
                      <td><span className="cat-pill">{f.category}</span></td>
                      <td style={{color:"var(--brand)",fontWeight:600}}>₹{f.price}</td>
                      <td style={{color:"#FBBF24",fontWeight:600}}>★ {f.rating}</td>
                      <td>
                        <button className="action-btn edit">Edit</button>
                        <button className="action-btn del">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
