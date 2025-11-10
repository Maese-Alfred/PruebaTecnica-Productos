import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import { validateCategory } from "../utils/validations";
import "../components/CategoryForm.css";

export default function CategoryForm({ category, onSuccess }) {
  const [formData, setFormData] = useState({ name: "" });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (category) setFormData({ name: category.name });
  }, [category]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateCategory(formData);
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }

    try {
      if (category) {
        await api.put(`/categories/${category.id}`, formData);
      } else {
        await api.post("/categories", formData);
      }
      setFormData({ name: "" });
      setErrors({});
      onSuccess();
    } catch (err) {
      console.error("Error al guardar categoría:", err);
    }
  };

  return (
    <form className="category-form" onSubmit={handleSubmit}>
      <h3 className="category-form__title">
        {category ? "Editar Categoría" : "Nueva Categoría"}
      </h3>
      <input
        className="category-form__input"
        type="text"
        name="name"
        placeholder="Nombre de la categoría"
        value={formData.name}
        onChange={handleChange}
      />
      {errors.name && <p className="category-form__error">{errors.name}</p>}
      <button className="category-form__button" type="submit">
        {category ? "Actualizar" : "Crear"}
      </button>
    </form>
  );
}
