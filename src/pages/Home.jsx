import { useState } from "react";
import { foods, categories } from "../data/foods";
import { useApp } from "../context/AppContext";
import "./Home.css";

function FoodCard({ food, showToast }) {
  const { addToCart, wishlist, toggleWishlist } = useApp();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(food);
    setAdded(true);
    showToast(`${food.name} added to cart! 🛒`);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="food-card fade-up">
      <div className="food-img-wrap">
        <img src={food.image} alt={food.name} className="food-img" loading="lazy" />
        <button className={`wish-btn ${wishlist.includes(food.id) ? "wished" : ""}`} onClick={() => toggleWishlist(food.id)}>
          {wishlist.includes(food.id) ? "♥" : "♡"}
        </button>
        {food.badge && <span className="food-badge">{food.badge}</span>}
        <span className={`veg-dot ${food.veg ? "veg" : "nonveg"}`}></span>
      </div>
      <div className="food-info">
        <h3 className="food-name">{food.name}</h3>
        <p className="food-desc">{food.desc}</p>
        <div className="food-meta">
          <span className="stars">{"★".repeat(Math.round(food.rating))}{"☆".repeat(5 - Math.round(food.rating))}</span>
          <span className="food-rating">{food.rating}</span>
          <span className="food-reviews">({food.reviews})</span>
          <span className="food-time">⏱ {food.time}</span>
        </div>
        <div className="food-footer">
          <span className="food-price">₹{food.price}</span>
          <button className={`add-btn ${added ? "added" : ""}`} onClick={handleAdd}>
            {added ? "✓ Added" : "+ Add"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Home({ navigate, showToast }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = foods.filter(f => {
    const matchCat = activeCategory === "all" || f.category === activeCategory;
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase()) || f.desc.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-tag">🚀 Free delivery on your first order</div>
          <h1 className="hero-title">
            Hungry? <br />
            <span>Food is just</span><br />
            a tap away.
          </h1>
          <p className="hero-sub">Fresh, hot meals delivered to your door in under 45 minutes. 500+ dishes from top restaurants.</p>
          <div className="hero-search">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search for pizzas, burgers, sushi..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="hero-input"
            />
          </div>
          <div className="hero-stats">
            <div className="stat"><strong>50K+</strong><span>Happy Customers</span></div>
            <div className="stat-divider"></div>
            <div className="stat"><strong>500+</strong><span>Dishes</span></div>
            <div className="stat-divider"></div>
            <div className="stat"><strong>30 min</strong><span>Avg Delivery</span></div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-blob"></div>
          <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80" alt="Food" className="hero-img" />
          <div className="float-card card1">🍔 <strong>Burger</strong><br /><small>₹249 only</small></div>
          <div className="float-card card2">⭐ <strong>4.9 Rating</strong><br /><small>1000+ reviews</small></div>
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">What's your craving?</h2>
          </div>
          <div className="categories">
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`cat-btn ${activeCategory === cat.id ? "active" : ""}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <span className="cat-icon">{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>

          {/* Food Grid */}
          <div className="food-grid">
            {filtered.length === 0 ? (
              <div className="no-results">
                <p style={{fontSize: 48}}>🍽️</p>
                <p>No dishes found</p>
                <button className="btn-ghost" onClick={() => { setSearch(""); setActiveCategory("all"); }}>Clear filters</button>
              </div>
            ) : (
              filtered.map(food => <FoodCard key={food.id} food={food} showToast={showToast} />)
            )}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="promo-banner">
        <div className="container">
          <div className="promo-inner">
            <div>
              <h3>🎉 Get 20% off your next order!</h3>
              <p>Use code <strong>RUSHFOOD20</strong> at checkout</p>
            </div>
            <button className="btn-primary" onClick={() => navigate("cart")}>Order Now →</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 FoodieRush · Made with ❤️ · <span style={{color: 'var(--brand)'}}>Fast. Fresh. Delicious.</span></p>
      </footer>
    </div>
  );
}
