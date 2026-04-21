import {
  addFavorito,
  getFavoritos
} from "../services/favorito.service.js";

export const crearFavorito = async (req, res) => {
  try {
    const { usuario_id, receta_id } = req.body;
    const fav = await addFavorito(usuario_id, receta_id);
    res.json(fav);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

export const listarFavoritos = async (req, res) => {
  try {
    const { usuario_id } = req.params;
    const favs = await getFavoritos(Number(usuario_id));
    res.json(favs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};