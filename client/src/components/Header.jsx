import { Link } from "react-router-dom";
import Navbar from "./Navbar";

export default function Header({ cartCount }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="logo" to="/">Mobile<span>Store</span></Link>
        <Navbar cartCount={cartCount} />
      </div>
    </header>
  );
}
