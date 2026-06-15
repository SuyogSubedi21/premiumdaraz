import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../features/cartSlice";
import "../App.css";

function Cart() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <main className="cart-page">
      <h1>Your Cart</h1>

      {items.length === 0 ? (
        <div className="cart-box">
          <p>Your cart is empty.</p>
          <p>Add products from the product details page.</p>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {items.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} />
                <div className="cart-item-info">
                  <h2>{item.title}</h2>
                  <p>
                    ${item.price} × {item.qty}
                  </p>
                </div>
                <p className="cart-item-total">
                  ${(item.price * item.qty).toFixed(2)}
                </p>
                <button
                  className="cart-remove"
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Total: ${total.toFixed(2)}</h2>
            <button className="cart-clear" onClick={() => dispatch(clearCart())}>
              Clear Cart
            </button>
          </div>
        </>
      )}
    </main>
  );
}

export default Cart;
