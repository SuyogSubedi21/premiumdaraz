import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import "./NavBar.css";

function Navbar() {
  const count = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.qty, 0)
  );

  return (
    <nav className="navbar">
      <Link to="/products" className="logo">Daraz Premium</Link>

      <div className="nav-links">
        <Link to="/products">Products</Link>
        <Link to="/cart" className="cart-link">
          Cart
          {count > 0 && <span className="cart-badge">{count}</span>}
        </Link>
        <Link to="/profile">Profile</Link>
        <Link to="/login" className="login-btn">Login</Link>
      </div>
    </nav>
  );
}

export default Navbar;