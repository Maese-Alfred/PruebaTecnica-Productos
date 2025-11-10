import CategoryList from "../components/CategoryList";
import "./CategoriesPage.css";

export default function CategoriesPage() {
  return (
    <div className="categories-page">
      <h1 className="categories-title">Gestión de Categorías</h1>
      <CategoryList />
    </div>
  );
}