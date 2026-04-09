import '../styles/CategoryPage.css';

const fashionProducts = [
  {
    id: 'fash-1',
    name: 'Paithani Silk Saree',
    price: 'Rs. 5,599',
    tag: 'New Arrival',
    image: 'https://assets0.mirraw.com/images/12950009/image_zoom.jpeg?1732013996',
  },
  {
    id: 'fash-2',
    name: 'Jodhpuri Suit',
    price: 'Rs. 6,299',
    tag: 'Best Seller',
    image: 'https://www.vastradi.com/cdn/shop/products/Purple-Colour-Rayon-Jodhpuri-Suit-VSSH1130015.jpg?v=1748861851',
  },
  {
    id: 'fash-3',
    name: 'Casual Summer Dress',
    price: 'Rs. 1,899',
    tag: 'Limited Offer',
    image: 'https://www.libas.in/cdn/shop/files/29867I_2Main_7e0fa86d-8dd1-4461-a741-94533b962fc4.jpg?v=1761741200&width=1080',
  },
  {
    id: 'fash-4',
    name: 'Paithani lehenga choli',
    price: 'Rs. 1,499',
    tag: 'Top Rated',
    image: 'https://satyampaithani.com/cdn/shop/files/Orange_Color_Jacquard_Silk_Paithani_Lehenga_With_Zari_Work_Lehenga_Choli_Set_-_Ahesas-2020360_600x_4608b402-3edb-4f45-afa5-60a517edf758.webp?v=1734522087',
  },
  {
    id: 'fash-5',
    name: 'Womens Sweater',
    price: 'Rs. 1,199',
    tag: 'New Arrival',
    image: 'https://tse2.mm.bing.net/th/id/OIP.9ADX0KI28y4CVVkRiLs41QHaHa?pid=Api&P=0&h=180',
  },
  {
    id: 'fash-6',
    name: 'Womens Dress',
    price: 'Rs. 599',
    tag: 'Premium',
    image: 'https://www.libas.in/cdn/shop/files/29867I_2Main_7e0fa86d-8dd1-4461-a741-94533b962fc4.jpg?v=1761741200&width=1080',
  },
  {
    id: 'fash-7',
    name: 'leather jacket',
    price: 'Rs. 999',
    tag: 'Trending',
    image: 'https://www.saintg.in/cdn/shop/files/Untitled-2_0002_Untitled-23.1.jpg?v=1758114133',
  },
  {
    id: 'fash-8',
    name: 'Linen Summer T-Shirt',
    price: 'Rs. 799',
    tag: 'Budget Pick',
    image: 'https://www.jiomart.com/images/product/original/rv5xmlhnhz/eyebogler-polo-tshirts-for-men-t-shirt-for-men-men-t-shirt-men-tshirt-tshirt-for-men-t-shirts-tshirts-oversized-tshirt-men-tshirt-men-s-polo-neck-regular-fit-half-sleeves-colorblocked-t-shirt-printed-tshirt-product-images-rv5xmlhnhz-2-202503181354.jpg?im=Resize=(500,630)',
  },
];

function FashionPage({ onBack, addToCart }) {
  return (
    <div className="category-page fashion-page">
      <div className="category-header fashion-header">
        <button className="back-btn" onClick={onBack}>
          ← Back to Home
        </button>
        <div className="category-title-section">
          <span className="category-logo">👔</span>
          <div>
            <h1>Fashion & Apparel</h1>
            <p>Trendy clothes and accessories | {fashionProducts.length} products</p>
          </div>
        </div>
      </div>

      <main className="category-products">
        <div className="products-grid">
          {fashionProducts.map((product) => (
            <article key={product.id} className="category-product-card fashion-card">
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

export default FashionPage;
