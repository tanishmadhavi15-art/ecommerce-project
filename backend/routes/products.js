const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET all products OR filter by category
// Example: GET /api/products or GET /api/products?category_id=1
router.get('/', async (req, res) => {
  try {
    const { category_id } = req.query;

    let query = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    // If category_id is provided, filter by it
    if (category_id) {
      query += ' AND category_id = $1';
      params.push(category_id);
    }

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// GET a single product by ID
// Example: GET /api/products/mob-1
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM products WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// GET all categories
// Example: GET /api/products/categories
router.get('/categories/all', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM categories');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

module.exports = router;
