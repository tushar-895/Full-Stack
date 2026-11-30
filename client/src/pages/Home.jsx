import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../api";
import MobileCard from "../components/MobileCard";

export default function Home({ onAdd }) {
  const [mobiles, setMobiles] = useState([]);
  const [notices, setNotices] = useState([]);
  const [search, setSearch] = useState("");
  const [noticeSearch, setNoticeSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [noticesLoading, setNoticesLoading] = useState(true);
  const [error, setError] = useState("");
  const [noticeError, setNoticeError] = useState("");

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch(`${API_URL}/api/mobiles`);
        if (!response.ok) throw new Error("Could not load store mobiles");
        setMobiles(await response.json());
      } catch (problem) {
        setError(problem.message);
      } finally {
        setLoading(false);
      }
    }

    async function loadNotices() {
      try {
        const response = await fetch("https://fakestoreapi.com/products?limit=3");
        if (!response.ok) throw new Error("Sample notices are unavailable");
        setNotices(await response.json());
      } catch (problem) {
        setNoticeError(problem.message);
      } finally {
        setNoticesLoading(false);
      }
    }

    loadProducts();
    loadNotices();
  }, []);

  const matching = mobiles
    .filter((mobile) =>
      `${mobile.brand} ${mobile.model}`.toLowerCase().includes(search.toLowerCase())
    )
    .slice(0, 4);
  const brands = [...new Set(mobiles.map((mobile) => mobile.brand))];
  const matchingNotices = notices.filter((notice) =>
    `${notice.title} ${notice.category}`.toLowerCase().includes(noticeSearch.toLowerCase())
  );

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">Find your next phone</p>
          <h1>Smartphones for the way you live.</h1>
          <p>Explore trusted brands, compare features, and order with ease.</p>
          <Link className="button" to="/mobiles">Shop all mobiles</Link>
        </div>
        <div className="hero-art" aria-hidden="true">📱</div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Our collection</p>
            <h2>Featured smartphones</h2>
          </div>
          <label className="search-field">
            <span className="sr-only">Search mobiles by brand or model</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search brand or model"
            />
          </label>
        </div>
        {loading && <p>Loading mobiles…</p>}
        {error && <p className="message error">{error}. Start the server and connect MongoDB.</p>}
        {!loading && !error && matching.length === 0 && (
          <p className="empty-state">No mobiles yet. Add products from the Admin page.</p>
        )}
        <div className="product-grid">
          {matching.map((mobile) => <MobileCard key={mobile._id} mobile={mobile} onAdd={onAdd} />)}
        </div>
      </section>

      <section className="section soft-section">
        <p className="eyebrow">Shop by maker</p>
        <h2>Popular brands</h2>
        <div className="brand-list">
          {(brands.length ? brands : ["Samsung", "Apple", "OnePlus", "Xiaomi"]).map((brand) => (
            <Link key={brand} to={`/mobiles?brand=${encodeURIComponent(brand)}`}>{brand}</Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div><p className="eyebrow">Product API exercise</p><h2>Sample product notices</h2></div>
          <label className="search-field">
            <span className="sr-only">Search sample products</span>
            <input value={noticeSearch} onChange={(event) => setNoticeSearch(event.target.value)} placeholder="Search sample products" />
          </label>
        </div>
        <p className="muted">Demo data from Fake Store API; not for sale.</p>
        {noticesLoading && <p>Loading sample products…</p>}
        {noticeError && <p className="message error">{noticeError}</p>}
        {!noticesLoading && !noticeError && matchingNotices.length === 0 && <p className="empty-state">No sample products match your search.</p>}
        {matchingNotices.length > 0 && (
          <div className="notice-grid">
            {matchingNotices.map((notice) => (
              <article className="notice-card" key={notice.id}>
                <img src={notice.image} alt="" />
                <div><h3>{notice.title}</h3><p>${notice.price}</p></div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
