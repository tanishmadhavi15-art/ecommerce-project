import '../styles/CategoryPage.css';

const electronicsProducts = [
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
  {
    id: 'elec-5',
    name: 'Portable Power Bank',
    price: 'Rs. 1,299',
    tag: 'New Arrival',
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'elec-6',
    name: 'Smart Watch',
    price: 'Rs. 4,999',
    tag: 'Premium',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'elec-7',
    name: 'Webcam HD',
    price: 'Rs. 1,599',
    tag: 'Budget Pick',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'elec-8',
    name: 'USB Hub 7-in-1',
    price: 'Rs. 1,799',
    tag: 'Best Value',
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?auto=format&fit=crop&w=700&q=80',
  },
];

function ElectronicsPage({ onBack, addToCart }) {
  return (
    <div className="category-page electronics-page">
      <div className="category-header electronics-header">
        <button className="back-btn" onClick={onBack}>
          ← Back to Home
        </button>
        <div className="category-title-section">
          <span className="category-logo">⚡</span>
          <div>
            <h1>Electronics & Accessories</h1>
            <p>Premium gadgets and accessories | {electronicsProducts.length} products</p>
          </div>
        </div>
      </div>

      <main className="category-products">
        <div className="products-grid">
          {electronicsProducts.map((product) => (
            <article key={product.id} className="category-product-card electronics-card">
              <div className="product-image-wrapper">
                <img className="category-product-image" src={product.image} alt={product.name} />
                <span className="product-badge">{product.tag}</span>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-price">{product.price}</p>
                <button className="add-to-cart-btn" type="button" onClick={() => addToCart(product)}>Add to Cart</button>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}

export default ElectronicsPage;
