import '../styles/CategoryPage.css';

const categoryProducts = {
  Mobiles: [
    {
      id: 'mob-1',
      name: 'iPhone 15 Pro',
      price: 'Rs. 79,999',
      tag: 'New Launch',
      image: 'https://images.unsplash.com/photo-1511707267537-b85faf00021e?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'mob-2',
      name: 'Samsung Galaxy S24',
      price: 'Rs. 54,999',
      tag: 'Best Seller',
      image: 'https://images.unsplash.com/photo-1511707267537-b85faf00021e?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'mob-3',
      name: 'OnePlus 12',
      price: 'Rs. 49,999',
      tag: 'Top Rated',
      image: 'https://images.unsplash.com/photo-1511707267537-b85faf00021e?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'mob-4',
      name: 'Google Pixel 8',
      price: 'Rs. 59,999',
      tag: 'Trending',
      image: 'https://images.unsplash.com/photo-1511707267537-b85faf00021e?auto=format&fit=crop&w=700&q=80',
    },
  ],
  Fashion: [
    {
      id: 'fash-1',
      name: 'Premium Cotton T-Shirt',
      price: 'Rs. 599',
      tag: 'New Arrival',
      image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'fash-2',
      name: 'Slim Fit Jeans',
      price: 'Rs. 1,299',
      tag: 'Best Seller',
      image: 'https://images.unsplash.com/photo-1542272604-787c62d465d1?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'fash-3',
      name: 'Casual Summer Dress',
      price: 'Rs. 1,899',
      tag: 'Limited Offer',
      image: 'https://images.unsplash.com/photo-1595777712802-91d2c50b98b5?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'fash-4',
      name: 'Formal Business Shirt',
      price: 'Rs. 1,499',
      tag: 'Top Rated',
      image: 'https://images.unsplash.com/photo-1596215578519-c21a5a3a3ba9?auto=format&fit=crop&w=700&q=80',
    },
  ],
  Home: [
    {
      id: 'home-1',
      name: 'LED Table Lamp',
      price: 'Rs. 1,299',
      tag: 'Top Rated',
      image: 'https://images.unsplash.com/photo-1565636192335-14275e911b19?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'home-2',
      name: 'Ergonomic Office Chair',
      price: 'Rs. 8,999',
      tag: 'Best Seller',
      image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'home-3',
      name: 'Dining Table Set',
      price: 'Rs. 12,999',
      tag: 'New Arrival',
      image: 'https://images.unsplash.com/photo-1571896349842-fb8fcb024edb?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'home-4',
      name: 'Wall Mounted Shelf',
      price: 'Rs. 2,499',
      tag: 'Trending',
      image: 'https://images.unsplash.com/photo-1572007996071-6fdf1ef99c51?auto=format&fit=crop&w=700&q=80',
    },
  ],
  Electronics: [
    {
      id: 'elec-1',
      name: 'Noise Cancelling Headphones',
      price: 'Rs. 3,499',
      tag: 'Best Seller',
      image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'elec-2',
      name: 'Bluetooth Speaker',
      price: 'Rs. 1,999',
      tag: 'Top Rated',
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'elec-3',
      name: 'Wireless Charger',
      price: 'Rs. 899',
      tag: 'Limited Offer',
      image: 'https://images.unsplash.com/photo-1591290619762-f1b1d8fb0c9f?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'elec-4',
      name: 'USB-C Cable (3 Pack)',
      price: 'Rs. 499',
      tag: 'Trending',
      image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?auto=format&fit=crop&w=700&q=80',
    },
  ],
};

function CategoryPage({ category, onBack }) {
  const products = categoryProducts[category] || [];

  return (
    <div className="category-page">
      <div className="category-header">
        <button className="back-btn" onClick={onBack}>
          ← Back
        </button>
        <h1>{category}</h1>
        <p>{products.length} products available</p>
      </div>

      <main className="category-products">
        <div className="products-grid">
          {products.map((product) => (
            <article key={product.id} className="category-product-card">
              <div className="product-image-wrapper">
                <img className="category-product-image" src={product.image} alt={product.name} />
                <span className="product-badge">{product.tag}</span>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-price">{product.price}</p>
                <button className="add-to-cart-btn" type="button">Add to Cart</button>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}

export default CategoryPage;
