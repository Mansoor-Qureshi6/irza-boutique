import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db, auth } from "../firebase";
import { useNavigate } from "react-router-dom";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!auth.currentUser) {
      navigate("/login");
      return;
    }

    const ordersRef = ref(db, "orders/" + auth.currentUser.uid);

    const unsubscribe = onValue(ordersRef, (snapshot) => {
      const data = snapshot.val();

      if (data) {
        const ordersArray = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));

        // Show latest first
        setOrders(ordersArray.reverse());
      } else {
        setOrders([]);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, [navigate]);

  if (loading) {
    return <p style={{ marginTop: "40px" }}>Loading orders...</p>;
  }

  return (
    <div style={{ marginTop: "40px" }}>
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        orders.map((order) => (
          <div
            key={order.id}
            className="cart-item"
            style={{ marginBottom: "20px" }}
          >
            <p>
              <strong>Total:</strong> ₹ {order.total}
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {new Date(order.createdAt).toLocaleString()}
            </p>

            <p>
              <strong>Items:</strong> {order.items.length}
            </p>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default MyOrders;
