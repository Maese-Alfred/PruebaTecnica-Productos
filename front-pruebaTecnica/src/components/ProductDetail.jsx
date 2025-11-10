import "../components/ProductDetail.css";

export default function ProductDetail({ product }) {
  if (!product) return null;

  return (
    <div className="product-detail">
      <h2 className="detail-title">{product.name}</h2>
      <p><strong>Descripción:</strong> {product.description}</p>
      <p><strong>Precio:</strong> ${product.price}</p>
      <p><strong>Categoría:</strong> {product.category?.name}</p>
    </div>
  );
}