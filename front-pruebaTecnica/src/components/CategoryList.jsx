import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import CategoryForm from "./CategoryForm";
import "../components/CategoryList.css";

export default function CategoryList() {
  const [categories, setCategories] = useState([]);
  const [editingCategory, setEditingCategory] = useState(null);

  const fetchCategories = async () => {
    try {
      const res = await api.get("/categories");
      setCategories(res.data);
    } catch (err) {
      console.error("Error al obtener categorías:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("¿Seguro que deseas eliminar esta categoría?")) return;
    await api.delete(`/categories/${id}`);
    fetchCategories();
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="category-container">
      <h2 className="category-title">Categorías</h2>

      <CategoryForm
        category={editingCategory}
        onSuccess={() => {
          setEditingCategory(null);
          fetchCategories();
        }}
      />

      <table className="category-table">
        <thead className="category-thead">
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((cat) => (
            <tr key={cat.id} className="category-row">
              <td data-label="ID">{cat.id}</td>
              <td data-label="Nombre">{cat.name}</td>
              <td className="category-actions">
                <button
                  className="btn btn-edit"
                  onClick={() => setEditingCategory(cat)}
                >
                  Editar
                </button>
                <button
                  className="btn btn-delete"
                  onClick={() => handleDelete(cat.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
