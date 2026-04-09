import '../styles/CategoryPage.css';

const mobilesProducts = [
  {
    id: 'mob-1',
    name: 'iPhone 17 Pro max',
    price: 'Rs. 1,59,999',
    tag: 'New Launch',
    image: 'https://www.apple.com/newsroom/images/2025/09/apple-unveils-iphone-17-pro-and-iphone-17-pro-max/article/Apple-iPhone-17-Pro-cosmic-orange-250909_inline.jpg.large_2x.jpg',
  },
  {
    id: 'mob-2',
    name: 'Samsung Galaxy S24',
    price: 'Rs. 39,999',
    tag: 'Best Seller',
    image: 'https://www.pricerunner.com/product/3037343452/Samsung-Galaxy-S24-128GB.jpg',
  },
  {
    id: 'mob-3',
    name: 'OnePlus 13',
    price: 'Rs. 59,999',
    tag: 'Top Rated',
    image: 'https://oasis.opstatics.com/content/dam/oasis/page/2024/global/phones/13/specs/13-blue.png',
  },
  {
    id: 'mob-4',
    name: 'Google Pixel 10',
    price: 'Rs. 69,999',
    tag: 'Trending',
    image: 'https://cdn.beebom.com/mobile/google-pixel-10-front-and-back7.png',
  },
  {
    id: 'mob-5',
    name: 'Xiaomi 14 Ultra',
    price: 'Rs. 1,09,999',
    tag: 'Limited Offer',
    image: 'https://www.schmidtisblog.de/wp-content/uploads/2025/12/Xiaomi_17_Ultra.webp',
  },
  {
    id: 'mob-6',
    name: 'OPPO Find X9',
    price: 'Rs. 72,999',
    tag: 'New Arrival',
    image: 'https://tse1.mm.bing.net/th/id/OIP.HP1FFqsCyC9-qaAIdNIcgwHaIp?pid=Api&P=0&h=180',
  },
  {
    id: 'mob-7',
    name: 'Vivo X300',
    price: 'Rs. 56,999',
    tag: 'Best Value',
    image: 'https://fdn.gsmarena.com/imgroot/news/25/09/vivo-x300-pro-colors-design/inline/-1200/gsmarena_002.jpg',
  },
  {
    id: 'mob-8',
    name: 'Motorola Edge 70',
    price: 'Rs. 31,999',
    tag: 'Budget Pick',
    image: 'https://cdn.beebom.com/mobile/motorola-edge-70-front-back.png',
  },
];

function MobilesPage({ onBack, addToCart }) {
  return (
    <div className="category-page mobiles-page">
      <div className="category-header mobiles-header">
        <button className="back-btn" onClick={onBack}>
          ← Back to Home
        </button>
        <div className="category-title-section">
          <span className="category-logo">📱</span>
          <div>
            <h1>Mobiles & Smartphones</h1>
            <p>Latest phones with cutting-edge technology | {mobilesProducts.length} products</p>
          </div>
        </div>
      </div>

      <main className="category-products">
        <div className="products-grid">
          {mobilesProducts.map((product) => (
            <article key={product.id} className="category-product-card mobile-card">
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

export default MobilesPage;
