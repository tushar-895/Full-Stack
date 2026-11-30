import { useEffect, useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Mobiles from "./pages/Mobiles";
import MobileDetails from "./pages/MobileDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Admin from "./pages/Admin";

export default function App() {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem("mobile-store-cart")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    sessionStorage.setItem("mobile-store-cart", JSON.stringify(cart));
  }, [cart]);

  function addToCart(mobile) {
    setCart((current) => {
      const found = current.find((item) => item._id === mobile._id);
      if (found) {
        return current.map((item) =>
          item._id === mobile._id
            ? { ...item, quantity: Math.min(item.quantity + 1, item.stock) }
            : item
        );
      }
      if (mobile.stock < 1) return current;
      return [...current, { ...mobile, quantity: 1 }];
    });
  }

  function changeQuantity(id, amount) {
    setCart((current) =>
      current
        .map((item) =>
          item._id === id
            ? { ...item, quantity: Math.max(0, Math.min(item.quantity + amount, item.stock)) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(id) {
    setCart((current) => current.filter((item) => item._id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      <Header cartCount={cartCount} />
      <main className="page-shell">
        <Routes>
          <Route path="/" element={<Home onAdd={addToCart} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/mobiles" element={<Mobiles onAdd={addToCart} />} />
          <Route path="/mobiles/:id" element={<MobileDetails onAdd={addToCart} />} />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                onChangeQuantity={changeQuantity}
                onRemove={removeFromCart}
              />
            }
          />
          <Route path="/checkout" element={<Checkout cart={cart} onOrder={clearCart} />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/admin" element={<Admin />} />
          <Route
            path="*"
            element={
              <section className="section center">
                <h1>Page not found</h1>
                <Link className="button" to="/">Return home</Link>
              </section>
            }
          />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
