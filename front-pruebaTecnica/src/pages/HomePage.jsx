import { Link } from "react-router-dom";
import "./HomePage.css";

export default function HomePage() {
  return (
    <div className="home-container">
      <h1 className="home-title">Gestor de Productos y Categorías</h1>
      <p className="home-subtitle">Selecciona una sección para continuar:</p>

      <nav className="home-nav">
        <Link to="/categories" className="home-link">
          Categorías
        </Link>
        <Link to="/products" className="home-link">
          Productos
        </Link>
      </nav>
    </div>
  );
}
