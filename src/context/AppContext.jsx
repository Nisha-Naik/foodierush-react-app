import { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cart')) || []; } catch { return []; }
  });
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('user')) || null; } catch { return null; }
  });
  const [orders, setOrders] = useState(() => {
    try { return JSON.parse(localStorage.getItem('orders')) || []; } catch { return []; }
  });
  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem('wishlist')) || []; } catch { return []; }
  });

  useEffect(() => { localStorage.setItem('cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('user', JSON.stringify(user)); }, [user]);
  useEffect(() => { localStorage.setItem('orders', JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem('wishlist', JSON.stringify(wishlist)); }, [wishlist]);

  const addToCart = (food) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === food.id);
      if (existing) return prev.map(i => i.id === food.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...food, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));

  const updateQty = (id, qty) => {
    if (qty <= 0) return removeFromCart(id);
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const login = (email, password) => {
    const stored = JSON.parse(localStorage.getItem('users') || '[]');
    const found = stored.find(u => u.email === email && u.password === password);
    if (found) { setUser(found); return { ok: true }; }
    return { ok: false, msg: 'Invalid email or password' };
  };

  const signup = (name, email, password) => {
    const stored = JSON.parse(localStorage.getItem('users') || '[]');
    if (stored.find(u => u.email === email)) return { ok: false, msg: 'Email already registered' };
    const newUser = { id: Date.now(), name, email, password, avatar: name[0].toUpperCase(), joined: new Date().toLocaleDateString() };
    localStorage.setItem('users', JSON.stringify([...stored, newUser]));
    setUser(newUser);
    return { ok: true };
  };

  const logout = () => setUser(null);

  const placeOrder = (address, paymentMethod) => {
    const order = {
      id: `#ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      items: cart.map(i => `${i.name} x${i.qty}`),
      itemsData: [...cart],
      total: cartTotal + 40,
      status: 'Confirmed',
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      address,
      paymentMethod,
      eta: '30-45 min',
    };
    setOrders(prev => [order, ...prev]);
    clearCart();
    return order;
  };

  const toggleWishlist = (id) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <AppContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart, cartTotal, cartCount, user, login, signup, logout, orders, placeOrder, wishlist, toggleWishlist }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
