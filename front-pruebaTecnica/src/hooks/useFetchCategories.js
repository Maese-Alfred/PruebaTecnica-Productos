import { useEffect, useState } from "react";
import api from "../api/axiosConfig";

export function useFetchCategories() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get("/categories")
            .then(res => setCategories(res.data))
            .catch(err => console.error("Error cargando categorías:", err))
            .finally(() => setLoading(false));
    }, []);
    return { categories, loading };
}