import {
  getAllRecetas,
  getRecetaById
} from "../services/receta.service.js";

export const getRecetas = async (req, res) => {
  try {
    const recetas = await getAllRecetas();
    res.json(recetas);
  } catch (error) {
    console.error("ERROR BACKEND:", error);

    res.status(500).json({
      mensaje: error.message,
      detalle: error
    });
  }
};

export const getReceta = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const receta = await getRecetaById(id);
    res.json(receta);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener receta" });
  }
};
