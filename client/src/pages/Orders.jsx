import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { API_URL } from "../api";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const location = useLocation();

  useEffect(() => {
    fetch(`${API_URL}/api/orders`)
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Could not load orders");
        setOrders(data);
      })
      .catch((problem) => setError(problem.message));
  }, []);

  return (
    <section className="section">
      <p className="eyebrow">Purchase history</p>
      <h1>Orders</h1>
      {location.state?.confirmation && (
        <p className="message success">Order placed successfully. Order ID: {location.state.confirmation}</p>
      )}
      {error && <p className="message error">{error}</p>}
      {!error && orders.length === 0 && <p className="empty-state">No orders have been placed yet.</p>}
      <div className="order-list">
        {orders.map((order) => (
          <article className="order-card" key={order._id}>
            <div className="order-heading">
              <div><p className="eyebrow">Order ID</p><strong>{order._id}</strong></div>
              <span className="status">{order.orderStatus}</span>
            </div>
            <p>Customer: {order.customerName} · {order.email}</p>
            <ul>{order.items.map((item, index) => <li key={`${item.mobileId}-${index}`}>{item.model} × {item.quantity}</li>)}</ul>
            <strong>Total: ₹{Number(order.totalAmount).toLocaleString("en-IN")}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}
