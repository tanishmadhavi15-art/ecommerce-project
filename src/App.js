import { useState, useEffect } from 'react';
import './App.css';
import SignIn from './pages/SignIn';
import MobilesPage from './pages/MobilesPage';
import FashionPage from './pages/FashionPage';
import HomePage from './pages/HomePage';
import ElectronicsPage from './pages/ElectronicsPage';
import CartPage from './pages/CartPage';
import OrdersPage from './pages/OrdersPage';
import Header from './components/Header';

const carouselSlides = [
  {
    id: 1,
    category: 'Mobiles',
    icon: '📱',
    title: 'Latest Mobiles Collection',
    description: 'Discover the newest smartphones and mobile devices with cutting-edge technology.',
    offer: 'Up to 20% off on premium models',
    tagline: 'Stay Connected. Stay Smart.',
    backgroundImage: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 2,
    category: 'Fashion',
    icon: '👗',
    title: 'Trendy Fashion Wear',
    description: 'Explore the latest fashion trends with our exclusive collection of clothing and accessories.',
    offer: 'Starting from Rs. 299',
    tagline: 'Style. Comfort. Elegance.',
    backgroundImage: 'https://images.unsplash.com/photo-1539533057671-96c0154c0eae?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 3,
    category: 'Home',
    icon: '🏠',
    title: 'Home & Living Essentials',
    description: 'Transform your home with our curated collection of furniture, decor, and home appliances.',
    offer: 'Minimum 40% off on selected items',
    tagline: 'Make Your House A Home.',
    backgroundImage: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 4,
    category: 'Electronics',
    icon: '⚡',
    title: 'Premium Electronics',
    description: 'Find the best electronics for your lifestyle - from gadgets to large appliances.',
    offer: 'Combo deals available',
    tagline: 'Power Your Life. Elevate Your Experience.',
    backgroundImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
  }
];

const quickCategories = [
  {
    id: 1,
    name: 'Mobiles',
    offer: 'Up to 20% off',
    icon: '📱',
  },
  {
    id: 2,
    name: 'Fashion',
    offer: 'Starting Rs. 299',
    icon: '👗',
  },
  {
    id: 3,
    name: 'Home',
    offer: 'Min 40% off',
    icon: '🏠',
  },
  {
    id: 4,
    name: 'Electronics',
    offer: 'Combo deals',
    icon: '⚡',
  },
];

const lightningDeals = [
  {
    id: 1,
    title: 'Smartwatch Flash Sale',
    info: 'Ends in 04:20:15',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    discount: 'Up to 40% off',
  },
  {
    id: 2,
    title: 'Home Appliance Week',
    info: 'Extra 15% with bank card',
    image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=800&q=80',
    discount: 'Min 30% off',
  },
  {
    id: 3,
    title: 'Sneaker Carnival',
    info: 'Buy 2 and save Rs. 500',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    discount: 'Upto 50% off',
  },
  {
    id: 4,
    title: 'Electronics Bonanza',
    info: 'Limited time offer',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80',
    discount: 'Extra 20% off',
  },
];

const products = [
  {
    id: 1,
    name: 'Noise Cancelling Headphones',
    price: 'Rs. 3,499',
    tag: 'Best Seller',
    image:
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 2,
    name: 'Cotton Casual Shirt',
    price: 'Rs. 899',
    tag: 'Limited Offer',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 3,
    name: 'Compact Blender',
    price: 'Rs. 1,599',
    tag: 'Top Rated',
    image:
      'https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 4,
    name: 'Running Shoes',
    price: 'Rs. 2,299',
    tag: 'Trending',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80',
  },
];

function App() {
  const [showSignIn, setShowSignIn] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentDealSlide, setCurrentDealSlide] = useState(0);
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showOrders, setShowOrders] = useState(false);
  const [user, setUser] = useState(null);

  // Load user from localStorage on app mount
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const addToCart = (product) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCartItems(cartItems.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCartItems(cartItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      ));
    }
  };

  const clearCart = () => {
    setCartItems([]);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const dealInterval = setInterval(() => {
      setCurrentDealSlide((prev) => (prev + 1) % lightningDeals.length);
    }, 4000);
    return () => clearInterval(dealInterval);
  }, []);

  const handleDotClick = (index) => {
    setCurrentSlide(index);
  };

  if (showSignIn) {
    return (
      <>
        <Header 
          onSignIn={() => setShowSignIn(false)} 
          onShowCart={() => setShowCart(true)} 
          onShowOrders={() => setShowOrders(true)}
          onNavigateCategory={setSelectedCategory}
          cartItems={cartItems.length}
          user={user}
          onLogout={handleLogout}
        />
        <SignIn
          onBack={() => setShowSignIn(false)}
          onAuthSuccess={(userData) => {
            setUser(userData);
            setShowSignIn(false);
          }}
        />
      </>
    );
  }

  if (showCart) {
    return (
      <>
        <Header 
          onSignIn={() => setShowSignIn(true)} 
          onShowCart={() => setShowCart(false)} 
          onShowOrders={() => setShowOrders(true)}
          onNavigateCategory={setSelectedCategory}
          cartItems={cartItems.length}
          user={user}
          onLogout={handleLogout}
        />
        <CartPage cartItems={cartItems} onBack={() => setShowCart(false)} removeFromCart={removeFromCart} updateQuantity={updateQuantity} user={user} clearCart={clearCart} />
      </>
    );
  }

  if (showOrders) {
    return (
      <>
        <Header 
          onSignIn={() => setShowSignIn(true)} 
          onShowCart={() => setShowCart(true)} 
          onShowOrders={() => setShowOrders(false)}
          onNavigateCategory={setSelectedCategory}
          cartItems={cartItems.length}
          user={user}
          onLogout={handleLogout}
        />
        <OrdersPage onBack={() => setShowOrders(false)} user={user} />
      </>
    );
  }

  if (selectedCategory === 'Mobiles') {
    return (
      <>
        <Header 
          onSignIn={() => setShowSignIn(true)} 
          onShowCart={() => setShowCart(true)} 
          onShowOrders={() => setShowOrders(true)}
          onNavigateCategory={setSelectedCategory}
          cartItems={cartItems.length}
          user={user}
          onLogout={handleLogout}
        />
        <MobilesPage onBack={() => setSelectedCategory(null)} addToCart={addToCart} />
      </>
    );
  }

  if (selectedCategory === 'Fashion') {
    return (
      <>
        <Header 
          onSignIn={() => setShowSignIn(true)} 
          onShowCart={() => setShowCart(true)} 
          onShowOrders={() => setShowOrders(true)}
          onNavigateCategory={setSelectedCategory}
          cartItems={cartItems.length}
          user={user}
          onLogout={handleLogout}
        />
        <FashionPage onBack={() => setSelectedCategory(null)} addToCart={addToCart} />
      </>
    );
  }

  if (selectedCategory === 'Home') {
    return (
      <>
        <Header 
          onSignIn={() => setShowSignIn(true)} 
          onShowCart={() => setShowCart(true)} 
          onShowOrders={() => setShowOrders(true)}
          onNavigateCategory={setSelectedCategory}
          cartItems={cartItems.length}
          user={user}
          onLogout={handleLogout}
        />
        <HomePage onBack={() => setSelectedCategory(null)} addToCart={addToCart} />
      </>
    );
  }

  if (selectedCategory === 'Electronics') {
    return (
      <>
        <Header 
          onSignIn={() => setShowSignIn(true)} 
          onShowCart={() => setShowCart(true)} 
          onShowOrders={() => setShowOrders(true)}
          onNavigateCategory={setSelectedCategory}
          cartItems={cartItems.length}
          user={user}
          onLogout={handleLogout}
        />
        <ElectronicsPage onBack={() => setSelectedCategory(null)} addToCart={addToCart} />
      </>
    );
  }

  return (
    <div className="home-page">
      <Header 
        onSignIn={() => setShowSignIn(true)} 
        onShowCart={() => setShowCart(true)} 
        onShowOrders={() => setShowOrders(true)}
        onNavigateCategory={setSelectedCategory}
        cartItems={cartItems.length}
        user={user}
        onLogout={handleLogout}
      />

      <section className="hero-carousel">
        <div className="carousel-wrapper">
          {carouselSlides.map((slide, index) => (
            <div
              key={slide.id}
              className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setSelectedCategory(slide.category)}
              style={{
                backgroundImage: `url('${slide.backgroundImage}')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="carousel-detail-solo">
                <p className="carousel-icon">{slide.icon}</p>
                <h3>{slide.title}</h3>
                <p>{slide.description}</p>
                <p className="carousel-tagline">{slide.tagline}</p>
                <p className="carousel-offer">{slide.offer}</p>
                <button type="button" onClick={() => setSelectedCategory(slide.category)}>Shop Now</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <main className="sections">
        <section className="card category-section">
          <h3>Pick Your Category</h3>
          <div className="category-grid">
            {quickCategories.map((category) => (
              <button
                key={category.id}
                className="category-btn"
                onClick={() => setSelectedCategory(category.name)}
              >
                <div className="category-icon">{category.icon}</div>
                <h4>{category.name}</h4>
                <p>{category.offer}</p>
                <span className="shop-now">Shop Now →</span>
              </button>
            ))}
          </div>
        </section>

        <section className="card deal-section">
          <h3>Lightning Deals</h3>
          <div className="deals-carousel">
            <div className="deals-carousel-wrapper">
              {lightningDeals.map((deal, index) => (
                <div
                  key={deal.id}
                  className={`deals-slide ${index === currentDealSlide ? 'active' : ''}`}
                >
                  <img className="deals-image" src={deal.image} alt={deal.title} />
                  <div className="deals-overlay">
                    <div className="deals-content">
                      <span className="deals-discount">{deal.discount}</span>
                      <h4>{deal.title}</h4>
                      <p>{deal.info}</p>
                      <button className="deals-btn" type="button">View Deal</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="card product-section">
          <h3>Top Picks For You</h3>
          <div className="product-grid">
            {products.map((product) => (
              <article key={product.id} className="product-card">
                <img className="product-image" src={product.image} alt={product.name} />
                <span>{product.tag}</span>
                <h4>{product.name}</h4>
                <p>{product.price}</p>
                <button type="button">Add to Cart</button>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <p>MiniMart | Built as a mini e-commerce project using React.</p>
      </footer>
    </div>
  );
}

export default App;
