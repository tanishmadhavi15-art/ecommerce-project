import logo2 from '../image/logo2.jpeg';

function Header({ onSignIn, onShowCart, onShowOrders, onNavigateCategory, cartItems, user, onLogout }) {
  // Debug logging
  console.log('User object:', user);
  if (user) {
    console.log('User name:', user.name);
    console.log('User email:', user.email);
    console.log('Full user JSON:', JSON.stringify(user));
  }
  
  const handleAuthClick = () => {
    if (user) {
      onLogout();
    } else {
      onSignIn();
    }
  };

  return (
    <header className="market-header">
      <div className="header-main">
        <img className="site-logo" src={logo2} alt="Site Logo" />
        <h1 className="brand">SwiftCart</h1>

        <div className="search-wrap">
          <input type="text" placeholder="Search for products, brands and more" />
          <button type="button">Search</button>
        </div>

        <div className="header-links">
          <button
            type="button"
            className="header-link-btn"
            onClick={handleAuthClick}
            title={user ? JSON.stringify(user) : 'Click to sign in'}
          >
            {user ? (
              <>
                Hello, {user.name || user.email || 'User'}
                <span style={{ marginLeft: '8px' }}>(Logout)</span>
              </>
            ) : (
              'Hello, sign in'
            )}
          </button>
          <button
            type="button"
            className="header-link-btn"
            onClick={onShowOrders}
          >
            Returns & Orders
          </button>
          <button
            type="button"
            className="header-link-btn"
            onClick={onShowCart}
          >
            Cart ({cartItems})
          </button>
        </div>
      </div>

      <div className="header-subnav">
        <button onClick={() => onNavigateCategory('Mobiles')} className="subnav-btn"><span>Mobiles</span></button>
        <button onClick={() => onNavigateCategory('Fashion')} className="subnav-btn"><span>Fashion</span></button>
        <button onClick={() => onNavigateCategory('Home')} className="subnav-btn"><span>Home</span></button>
        <button onClick={() => onNavigateCategory('Electronics')} className="subnav-btn"><span>Electronics</span></button>
      </div>
    </header>
  );
}

export default Header;
