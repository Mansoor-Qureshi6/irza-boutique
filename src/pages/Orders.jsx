function Orders() {
  const orders =
    JSON.parse(localStorage.getItem("orders")) || [];

  return (
    <div style={{ marginTop: "40px" }}>
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="cart-item">
            <div>
              <p><strong>Date:</strong> {order.date}</p>
              <p><strong>Total:</strong> ₹ {order.total}</p>
              <p><strong>Items:</strong> {order.items.length}</p>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;
