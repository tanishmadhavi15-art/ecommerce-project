import { useState, useEffect } from 'react';
import '../styles/OrdersPage.css';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function OrdersPage({ onBack, user }) {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orderDetails, setOrderDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      setError('Please sign in to view orders');
      setIsLoading(false);
      return;
    }

    fetchOrders();
  }, [user]);

  const fetchOrders = async () => {
    try {
      setIsLoading(true);
      setError('');
      const token = localStorage.getItem('token');

      const response = await fetch(`${API_BASE}/orders`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch orders');
      }

      const data = await response.json();
      setOrders(data);
    } catch (err) {
      setError(err.message || 'Failed to load orders');
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewDetails = async (orderId) => {
    if (selectedOrder === orderId) {
      setSelectedOrder(null);
      setOrderDetails(null);
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/orders/${orderId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch order details');
      }

      const data = await response.json();
      setSelectedOrder(orderId);
      setOrderDetails(data);
    } catch (err) {
      setError(err.message || 'Failed to load order details');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return '#ff9500';
      case 'confirmed':
        return '#007bff';
      case 'shipped':
        return '#0066cc';
      case 'delivered':
        return '#28a745';
      case 'cancelled':
        return '#dc3545';
      default:
        return '#666';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (!user) {
    return (
      <div className="orders-page">
        <div className="orders-header">
          <button className="back-btn" onClick={onBack}>
            ← Back
          </button>
          <h1>📦 Orders & Returns</h1>
        </div>
        <div className="orders-container">
          <div className="no-orders">
            <p>Please sign in to view your orders</p>
            <button className="back-btn" onClick={onBack}>
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="orders-header">
        <button className="back-btn" onClick={onBack}>
          ← Back
        </button>
        <h1>📦 Orders & Returns</h1>
      </div>

      <div className="orders-container">
        {error && <div className="form-feedback error">{error}</div>}

        {isLoading ? (
          <div className="loading">Loading your orders...</div>
        ) : orders.length === 0 ? (
          <div className="no-orders">
            <p>No orders yet</p>
            <p>Start shopping to place your first order!</p>
            <button className="continue-shopping-btn" onClick={onBack}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <div className="order-info">
                    <h3>Order #{order.id}</h3>
                    <p className="order-date">{formatDate(order.created_at)}</p>
                  </div>
                  <div className="order-amount">
                    <p className="amount">Rs. {parseFloat(order.total_amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
                    <span
                      className="order-status"
                      style={{ backgroundColor: getStatusColor(order.status) }}
                    >
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </div>
                </div>

                <button
                  className="order-details-btn"
                  onClick={() => handleViewDetails(order.id)}
                >
                  {selectedOrder === order.id ? '▲ Hide Details' : '▼ View Details'}
                </button>

                {selectedOrder === order.id && orderDetails && (
                  <div className="order-details">
                    <h4>Items in this order:</h4>
                    <div className="order-items">
                      {orderDetails.items && orderDetails.items.map((item) => (
                        <div key={item.id} className="order-item">
                          <div className="item-info">
                            <p className="item-name">{item.name || 'Product'}</p>
                            <p className="item-qty">Quantity: {item.quantity}</p>
                          </div>
                          <p className="item-total">
                            Rs. {parseFloat(item.price * item.quantity).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="order-summary">
                      <div className="summary-row">
                        <span>Order Status:</span>
                        <strong>{order.status.charAt(0).toUpperCase() + order.status.slice(1)}</strong>
                      </div>
                      <div className="summary-row">
                        <span>Placed on:</span>
                        <strong>{formatDate(order.created_at)}</strong>
                      </div>
                      <div className="summary-row">
                        <span>Expected Delivery:</span>
                        <strong>3-5 business days</strong>
                      </div>
                    </div>

                    <div className="order-actions">
                      {order.status !== 'cancelled' && order.status !== 'delivered' && (
                        <button className="action-btn danger">Cancel Order</button>
                      )}
                      <button className="action-btn">Return Items</button>
                      <button className="action-btn">Track Order</button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default OrdersPage;
