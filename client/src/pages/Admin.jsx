import { useEffect, useState } from "react";
import { request } from "../api";

const blankMobile = {
  brand: "", model: "", price: "", ram: "", storage: "", color: "",
  image: "", description: "", stock: "0", category: "Smartphone"
};

export default function Admin() {
  const [mobiles, setMobiles] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(blankMobile);
  const [editingId, setEditingId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadData() {
    try {
      const [mobileData, orderData] = await Promise.all([
        request("/api/mobiles"),
        request("/api/orders")
      ]);
      setMobiles(mobileData);
      setOrders(orderData);
      setError("");
    } catch (problem) {
      setError(problem.message);
    }
  }

  useEffect(() => { loadData(); }, []);

  function changeField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function saveMobile(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock)
    };
    try {
      await request(editingId ? `/api/mobiles/${editingId}` : "/api/mobiles", {
        method: editingId ? "PUT" : "POST",
        body: JSON.stringify(payload)
      });
      setMessage(editingId ? "Mobile updated." : "Mobile added.");
      setForm(blankMobile);
      setEditingId("");
      await loadData();
    } catch (problem) {
      setError(problem.message);
    }
  }

  function editMobile(mobile) {
    setForm({
      brand: mobile.brand || "",
      model: mobile.model || "",
      price: String(mobile.price),
      ram: mobile.ram || "",
      storage: mobile.storage || "",
      color: mobile.color || "",
      image: mobile.image || "",
      description: mobile.description || "",
      stock: String(mobile.stock),
      category: mobile.category || "Smartphone"
    });
    setEditingId(mobile._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteMobile(id) {
    if (!window.confirm("Delete this mobile?")) return;
    try {
      await request(`/api/mobiles/${id}`, { method: "DELETE" });
      setMessage("Mobile deleted.");
      await loadData();
    } catch (problem) {
      setError(problem.message);
    }
  }

  async function updateStatus(order, orderStatus) {
    try {
      await request(`/api/orders/${order._id}`, {
        method: "PUT",
        body: JSON.stringify({ orderStatus })
      });
      setMessage("Order status updated.");
      await loadData();
    } catch (problem) {
      setError(problem.message);
    }
  }

  return (
    <section className="section">
      <p className="eyebrow">Academic demo · no login</p>
      <h1>Store admin</h1>
      <p className="admin-count">Products in catalogue: <strong>{mobiles.length}</strong></p>
      {error && <p className="message error" role="alert">{error}</p>}
      {message && <p className="message success" role="status">{message}</p>}

      <div className="admin-layout">
        <form className="form-card admin-form" onSubmit={saveMobile}>
          <h2>{editingId ? "Edit mobile" : "Add a mobile"}</h2>
          <label>Brand<input name="brand" value={form.brand} onChange={changeField} required /></label>
          <label>Model<input name="model" value={form.model} onChange={changeField} required /></label>
          <div className="two-fields">
            <label>Price (₹)<input name="price" type="number" min="0" value={form.price} onChange={changeField} required /></label>
            <label>Stock<input name="stock" type="number" min="0" value={form.stock} onChange={changeField} required /></label>
          </div>
          <div className="two-fields">
            <label>RAM<input name="ram" value={form.ram} onChange={changeField} /></label>
            <label>Storage<input name="storage" value={form.storage} onChange={changeField} /></label>
          </div>
          <label>Color<input name="color" value={form.color} onChange={changeField} /></label>
          <label>Category<input name="category" value={form.category} onChange={changeField} /></label>
          <label>Image URL<input name="image" type="url" value={form.image} onChange={changeField} /></label>
          <label>Description<textarea name="description" rows="3" value={form.description} onChange={changeField} /></label>
          <div className="card-actions">
            <button className="button">{editingId ? "Save changes" : "Add mobile"}</button>
            {editingId && <button type="button" className="button button-light" onClick={() => { setEditingId(""); setForm(blankMobile); }}>Cancel</button>}
          </div>
        </form>

        <div>
          <h2>Products ({mobiles.length})</h2>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Mobile</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
              <tbody>
                {mobiles.map((mobile) => (
                  <tr key={mobile._id}>
                    <td>{mobile.brand} {mobile.model}</td>
                    <td>₹{Number(mobile.price).toLocaleString("en-IN")}</td>
                    <td>{mobile.stock}</td>
                    <td><button className="text-button" onClick={() => editMobile(mobile)}>Edit</button><button className="text-button danger-text" onClick={() => deleteMobile(mobile._id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="section-heading admin-orders-heading"><div><p className="eyebrow">Purchases</p><h2>Customer orders</h2></div></div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Customer / ID</th><th>Total</th><th>Status</th></tr></thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td>{order.customerName}<br /><small>{order._id}</small></td>
                <td>₹{Number(order.totalAmount).toLocaleString("en-IN")}</td>
                <td>
                  <select value={order.orderStatus} onChange={(event) => updateStatus(order, event.target.value)} aria-label={`Status for order ${order._id}`}>
                    {["Pending", "Confirmed", "Delivered"].map((status) => <option key={status}>{status}</option>)}
                  </select>
                </td>
              </tr>
            ))}
            {orders.length === 0 && <tr><td colSpan="3">No orders yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  );
}
