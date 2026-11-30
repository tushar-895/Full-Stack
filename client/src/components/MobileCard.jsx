import { Link } from "react-router-dom";

export default function MobileCard({ mobile, onAdd }) {
  return (
    <article className="product-card">
      <Link to={`/mobiles/${mobile._id}`} className="product-image">
        <img
          src={mobile.image || "https://placehold.co/600x420?text=Mobile"}
          alt={`${mobile.brand} ${mobile.model}`}
        />
      </Link>
      <div className="product-info">
        <p className="eyebrow">{mobile.brand}</p>
        <h3>{mobile.model}</h3>
        <p className="muted">{mobile.ram || "—"} RAM · {mobile.storage || "—"} storage</p>
        <p className="price">₹{Number(mobile.price).toLocaleString("en-IN")}</p>
        <div className="card-actions">
          <Link className="button button-light" to={`/mobiles/${mobile._id}`}>View details</Link>
          <button className="button" onClick={() => onAdd(mobile)} disabled={mobile.stock < 1}>
            {mobile.stock < 1 ? "Out of stock" : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
