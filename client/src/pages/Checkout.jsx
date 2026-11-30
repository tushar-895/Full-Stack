import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { request } from "../api";

export default function Checkout({ cart, onOrder }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  async function submitOrder(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const form = new FormData(event.currentTarget);
    const values = Object.fromEntries(form.entries());
    if (!/^\d{10}$/.test(values.phone)) {
      setError("Enter a phone number containing exactly 10 digits.");
      setBusy(false);
      return;
    }

    try {
      const order = await request("/api/orders", {
        method: "POST",
        body: JSON.stringify({
          customerName: values.name,
          email: values.email,
          phone: values.phone,
          address: `${values.address}, ${values.city}, ${values.pincode}`,
          items: cart.map((item) => ({ mobileId: item._id, quantity: item.quantity }))
        })
      });
      onOrder();
      navigate("/orders", { state: { confirmation: order._id } });
    } catch (problem) {
      setError(problem.message);
    } finally {
      setBusy(false);
    }
  }

  if (cart.length === 0) {
    return <section className="section center"><h1>Nothing to check out</h1><Link to="/mobiles">Browse mobiles</Link></section>;
  }

  return (
    <section className="form-page">
      <p className="eyebrow">Almost there</p>
      <h1>Checkout</h1>
      <p>Cart total: <strong>₹{cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toLocaleString("en-IN")}</strong></p>
      <form className="form-card" onSubmit={submitOrder}>
        <label>Full name<input name="name" required minLength="2" /></label>
        <label>Email<input name="email" type="email" required /></label>
        <label>Phone<input name="phone" type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength="10" required /></label>
        <label>Address<input name="address" required minLength="5" /></label>
        <div className="two-fields">
          <label>City<input name="city" required /></label>
          <label>Pincode<input name="pincode" inputMode="numeric" pattern="[0-9]{6}" maxLength="6" required /></label>
        </div>
        {error && <p className="message error" role="alert">{error}</p>}
        <button className="button" disabled={busy}>{busy ? "Placing order…" : "Place sample order"}</button>
        <small>This academic demo does not collect payment details.</small>
      </form>
    </section>
  );
}
