import { useState } from "react";
import { AppProvider } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Admin from "./pages/Admin";
import AuthModal from "./components/AuthModal";
import Toast from "./components/Toast";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("home");
  const [showAuth, setShowAuth] = useState(false);
  const [toast, setToast] = useState(null);
  const [lastOrder, setLastOrder] = useState(null);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const navigate = (p) => { setPage(p); window.scrollTo(0, 0); };

  return (
    <AppProvider>
      <div className="app">
        <Navbar page={page} navigate={navigate} setShowAuth={setShowAuth} />
        {page === "home" && <Home navigate={navigate} showToast={showToast} />}
        {page === "cart" && <Cart navigate={navigate} showToast={showToast} />}
        {page === "checkout" && <Checkout navigate={navigate} showToast={showToast} setLastOrder={setLastOrder} lastOrder={lastOrder} />}
        {page === "orders" && <Orders navigate={navigate} />}
        {page === "admin" && <Admin navigate={navigate} />}
        {showAuth && <AuthModal close={() => setShowAuth(false)} showToast={showToast} />}
        {toast && <Toast msg={toast.msg} type={toast.type} />}
      </div>
    </AppProvider>
  );
}
