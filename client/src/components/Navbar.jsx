import { NavLink } from "react-router-dom";

export default function Navbar({ cartCount }) {
  const links = [
    ["Home", "/"],
    ["About", "/about"],
    ["Mobiles", "/mobiles"],
    ["Contact", "/contact"],
    [`Cart (${cartCount})`, "/cart"],
    ["Admin", "/admin"]
  ];

  return (
    <nav className="navigation" aria-label="Main navigation">
      {links.map(([label, path]) => (
        <NavLink key={path} to={path} end={path === "/"}>
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
