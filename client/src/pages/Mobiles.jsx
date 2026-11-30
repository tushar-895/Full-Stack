import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { API_URL } from "../api";
import MobileCard from "../components/MobileCard";

export default function Mobiles({ onAdd }) {
  const [mobiles, setMobiles] = useState([]);
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("");
  const [maximum, setMaximum] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchParams] = useSearchParams();

  useEffect(() => {
    setBrand(searchParams.get("brand") || "");
  }, [searchParams]);

  useEffect(() => {
    async function loadMobiles() {
      try {
        const response = await fetch(`${API_URL}/api/mobiles`);
        if (!response.ok) throw new Error("Could not load mobiles");
        setMobiles(await response.json());
      } catch (problem) {
        setError(problem.message);
      } finally {
        setLoading(false);
      }
    }
    loadMobiles();
  }, []);

  const brands = useMemo(() => [...new Set(mobiles.map((mobile) => mobile.brand))], [mobiles]);
  const filtered = mobiles.filter((mobile) => {
    const matchesText = `${mobile.brand} ${mobile.model}`.toLowerCase().includes(search.toLowerCase());
    const matchesBrand = !brand || mobile.brand.toLowerCase() === brand.toLowerCase();
    const matchesPrice = !maximum || Number(mobile.price) <= Number(maximum);
    return matchesText && matchesBrand && matchesPrice;
  });

  return (
    <section className="section">
      <p className="eyebrow">The full collection</p>
      <h1>All mobiles</h1>
      <div className="filter-bar">
        <input aria-label="Search mobiles" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search brand or model" />
        <select aria-label="Filter by brand" value={brand} onChange={(event) => setBrand(event.target.value)}>
          <option value="">All brands</option>
          {brands.map((name) => <option key={name}>{name}</option>)}
        </select>
        <input aria-label="Maximum price" type="number" min="0" value={maximum} onChange={(event) => setMaximum(event.target.value)} placeholder="Maximum price (₹)" />
      </div>
      {loading && <p>Loading mobiles…</p>}
      {error && <p className="message error">{error}</p>}
      {!loading && !error && filtered.length === 0 && <p className="empty-state">No products match those filters.</p>}
      <div className="product-grid">
        {filtered.map((mobile) => <MobileCard key={mobile._id} mobile={mobile} onAdd={onAdd} />)}
      </div>
    </section>
  );
}
