import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";

export default function Cart({ cart, onChangeQuantity, onRemove }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <section className="section center">
        <h1>Your cart is empty</h1>
        <p>Browse the collection and add a mobile to get started.</p>
        <Link className="button" to="/mobiles">Browse mobiles</Link>
      </section>
    );
  }

  return (
    <section className="section">
      <p className="eyebrow">Your selection</p>
      <h1>Shopping cart</h1>
      <div className="cart-list">
        {cart.map((item) => (
          <CartItem key={item._id} item={item} onChangeQuantity={onChangeQuantity} onRemove={onRemove} />
        ))}
      </div>
      <div className="cart-total">
        <h2>Total: ₹{total.toLocaleString("en-IN")}</h2>
        <Link className="button" to="/checkout">Continue to checkout</Link>
      </div>
    </section>
  );
}
