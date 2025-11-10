import Categorias from "../models/categoriasModelo.js";

export const getAllCategories = async (req, res) => {
  try {
    const categorias = await Categorias.findAll();
    res.json(categorias);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener categorías" });
  }
};

export const getCategoryById = async (req, res) => {
  try {
    const categoria = await Categorias.findByPk(req.params.id);
    if (!categoria) return res.status(404).json({ error: "Categoría no encontrada" });
    res.json(categoria);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener la categoría" });
  }
};

export const createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const newCategoria = await Categorias.create({ name });
    res.status(201).json(newCategoria);
  } catch (error) {
    res.status(500).json({ error: "Error al crear la categoría" });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const categoria = await Categorias.findByPk(req.params.id);
    if (!categoria) return res.status(404).json({ error: "Categoría no encontrada" });

    await categoria.update({ name });
    res.json(categoria);
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar la categoría" });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const categoria = await Categorias.findByPk(req.params.id);
    if (!categoria) return res.status(404).json({ error: "Categoría no encontrada" });

    await categoria.destroy();
    res.json({ message: "Categoría eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar la categoría" });
  }
};
