import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { API_URL } from "../api";

export default function MobileDetails({ onAdd }) {
  const { id } = useParams();
  const [mobile, setMobile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/api/mobiles/${id}`)
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Mobile not found");
        setMobile(data);
      })
      .catch((problem) => setError(problem.message));
  }, [id]);

  if (error) return <section className="section"><p className="message error">{error}</p><Link to="/mobiles">Back to mobiles</Link></section>;
  if (!mobile) return <section className="section"><p>Loading mobile…</p></section>;

  return (
    <section className="section detail-layout">
      <div className="detail-image">
        <img src={mobile.image || "https://placehold.co/800x650?text=Mobile"} alt={`${mobile.brand} ${mobile.model}`} />
      </div>
      <div className="detail-copy">
        <p className="eyebrow">{mobile.brand}</p>
        <h1>{mobile.model}</h1>
        <p className="price detail-price">₹{Number(mobile.price).toLocaleString("en-IN")}</p>
        <p>{mobile.description || "A great everyday smartphone."}</p>
        <dl className="spec-list">
          <div><dt>RAM</dt><dd>{mobile.ram || "Not specified"}</dd></div>
          <div><dt>Storage</dt><dd>{mobile.storage || "Not specified"}</dd></div>
          <div><dt>Color</dt><dd>{mobile.color || "Not specified"}</dd></div>
          <div><dt>Available stock</dt><dd>{mobile.stock}</dd></div>
        </dl>
        <button className="button" onClick={() => onAdd(mobile)} disabled={mobile.stock < 1}>
          {mobile.stock < 1 ? "Out of stock" : "Add to cart"}
        </button>
      </div>
    </section>
  );
}
