import ProductList from "../components/ProductList";
import ProductDetail from "../components/ProductDetail";
import "./ProductsPage.css";

export default function ProductsPage() {
  return (
    <div className="products-page">
      <h1 className="products-title">Gestión de Productos</h1>
      <ProductList />
      <ProductDetail />
    </div>
  );
}