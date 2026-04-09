const pool = require('./db');
const fs = require('fs');
const path = require('path');

async function seedDatabase() {
  let client;
  try {
    client = await pool.connect();
    
    console.log('🌱 Starting database seeding...');

    // Clear existing data (optional - comment out if you want to keep)
    await client.query('DELETE FROM order_items;');
    await client.query('DELETE FROM orders;');
    await client.query('DELETE FROM cart;');
    await client.query('DELETE FROM products;');
    await client.query('DELETE FROM categories;');
    console.log('🗑️  Cleared existing data');

    // Read and execute data.sql
    const dataSqlPath = path.join(__dirname, './routes/data.sql');
    const dataSql = fs.readFileSync(dataSqlPath, 'utf8');
    
    await client.query(dataSql);
    
    console.log('✅ Database seeded successfully!');
    console.log('📊 Data inserted:');
    console.log('   - 4 Categories (Mobiles, Fashion, Home, Electronics)');
    console.log('   - 28 Products total (7 per category)');
    
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  } finally {
    if (client) client.release();
    await pool.end();
  }
}

seedDatabase();
