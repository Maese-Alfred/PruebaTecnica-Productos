import { useEffect, useState } from "react";
import api from "../api/axiosConfig";

export function useFetchProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error("Error cargando productos:", err))
      .finally(() => setLoading(false));
  }, []);

  return { products, loading };
}
