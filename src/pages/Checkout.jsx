import { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { ref, push } from "firebase/database";
import { db, auth } from "../firebase";

function Checkout() {
  const { cartItems, clearCart } = useContext(CartContext);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleOrder = async (e) => {
    e.preventDefault();

    if (!auth.currentUser) {
      alert("Please login before placing order");
      navigate("/login");
      return;
    }

    if (cartItems.length === 0) {
      alert("Cart is empty");
      return;
    }

    try {
      setLoading(true);

      const ordersRef = ref(db, "orders/" + auth.currentUser.uid);

      await push(ordersRef, {
        items: cartItems,
        total: totalPrice,
        createdAt: new Date().toISOString(),
      });

      clearCart();
      setOrderPlaced(true);
    } catch (error) {
      alert("Something went wrong: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (orderPlaced) {
      const timer = setTimeout(() => {
        navigate("/");
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [orderPlaced, navigate]);

  if (orderPlaced) {
    return (
      <div style={{ marginTop: "40px", textAlign: "center" }}>
        <h2>🎉 Order Placed Successfully!</h2>
        <p>Thank you for shopping with Irza Boutique.</p>
        <p>Redirecting to home...</p>
      </div>
    );
  }

  return (
    <div style={{ marginTop: "40px" }}>
      <h2>Checkout</h2>
      <h3>Total: ₹ {totalPrice}</h3>

      <form onSubmit={handleOrder} className="checkout-form">
        <input type="text" placeholder="Full Name" required />
        <input type="tel" placeholder="Phone Number" required />
        <input type="text" placeholder="Address" required />
        <input type="text" placeholder="City" required />

        <button className="button" disabled={loading}>
          {loading ? "Placing Order..." : "Place Order"}
        </button>
      </form>
    </div>
  );
}

export default Checkout;
