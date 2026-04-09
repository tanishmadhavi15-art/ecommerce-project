import '../styles/CategoryPage.css';

const homeProducts = [
  {
    id: 'home-1',
    name: 'LED Table Lamp',
    price: 'Rs. 1,299',
    tag: 'Top Rated',
    image: 'https://i5.walmartimages.com/seo/FNYOXU-LED-Table-Lamp-Modern-Minimalist-Dimmable-Spiral-12W-3-Color-Bedside-Lamp-Desk-Light-Bedroom-Living-Room-Office-Nightstand-Bookshelf-Black_837bfbcf-c07f-4a96-a950-c2013e7ae92b.a8a274e81ab6d27bd9e3d54d274de842.jpeg',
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
    image: 'https://m.media-amazon.com/images/I/91GwBsabqhL.jpg',
  },
  {
    id: 'home-4',
    name: 'Wall Mounted Shelf',
    price: 'Rs. 2,499',
    tag: 'Trending',
    image: 'https://tse1.mm.bing.net/th/id/OIP.txSFzPRaqy1GwfOz2hIvxwHaHa?pid=Api&P=0&h=180',
  },
  {
    id: 'home-5',
    name: 'Queen Bed Frame',
    price: 'Rs. 15,999',
    tag: 'Premium',
    image: 'https://tse1.mm.bing.net/th/id/OIP.LieEHRXWG6Jr0i1MpofpbAHaHa?pid=Api&P=0&h=180',
  },
  {
    id: 'home-6',
    name: 'Modern Sofa Set',
    price: 'Rs. 22,999',
    tag: 'Luxury',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'home-7',
    name: 'Ceiling Fan',
    price: 'Rs. 1,199',
    tag: 'Budget Pick',
    image: 'https://tse3.mm.bing.net/th/id/OIP.mss4uFLbv791JfvRh0uH8QHaEO?pid=Api&P=0&h=180',
  },
  {
    id: 'home-8',
    name: 'Kitchen Storage Cabinet',
    price: 'Rs. 4,499',
    tag: 'Limited Offer',
    image: 'https://tse2.mm.bing.net/th/id/OIP.20pAbXofSOseMiuZL9mMjwHaHa?pid=Api&P=0&h=180',
  },
];

function HomePage({ onBack, addToCart }) {
  return (
    <div className="category-page home-page">
      <div className="category-header home-header">
        <button className="back-btn" onClick={onBack}>
          ← Back to Home
        </button>
        <div className="category-title-section">
          <span className="category-logo">🏠</span>
          <div>
            <h1>Home & Furniture</h1>
            <p>Beautiful and comfortable home decor | {homeProducts.length} products</p>
          </div>
        </div>
      </div>

      <main className="category-products">
        <div className="products-grid">
          {homeProducts.map((product) => (
            <article key={product.id} className="category-product-card home-card">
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

export default HomePage;
