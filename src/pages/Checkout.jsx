import { useState } from "react";
import { useApp } from "../context/AppContext";
import "./Checkout.css";

const STEPS = ["Address", "Payment", "Confirm"];

export default function Checkout({ navigate, showToast, setLastOrder, lastOrder }) {
  const { cart, cartTotal, placeOrder, user } = useApp();
  const [step, setStep] = useState(0);
  const [address, setAddress] = useState({ name: user?.name || "", phone: "", street: "", city: "", pincode: "" });
  const [payment, setPayment] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [card, setCard] = useState({ num: "", name: "", exp: "", cvv: "" });
  const [placing, setPlacing] = useState(false);

  const delivery = 40;
  const tax = Math.round(cartTotal * 0.05);
  const total = cartTotal + delivery + tax;

  const handlePlaceOrder = () => {
    setPlacing(true);
    setTimeout(() => {
      const order = placeOrder(`${address.street}, ${address.city} - ${address.pincode}`, payment.toUpperCase());
      setLastOrder(order);
      setPlacing(false);
      setStep(3);
    }, 2000);
  };

  if (step === 3 && lastOrder) return (
    <div className="page">
      <div className="success-wrap container">
        <div className="success-card glass">
          <div className="success-anim">✅</div>
          <h2>Order Placed!</h2>
          <p className="success-id">{lastOrder.id}</p>
          <p className="success-eta">🕐 Estimated delivery: <strong>{lastOrder.eta}</strong></p>
          <div className="success-items">
            {lastOrder.items.map((item, i) => <span key={i} className="success-item">{item}</span>)}
          </div>
          <div className="success-total">Total Paid: <strong>₹{lastOrder.total}</strong></div>
          <div className="success-actions">
            <button className="btn-primary" onClick={() => navigate("orders")}>Track Order →</button>
            <button className="btn-ghost" onClick={() => navigate("home")}>Back to Menu</button>
          </div>
        </div>
      </div>
    </div>
  );

  if (!user) return (
    <div className="page">
      <div className="empty-state">
        <div style={{fontSize: 48}}>🔒</div>
        <h2>Sign in to continue</h2>
        <p>Please sign in to place your order</p>
      </div>
    </div>
  );

  return (
    <div className="page">
      <div className="checkout-page container">
        <h1 className="section-title" style={{marginBottom: 32}}>Checkout</h1>

        {/* Stepper */}
        <div className="stepper">
          {STEPS.map((s, i) => (
            <div key={s} className={`step-item ${i <= step ? "done" : ""}`}>
              <div className="step-circle">{i < step ? "✓" : i + 1}</div>
              <span>{s}</span>
              {i < STEPS.length - 1 && <div className="step-line"></div>}
            </div>
          ))}
        </div>

        <div className="checkout-layout">
          <div className="checkout-main glass">

            {/* Step 0: Address */}
            {step === 0 && (
              <div className="step-content">
                <h3>Delivery Address</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input value={address.name} onChange={e => setAddress({...address, name: e.target.value})} placeholder="Your name" />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input value={address.phone} onChange={e => setAddress({...address, phone: e.target.value})} placeholder="+91 9876543210" />
                  </div>
                  <div className="form-group full">
                    <label>Street Address</label>
                    <input value={address.street} onChange={e => setAddress({...address, street: e.target.value})} placeholder="House no., Street, Area" />
                  </div>
                  <div className="form-group">
                    <label>City</label>
                    <input value={address.city} onChange={e => setAddress({...address, city: e.target.value})} placeholder="Bengaluru" />
                  </div>
                  <div className="form-group">
                    <label>Pincode</label>
                    <input value={address.pincode} onChange={e => setAddress({...address, pincode: e.target.value})} placeholder="560001" />
                  </div>
                </div>
                <button className="btn-primary next-btn" onClick={() => { if (!address.name || !address.phone || !address.street) { showToast("Please fill all fields", "error"); return; } setStep(1); }}>
                  Continue to Payment →
                </button>
              </div>
            )}

            {/* Step 1: Payment */}
            {step === 1 && (
              <div className="step-content">
                <h3>Payment Method</h3>
                <div className="payment-options">
                  {[{id:"upi",label:"UPI",icon:"📱"},{id:"card",label:"Credit / Debit Card",icon:"💳"},{id:"cod",label:"Cash on Delivery",icon:"💵"},{id:"wallet",label:"Paytm / PhonePe Wallet",icon:"👛"}].map(p => (
                    <label key={p.id} className={`payment-opt ${payment === p.id ? "selected" : ""}`}>
                      <input type="radio" name="pay" value={p.id} checked={payment === p.id} onChange={() => setPayment(p.id)} style={{display:"none"}} />
                      <span className="pay-icon">{p.icon}</span>
                      <span className="pay-label">{p.label}</span>
                      <span className="pay-check">{payment === p.id ? "✓" : ""}</span>
                    </label>
                  ))}
                </div>

                {payment === "upi" && (
                  <div className="pay-detail">
                    <label>UPI ID</label>
                    <input value={upiId} onChange={e => setUpiId(e.target.value)} placeholder="yourname@upi" />
                  </div>
                )}

                {payment === "card" && (
                  <div className="pay-detail form-grid">
                    <div className="form-group full">
                      <label>Card Number</label>
                      <input value={card.num} onChange={e => setCard({...card, num: e.target.value})} placeholder="1234 5678 9012 3456" maxLength={19} />
                    </div>
                    <div className="form-group full">
                      <label>Name on Card</label>
                      <input value={card.name} onChange={e => setCard({...card, name: e.target.value})} placeholder="NISHA SHARMA" />
                    </div>
                    <div className="form-group">
                      <label>Expiry</label>
                      <input value={card.exp} onChange={e => setCard({...card, exp: e.target.value})} placeholder="MM/YY" maxLength={5} />
                    </div>
                    <div className="form-group">
                      <label>CVV</label>
                      <input value={card.cvv} onChange={e => setCard({...card, cvv: e.target.value})} placeholder="•••" maxLength={3} type="password" />
                    </div>
                  </div>
                )}

                <div className="step-btns">
                  <button className="btn-ghost" onClick={() => setStep(0)}>← Back</button>
                  <button className="btn-primary" onClick={() => setStep(2)}>Review Order →</button>
                </div>
              </div>
            )}

            {/* Step 2: Review */}
            {step === 2 && (
              <div className="step-content">
                <h3>Review & Confirm</h3>
                <div className="review-section">
                  <div className="review-block">
                    <h4>📍 Delivery to</h4>
                    <p>{address.name} · {address.phone}</p>
                    <p>{address.street}, {address.city} - {address.pincode}</p>
                  </div>
                  <div className="review-block">
                    <h4>💳 Payment</h4>
                    <p>{payment.toUpperCase()}</p>
                  </div>
                  <div className="review-block">
                    <h4>🛒 Items ({cart.length})</h4>
                    {cart.map(i => (
                      <div key={i.id} className="review-item">
                        <span>{i.name} × {i.qty}</span>
                        <span>₹{i.price * i.qty}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="step-btns">
                  <button className="btn-ghost" onClick={() => setStep(1)}>← Back</button>
                  <button className="btn-primary place-btn" onClick={handlePlaceOrder} disabled={placing}>
                    {placing ? <><span className="spinner"></span> Placing...</> : `Place Order · ₹${total}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mini summary */}
          <div className="checkout-summary glass">
            <h4>Price Details</h4>
            <div className="summary-row"><span>Subtotal</span><span>₹{cartTotal}</span></div>
            <div className="summary-row"><span>Delivery</span><span>₹{delivery}</span></div>
            <div className="summary-row"><span>GST</span><span>₹{tax}</span></div>
            <div className="summary-row" style={{fontWeight:700,fontSize:16,borderTop:"1px solid var(--border)",paddingTop:12,marginTop:4,color:"var(--text)"}}>
              <span>Total</span><span>₹{total}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
