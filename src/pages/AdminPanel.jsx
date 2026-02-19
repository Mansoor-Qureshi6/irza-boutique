import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db, auth } from "../firebase";
import { useNavigate } from "react-router-dom";

function AdminPanel() {
  const [orders, setOrders] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    if (!auth.currentUser) {
      navigate("/login");
      return;
    }

    // 🔥 Only allow admin email
    if (auth.currentUser.email !== "yousafqureshi271@gmail.com") {
      navigate("/");
      return;
    }

    const ordersRef = ref(db, "orders");

    onValue(ordersRef, (snapshot) => {
      const data = snapshot.val();
      setOrders(data || {});
    });
  }, [navigate]);

  return (
    <div style={{ marginTop: "40px" }}>
      <h2>Admin Panel - All Orders</h2>

      {Object.keys(orders).length === 0 ? (
        <p>No orders found</p>
      ) : (
        Object.keys(orders).map((userId) => (
          <div key={userId} style={{ marginBottom: "20px" }}>
            <h3>User ID: {userId}</h3>

            {Object.keys(orders[userId]).map((orderId) => {
              const order = orders[userId][orderId];

              return (
                <div
                  key={orderId}
                  style={{
                    border: "1px solid #ccc",
                    padding: "10px",
                    marginBottom: "10px",
                  }}
                >
                  <p>
                    <strong>Total:</strong> ₹ {order.total}
                  </p>

                  <p>
                    <strong>Date:</strong>{" "}
                    {new Date(order.createdAt).toLocaleString()}
                  </p>

                </div>
              );
            })}
          </div>
        ))
      )}
    </div>
  );
}

export default AdminPanel;
