import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import ProductForm from "./ProductForm";
import ProductDetail from "./ProductDetail";
import "../components/ProductList.css";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null); // 👈 nuevo estado

  const fetchProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Error al obtener productos:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("¿Seguro que deseas eliminar este producto?")) return;
    await api.delete(`/products/${id}`);
    fetchProducts();
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="product-list-container">
      <h2 className="product-list-title">Productos</h2>
      <ProductForm
        product={editingProduct}
        onSuccess={() => {
          setEditingProduct(null);
          fetchProducts();
        }}
      />

      <table className="product-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Precio</th>
            <th>Categoría</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td
                className="clickable-name"
                onClick={() => setSelectedProduct(p)} // 👈 abre modal
              >
                {p.name}
              </td>
              <td>{p.description}</td>
              <td>${p.price}</td>
              <td>{p.category?.name}</td>
              <td>
                <button onClick={() => setEditingProduct(p)}>Editar</button>
                <button onClick={() => handleDelete(p.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal de detalle */}
      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()} // evita cerrar al hacer clic dentro
          >
            <button className="modal-close" onClick={() => setSelectedProduct(null)}>
              ✕
            </button>
            <ProductDetail product={selectedProduct} />
          </div>
        </div>
      )}
    </div>
  );
}
