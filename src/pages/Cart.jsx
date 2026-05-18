import { useApp } from "../context/AppContext";
import "./Cart.css";

export default function Cart({ navigate, showToast }) {
  const { cart, removeFromCart, updateQty, cartTotal, clearCart } = useApp();

  if (cart.length === 0) return (
    <div className="page">
      <div className="empty-state">
        <div className="empty-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet</p>
        <button className="btn-primary" onClick={() => navigate("home")}>Browse Menu →</button>
      </div>
    </div>
  );

  const delivery = 40;
  const tax = Math.round(cartTotal * 0.05);
  const total = cartTotal + delivery + tax;

  return (
    <div className="page">
      <div className="cart-page container">
        <div className="cart-header">
          <h1 className="section-title">Your Cart 🛒</h1>
          <button className="btn-ghost" onClick={() => { clearCart(); showToast("Cart cleared"); }}>Clear all</button>
        </div>

        <div className="cart-layout">
          {/* Items */}
          <div className="cart-items">
            {cart.map(item => (
              <div className="cart-item glass" key={item.id}>
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p className="cart-item-desc">{item.desc}</p>
                  <div className="cart-item-bottom">
                    <span className="cart-item-price">₹{item.price * item.qty}</span>
                    <div className="qty-controls">
                      <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                    </div>
                    <button className="remove-btn" onClick={() => { removeFromCart(item.id); showToast("Item removed"); }}>🗑</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="cart-summary glass">
            <h3 className="summary-title">Order Summary</h3>
            <div className="summary-rows">
              <div className="summary-row"><span>Subtotal</span><span>₹{cartTotal}</span></div>
              <div className="summary-row"><span>Delivery</span><span>₹{delivery}</span></div>
              <div className="summary-row"><span>GST (5%)</span><span>₹{tax}</span></div>
              <div className="coupon-row">
                <input type="text" placeholder="Promo code (RUSHFOOD20)" className="coupon-input" />
                <button className="apply-btn">Apply</button>
              </div>
              <div className="summary-row total-row"><span>Total</span><span>₹{total}</span></div>
            </div>
            <button className="btn-primary checkout-btn" onClick={() => navigate("checkout")}>
              Proceed to Checkout →
            </button>
            <button className="btn-ghost" style={{width:"100%", marginTop: 10, justifyContent:"center"}} onClick={() => navigate("home")}>
              ← Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
