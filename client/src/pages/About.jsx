import { Link } from "react-router-dom";

export default function About() {
  return (
    <>
      <section className="page-banner">
        <p className="eyebrow">About us</p>
        <h1>Technology made simple.</h1>
        <p>Mobile Store is a classroom project for learning how a modern online shop works.</p>
      </section>
      <section className="section about-layout">
        <div>
          <h2>Our purpose</h2>
          <p>
            This demo brings a React storefront together with an Express API and MongoDB.
            Customers can browse products, keep a session cart, place sample orders, and
            review purchases. Store products and orders are saved in MongoDB.
          </p>
          <p>It is designed for learning and does not process real payments.</p>
          <Link className="button" to="/mobiles">Browse mobiles</Link>
        </div>
        <div className="about-highlight">
          <strong>Browse</strong><span>Find a phone that fits.</span>
          <strong>Order</strong><span>Submit a sample checkout.</span>
          <strong>Manage</strong><span>Learn CRUD in the admin page.</span>
        </div>
      </section>
    </>
  );
}
