export const categories = [
  { id: 'all', name: 'All', icon: '🍽️' },
  { id: 'burger', name: 'Burgers', icon: '🍔' },
  { id: 'pizza', name: 'Pizza', icon: '🍕' },
  { id: 'sushi', name: 'Sushi', icon: '🍣' },
  { id: 'pasta', name: 'Pasta', icon: '🍝' },
  { id: 'salad', name: 'Salads', icon: '🥗' },
  { id: 'dessert', name: 'Desserts', icon: '🍰' },
  { id: 'drinks', name: 'Drinks', icon: '🥤' },
];

export const foods = [
  { id: 1, name: 'Classic Smash Burger', category: 'burger', price: 249, rating: 4.8, reviews: 320, time: '20 min', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80', desc: 'Double smash patty, cheddar, special sauce, brioche bun', badge: 'Bestseller', veg: false },
  { id: 2, name: 'Margherita Pizza', category: 'pizza', price: 329, rating: 4.7, reviews: 210, time: '25 min', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80', desc: 'San Marzano tomatoes, fresh mozzarella, basil', badge: '', veg: true },
  { id: 3, name: 'Salmon Nigiri Set', category: 'sushi', price: 449, rating: 4.9, reviews: 180, time: '15 min', image: 'https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=400&q=80', desc: '6-piece premium salmon nigiri with wasabi & gari', badge: 'Chef\'s Pick', veg: false },
  { id: 4, name: 'Truffle Pasta', category: 'pasta', price: 389, rating: 4.6, reviews: 145, time: '22 min', image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=400&q=80', desc: 'Black truffle cream, parmesan, fresh tagliatelle', badge: '', veg: true },
  { id: 5, name: 'Greek Goddess Salad', category: 'salad', price: 219, rating: 4.5, reviews: 98, time: '10 min', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80', desc: 'Feta, olives, cucumber, cherry tomatoes, lemon dressing', badge: 'Healthy', veg: true },
  { id: 6, name: 'Tiramisu', category: 'dessert', price: 179, rating: 4.9, reviews: 260, time: '5 min', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80', desc: 'Classic Italian mascarpone, espresso-soaked ladyfingers', badge: 'Must Try', veg: true },
  { id: 7, name: 'Spicy Chicken Burger', category: 'burger', price: 279, rating: 4.7, reviews: 195, time: '20 min', image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&q=80', desc: 'Crispy fried chicken, jalapeños, sriracha mayo', badge: '🌶 Spicy', veg: false },
  { id: 8, name: 'BBQ Chicken Pizza', category: 'pizza', price: 359, rating: 4.6, reviews: 167, time: '28 min', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80', desc: 'Smoky BBQ sauce, grilled chicken, red onion, mozzarella', badge: '', veg: false },
  { id: 9, name: 'Dragon Roll', category: 'sushi', price: 499, rating: 4.8, reviews: 134, time: '18 min', image: 'https://images.unsplash.com/photo-1559410545-0bdcd187e0a6?w=400&q=80', desc: 'Shrimp tempura, avocado, cucumber, eel sauce', badge: 'New', veg: false },
  { id: 10, name: 'Pesto Pasta', category: 'pasta', price: 299, rating: 4.4, reviews: 112, time: '20 min', image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400&q=80', desc: 'Homemade basil pesto, cherry tomatoes, pine nuts', badge: '', veg: true },
  { id: 11, name: 'Mango Smoothie', category: 'drinks', price: 149, rating: 4.7, reviews: 88, time: '5 min', image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=400&q=80', desc: 'Fresh alphonso mango, yogurt, honey, cardamom', badge: 'Seasonal', veg: true },
  { id: 12, name: 'Chocolate Lava Cake', category: 'dessert', price: 199, rating: 5.0, reviews: 310, time: '8 min', image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&q=80', desc: 'Warm molten chocolate center, vanilla ice cream', badge: '⭐ Top Rated', veg: true },
];

export const orders = [
  { id: '#ORD-2841', items: ['Classic Smash Burger x2', 'Mango Smoothie x1'], total: 647, status: 'Delivered', date: '12 Apr 2025', address: '42, MG Road, Bengaluru' },
  { id: '#ORD-2756', items: ['Truffle Pasta x1', 'Tiramisu x2'], total: 747, status: 'Delivered', date: '5 Apr 2025', address: '42, MG Road, Bengaluru' },
  { id: '#ORD-2701', items: ['Dragon Roll x1', 'Mango Smoothie x2'], total: 797, status: 'Delivered', date: '28 Mar 2025', address: '42, MG Road, Bengaluru' },
];
