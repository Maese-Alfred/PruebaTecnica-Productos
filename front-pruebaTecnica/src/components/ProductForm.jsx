import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import { validateProduct } from "../utils/validations";
import "../components/ProductForm.css";

export default function ProductForm({ product, onSuccess }) {
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category_id: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    api.get("/categories").then((res) => setCategories(res.data));
    if (product) {
      setFormData({
        name: product.name,
        description: product.description,
        price: product.price,
        category_id: product.category_id,
      });
    }
  }, [product]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateProduct(formData);
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }

    try {
      if (product) {
        await api.put(`/products/${product.id}`, formData);
      } else {
        await api.post("/products", formData);
      }
      setFormData({ name: "", description: "", price: "", category_id: "" });
      setErrors({});
      onSuccess();
    } catch (err) {
      console.error("Error al guardar producto:", err);
    }
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h3 className="product-form-title">
        {product ? "Editar Producto" : "Nuevo Producto"}
      </h3>

      <input
        className="product-input"
        type="text"
        name="name"
        placeholder="Nombre"
        value={formData.name}
        onChange={handleChange}
      />
      {errors.name && <p className="product-error">{errors.name}</p>}

      <textarea
        className="product-textarea"
        name="description"
        placeholder="Descripción"
        value={formData.description}
        onChange={handleChange}
      />
      {errors.description && (
        <p className="product-error">{errors.description}</p>
      )}

      <input
        className="product-input"
        type="number"
        step="0.01"
        name="price"
        placeholder="Precio"
        value={formData.price}
        onChange={handleChange}
      />
      {errors.price && <p className="product-error">{errors.price}</p>}

      <select
        className="product-select"
        name="category_id"
        value={formData.category_id}
        onChange={handleChange}
      >
        <option value="">Selecciona una categoría</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
      {errors.category_id && (
        <p className="product-error">{errors.category_id}</p>
      )}

      <button className="product-button" type="submit">
        {product ? "Actualizar" : "Crear"}
      </button>
    </form>
  );
}
