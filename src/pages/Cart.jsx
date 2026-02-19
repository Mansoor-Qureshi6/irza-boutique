import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import  {Link}  from "react-router-dom";
function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useContext(CartContext);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div>
      <h1>Your Cart</h1>

      {cartItems.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p>₹ {item.price}</p>

                <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  <button onClick={() => decreaseQuantity(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQuantity(item.id)}>+</button>
                </div>

                <button
                  className="button"
                  onClick={() => removeFromCart(item.id)}
                  style={{ marginTop: "10px" }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div style={{ marginTop: "20px" }}>
            <h2>Total: ₹ {totalPrice}</h2>
            <Link to="/checkout">
  <button className="button">
    Proceed to Checkout
  </button>
</Link>

          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
