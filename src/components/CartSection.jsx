import React from 'react';
import { useCart } from '../context/CartContext';

const CartSection = () => {
  const { items, removeItem, clearCart, total } = useCart();

  const handlePlaceOrder = () => {
    alert('Order placed successfully! 🎉');
    clearCart();
  };

  return (
    <div className="cart-section">
      <h3>🛒 Your Cart</h3>
      {items.length === 0 ? (
        <div className="cart-empty">
          <div className="cart-icon">🛒</div>
          <p>Your cart is empty</p>
          <p style={{ fontSize: '0.8rem' }}>Add items to get started</p>
        </div>
      ) : (
        <>
          {items.map(item => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-info">
                <h4>{item.name}</h4>
                <span>{item.quantity} × ₹{item.price}</span>
              </div>
              <span className="cart-item-price">₹{item.price * item.quantity}</span>
              <button className="cart-item-remove" onClick={() => removeItem(item.id)}>✕</button>
            </div>
          ))}
          <div className="cart-total">
            <span>Total</span>
            <span>₹{total}</span>
          </div>
          <button className="btn-place-order" onClick={handlePlaceOrder} disabled={items.length === 0}>
            Place Order
          </button>
        </>
      )}
    </div>
  );
};

export default CartSection;
