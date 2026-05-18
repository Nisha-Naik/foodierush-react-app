import { useState } from "react";
import { useApp } from "../context/AppContext";
import "./AuthModal.css";

export default function AuthModal({ close, showToast }) {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, signup } = useApp();

  const handleSubmit = () => {
    setErr(""); setLoading(true);
    setTimeout(() => {
      const res = isLogin ? login(form.email, form.password) : signup(form.name, form.email, form.password);
      setLoading(false);
      if (res.ok) { showToast(isLogin ? "Welcome back! 👋" : "Account created! 🎉"); close(); }
      else setErr(res.msg);
    }, 800);
  };

  const fillDemo = (type) => {
    if (type === "admin") setForm({ name: "Admin", email: "admin@foodierush.com", password: "admin123" });
    else setForm({ name: "Demo User", email: "demo@test.com", password: "demo123" });
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && close()}>
      <div className="modal-box">
        <button className="modal-close" onClick={close}>✕</button>
        <div className="modal-logo">🍕</div>
        <h2 className="modal-title">{isLogin ? "Welcome back" : "Join FoodieRush"}</h2>
        <p className="modal-sub">{isLogin ? "Sign in to your account" : "Create your free account"}</p>

        <div className="demo-btns">
          <button onClick={() => { fillDemo("user"); setIsLogin(true); }}>Demo User</button>
          <button onClick={() => { fillDemo("admin"); setIsLogin(true); }} style={{color:"var(--brand)"}}>Admin Demo</button>
        </div>

        <div className="modal-form">
          {!isLogin && (
            <div className="form-group">
              <label>Full Name</label>
              <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Nisha Sharma" />
            </div>
          )}
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="you@example.com" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} placeholder="••••••••" />
          </div>
          {err && <p className="modal-err">{err}</p>}
          <button className="btn-primary auth-submit" onClick={handleSubmit} disabled={loading}>
            {loading ? <><span className="spinner"></span> Please wait...</> : (isLogin ? "Sign In →" : "Create Account →")}
          </button>
        </div>

        <p className="modal-switch">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button onClick={() => { setIsLogin(!isLogin); setErr(""); }}>{isLogin ? " Sign Up" : " Sign In"}</button>
        </p>
      </div>
    </div>
  );
}
