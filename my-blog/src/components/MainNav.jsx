import { NavLink } from "react-router";

const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

export default function MainNav() {
  return (
    <nav aria-label="Main navigation" style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
      <NavLink to="/" end className={linkClass}>Home</NavLink>
      <NavLink to="/posts" className={linkClass}>Posts</NavLink>
      <NavLink to="/about" className={linkClass}>About</NavLink>
      <NavLink to="/checkout" className={linkClass}>Checkout</NavLink>
    </nav>
  );
}