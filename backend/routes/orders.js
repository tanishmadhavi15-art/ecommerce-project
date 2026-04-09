const express = require('express');
const router = express.Router();
const pool = require('../db');
const jwt = require('jsonwebtoken');

// Middleware to verify JWT token
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ error: 'Invalid token' });
    }
    req.userId = decoded.userId;
    next();
  });
};

// GET all orders for logged-in user
// GET /api/orders
router.get('/', verifyToken, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC',
      [req.userId]
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// GET specific order details with items
// GET /api/orders/:order_id
router.get('/:order_id', verifyToken, async (req, res) => {
  try {
    const { order_id } = req.params;

    // Get order details
    const orderResult = await pool.query(
      'SELECT * FROM orders WHERE id = $1 AND user_id = $2',
      [order_id, req.userId]
    );

    if (orderResult.rows.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Get order items
    const itemsResult = await pool.query(
      `SELECT oi.*, p.name, p.image_url 
       FROM order_items oi 
       JOIN products p ON oi.product_id = p.id 
       WHERE oi.order_id = $1`,
      [order_id]
    );

    res.json({
      order: orderResult.rows[0],
      items: itemsResult.rows,
    });
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

// CREATE new order from cart
// POST /api/orders
router.post('/', verifyToken, async (req, res) => {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN'); // Start transaction - all or nothing

    const { cartItems } = req.body;

    // Get cart items - either from database OR from request body
    let cartResult;
    
    if (cartItems && cartItems.length > 0) {
      // Use cart items from frontend request
      cartResult = { rows: cartItems };
    } else {
      // Try fetching from database (legacy approach)
      const dbCartResult = await client.query(
        `SELECT c.*, p.price, p.name, p.image_url
         FROM cart c 
         JOIN products p ON c.product_id = p.id 
         WHERE c.user_id = $1`,
        [req.userId]
      );
      cartResult = dbCartResult;
    }

    if (cartResult.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Cart is empty' });
    }

    // Calculate total amount
    let totalAmount = 0;
    cartResult.rows.forEach(item => {
      const price = typeof item.price === 'string' 
        ? parseFloat(item.price.replace('Rs. ', '').replace(/,/g, ''))
        : parseFloat(item.price);
      totalAmount += price * item.quantity;
    });

    // Create order
    const orderResult = await client.query(
      'INSERT INTO orders (user_id, total_amount, status) VALUES ($1, $2, $3) RETURNING *',
      [req.userId, totalAmount, 'pending']
    );

    const orderId = orderResult.rows[0].id;

    // Add items to order_items table
    for (const item of cartResult.rows) {
      const productId = item.product_id || item.id; // Handle both db and frontend formats
      const itemPrice = typeof item.price === 'string' 
        ? parseFloat(item.price.replace('Rs. ', '').replace(/,/g, ''))
        : parseFloat(item.price);
      
      await client.query(
        'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ($1, $2, $3, $4)',
        [orderId, productId, item.quantity, itemPrice]
      );
    }

    // Clear cart from database (if items were stored there)
    await client.query('DELETE FROM cart WHERE user_id = $1', [req.userId]);

    await client.query('COMMIT'); // Save all changes

    res.status(201).json({
      message: 'Order placed successfully',
      order: orderResult.rows[0],
    });
  } catch (error) {
    await client.query('ROLLBACK'); // Undo all changes if error
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Failed to create order' });
  } finally {
    client.release();
  }
});

// UPDATE order status (admin only)
// PUT /api/orders/:order_id
router.put('/:order_id', verifyToken, async (req, res) => {
  try {
    const { order_id } = req.params;
    const { status } = req.body;

    const validStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const result = await pool.query(
      'UPDATE orders SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 AND user_id = $3 RETURNING *',
      [status, order_id, req.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ message: 'Order updated', order: result.rows[0] });
  } catch (error) {
    console.error('Error updating order:', error);
    res.status(500).json({ error: 'Failed to update order' });
  }
});

module.exports = router;
