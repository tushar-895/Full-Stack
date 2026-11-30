export default function CartItem({ item, onChangeQuantity, onRemove }) {
  return (
    <article className="cart-row">
      <img src={item.image || "https://placehold.co/120x100?text=Mobile"} alt={item.model} />
      <div className="cart-description">
        <h3>{item.brand} {item.model}</h3>
        <p>₹{Number(item.price).toLocaleString("en-IN")} each</p>
      </div>
      <div className="quantity-control">
        <button aria-label="Decrease quantity" onClick={() => onChangeQuantity(item._id, -1)}>−</button>
        <span>{item.quantity}</span>
        <button
          aria-label="Increase quantity"
          onClick={() => onChangeQuantity(item._id, 1)}
          disabled={item.quantity >= item.stock}
        >+</button>
      </div>
      <strong>₹{(item.price * item.quantity).toLocaleString("en-IN")}</strong>
      <button className="text-button" onClick={() => onRemove(item._id)}>Remove</button>
    </article>
  );
}
