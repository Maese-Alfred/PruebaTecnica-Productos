import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import HomePage from "../pages/HomePage";
import CategoriesPage from "../pages/CategoriesPage";
import ProductsPage from "../pages/ProductsPage";
import "./AppRouter.css";

export default function AppRouter() {
  return (
    <Router>
      <header className="app-header">
        <nav className="navbar">
          <Link to="/" className="nav-link">
            Inicio
          </Link>
          <Link to="/categories" className="nav-link">
            Categorías
          </Link>
          <Link to="/products" className="nav-link">
            Productos
          </Link>
        </nav>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/products" element={<ProductsPage />} />
        </Routes>
      </main>
    </Router>
  );
}
