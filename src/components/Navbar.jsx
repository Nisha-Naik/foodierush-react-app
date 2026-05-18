import { useApp } from "../context/AppContext";
import "./Navbar.css";

export default function Navbar({ page, navigate, setShowAuth }) {
  const { cartCount, user, logout } = useApp();

  return (
    <nav className="navbar">
      <div className="nav-brand" onClick={() => navigate("home")}>
        <span className="brand-icon">🍕</span>
        <span className="brand-name">Foodie<span>Rush</span></span>
      </div>

      <div className="nav-links">
        {["home", "orders"].map(p => (
          <button key={p} className={`nav-link ${page === p ? "active" : ""}`} onClick={() => {
            if (p === "orders" && !user) { setShowAuth(true); return; }
            navigate(p);
          }}>
            {p.charAt(0).toUpperCase() + p.slice(1)}
          </button>
        ))}
        {user?.email === "admin@foodierush.com" && (
          <button className={`nav-link ${page === "admin" ? "active" : ""}`} onClick={() => navigate("admin")}>
            Admin
          </button>
        )}
      </div>

      <div className="nav-actions">
        <button className="cart-btn" onClick={() => navigate("cart")}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>

        {user ? (
          <div className="user-menu">
            <div className="avatar">{user.avatar || user.name[0]}</div>
            <div className="dropdown">
              <p className="user-name">{user.name}</p>
              <button onClick={() => navigate("orders")}>My Orders</button>
              <button onClick={logout} className="logout">Logout</button>
            </div>
          </div>
        ) : (
          <button className="btn-primary" onClick={() => setShowAuth(true)}>Sign In</button>
        )}
      </div>
    </nav>
  );
}
