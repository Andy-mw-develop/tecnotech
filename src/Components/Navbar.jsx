import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/Navbar.css";

export default function Navbar() {
  const { count, setIsOpen } = useCart();

  // Se actualizaron los 'to' para apuntar a la ruta dinámica del router
  const links = [
    { label: "Inicio", to: "/" },
    { label: "Teléfonos", to: "/category/telefonos" },
    { label: "Computadores", to: "/category/computadores" }, 
    { label: "Audífonos", to: "/category/audifonos" },
  ];

  return (
    <nav className="navbar">
      <Link to="/" className="navbar__logo">
        <span className="navbar__logo-icon">⚡</span>
        <span className="navbar__logo-text">TechStore</span>
      </Link>

      <div className="navbar__links">
        {links.map(l => (
          <Link key={l.to} to={l.to} className="navbar__link">
            {l.label}
          </Link>
        ))}
      </div>

      <button onClick={() => setIsOpen(true)} className="navbar__cart-btn" aria-label="Abrir carrito">
        🛒 {count > 0 && <span className="navbar__cart-badge">{count}</span>}
      </button>
    </nav>
  );
}