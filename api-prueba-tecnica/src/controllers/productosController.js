import Productos from "../models/productosModelo.js";
import Categorias from "../models/categoriasModelo.js";

export const getAllProducts = async (req, res) => {
  try {
    const productos = await Productos.findAll({ include: { model: Categorias, as: "categoria" } });
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener productos" });
  }
};

export const getProductById = async (req, res) => {
  try {
    const producto = await Productos.findByPk(req.params.id, { include: { model: Categorias, as: "categoria" } });
    if (!producto) return res.status(404).json({ error: "Producto no encontrado" });
    res.json(producto);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener el producto" });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, description, price, category_id } = req.body;
    const categoria = await Categorias.findByPk(category_id);
    if (!categoria) return res.status(400).json({ error: "Categoría inválida" });

    const newProducto = await Productos.create({ name, description, price, category_id });
    res.status(201).json(newProducto);
  } catch (error) {
    res.status(500).json({ error: "Error al crear el producto" });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { name, description, price, category_id } = req.body;
    const producto = await Productos.findByPk(req.params.id);
    if (!producto) return res.status(404).json({ error: "Producto no encontrado" });

    await producto.update({ name, description, price, category_id });
    res.json(producto);
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar el producto" });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const producto = await Productos.findByPk(req.params.id);
    if (!product) return res.status(404).json({ error: "Producto no encontrado" });

    await product.destroy();
    res.json({ message: "Producto eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar el producto" });
  }
};
