import { useState } from 'react';
import '../styles/CartPage.css';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function CartPage({ cartItems, onBack, removeFromCart, updateQuantity, user, clearCart }) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutMessage, setCheckoutMessage] = useState('');
  const [checkoutError, setCheckoutError] = useState('');

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(item.price.replace('Rs. ', '').replace(',', ''));
      return total + (price * item.quantity);
    }, 0);
  };

  const handleCheckout = async () => {
    if (!user) {
      setCheckoutError('Please sign in to place an order');
      return;
    }

    if (cartItems.length === 0) {
      setCheckoutError('Your cart is empty');
      return;
    }

    setIsCheckingOut(true);
    setCheckoutError('');
    setCheckoutMessage('');

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          cartItems: cartItems,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to place order');
      }

      setCheckoutMessage('✅ Order placed successfully! Your order ID: ' + data.order.id);
      
      // Clear cart
      if (clearCart) {
        clearCart();
      }
      
      // Navigate back to home
      setTimeout(() => {
        onBack();
      }, 2000);
    } catch (error) {
      setCheckoutError(error.message || 'Failed to place order. Please try again.');
    } finally {
      setIsCheckingOut(false);
    }
  };

  const cartTotal = calculateTotal();

  return (
    <div className="cart-page">
      <div className="cart-header">
        <button className="back-btn" onClick={onBack}>
          ← Back to Shopping
        </button>
        <h1>🛒 Your Shopping Cart</h1>
      </div>

      <main className="cart-container">
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty</p>
            <p>Start adding items to get started!</p>
            <button className="continue-shopping-btn" onClick={onBack}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items-section">
              <div className="items-header">
                <p>{cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in cart</p>
              </div>

              <div className="cart-items-list">
                {cartItems.map((item) => (
                  <div key={item.id} className="cart-item">
                    <img className="cart-item-image" src={item.image} alt={item.name} />

                    <div className="cart-item-details">
                      <h3>{item.name}</h3>
                      <p className="item-price">{item.price}</p>
                    </div>

                    <div className="cart-item-quantity">
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>

                    <div className="cart-item-total">
                      Rs. {(parseFloat(item.price.replace('Rs. ', '').replace(',', '')) * item.quantity).toLocaleString()}
                    </div>

                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="cart-summary">
              <h2>Order Summary</h2>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>Rs. {cartTotal.toLocaleString()}</span>
              </div>
              <div className="summary-row">
                <span>Delivery Charges</span>
                <span className="delivery-free">Free</span>
              </div>
              <div className="summary-row">
                <span>Discount</span>
                <span className="discount">Rs. 0</span>
              </div>
              <div className="summary-divider"></div>
              <div className="summary-total">
                <span>Total Amount</span>
                <span>Rs. {cartTotal.toLocaleString()}</span>
              </div>

              {checkoutError && <p className="form-feedback error">{checkoutError}</p>}
              {checkoutMessage && <p className="form-feedback success">{checkoutMessage}</p>}

              <button 
                className="checkout-btn" 
                type="button"
                onClick={handleCheckout}
                disabled={isCheckingOut || cartItems.length === 0}
              >
                {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
              </button>
              <button className="continue-shopping-btn" onClick={onBack}>
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default CartPage;
