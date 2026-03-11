import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { menuItems, restaurants } from '../../data/sampleData';
import { useCart } from '../../context/CartContext';
import CartSection from '../../components/CartSection';

const PlaceOrderPage = () => {
  const { id } = useParams();
  const restaurant = restaurants.find(r => r.id === id);
  const items = menuItems.filter(m => m.restaurantId === id);
  const { addItem } = useCart();
  const [quantities, setQuantities] = useState({});

  const getQty = (itemId) => quantities[itemId] || 1;
  const setQty = (itemId, val) => {
    if (val < 1) return;
    setQuantities(prev => ({ ...prev, [itemId]: val }));
  };

  return (
    <div className="orders-page">
    <div className="page-container">
      <Link to="/restaurants" className="back-link">← Back to Restaurants</Link>
      {restaurant && (
        <div className="page-header">
          <h1>{restaurant.name}</h1>
          <p>{restaurant.category} · {restaurant.deliveryTime} · ★ {restaurant.rating}</p>
        </div>
      )}
      <div className="order-layout">
        <div>
          <h3 className="section-title">Menu</h3>
          <div className="menu-grid">
            {items.map(item => (
              <div key={item.id} className="food-card">
                <img src={item.image} alt={item.name} className="food-card-image" />
                <div className="food-card-body">
                  <h4>{item.name}</h4>
                  <p className="description">{item.description}</p>
                  <p className="price">₹{item.price}</p>
                  <div className="food-card-actions">
                    <div className="qty-selector">
                      <button onClick={() => setQty(item.id, getQty(item.id) - 1)}>−</button>
                      <span>{getQty(item.id)}</span>
                      <button onClick={() => setQty(item.id, getQty(item.id) + 1)}>+</button>
                    </div>
                    <button className="btn-add-cart" onClick={() => addItem({ id: item.id, name: item.name, price: item.price, image: item.image }, getQty(item.id))}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <CartSection />
      </div>
    </div>
    </div>
  );
};

export default PlaceOrderPage;
