import { useApp } from "../context/AppContext";
import "./Orders.css";

const STATUS_COLOR = { Confirmed: "#FBBF24", Preparing: "#FB923C", "Out for Delivery": "#60A5FA", Delivered: "#22C55E", Cancelled: "#EF4444" };

export default function Orders({ navigate }) {
  const { orders, user } = useApp();

  if (!user) return (
    <div className="page">
      <div className="empty-state">
        <div style={{fontSize: 48}}>🔒</div>
        <h2>Sign in to view orders</h2>
      </div>
    </div>
  );

  return (
    <div className="page">
      <div className="container orders-page">
        <h1 className="section-title" style={{marginBottom: 32}}>My Orders</h1>

        {orders.length === 0 ? (
          <div className="empty-state">
            <div style={{fontSize: 64}}>📦</div>
            <h2>No orders yet</h2>
            <p style={{color:"var(--muted)"}}>Your order history will appear here</p>
            <button className="btn-primary" onClick={() => navigate("home")}>Start Ordering →</button>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <div className="order-card glass" key={order.id}>
                <div className="order-top">
                  <div>
                    <span className="order-id">{order.id}</span>
                    <span className="order-date">{order.date}</span>
                  </div>
                  <span className="order-status" style={{ color: STATUS_COLOR[order.status] || "#22C55E", background: (STATUS_COLOR[order.status] || "#22C55E") + "20" }}>
                    {order.status}
                  </span>
                </div>

                <div className="order-items">
                  {order.items.map((item, i) => <span key={i} className="order-item-tag">{item}</span>)}
                </div>

                <div className="order-footer">
                  <div className="order-address">📍 {order.address}</div>
                  <div className="order-total">₹{order.total}</div>
                </div>

                {order.status === "Confirmed" && (
                  <div className="order-track">
                    <div className="track-bar">
                      {["Confirmed", "Preparing", "Out for Delivery", "Delivered"].map((s, i) => (
                        <div key={s} className={`track-step ${["Confirmed"].includes(order.status) && i === 0 ? "active" : ""}`}>
                          <div className="track-dot"></div>
                          <span>{s}</span>
                        </div>
                      ))}
                    </div>
                    <p className="order-eta">⏱ Estimated: {order.eta}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
