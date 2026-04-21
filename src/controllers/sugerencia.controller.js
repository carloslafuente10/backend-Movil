import { crearSugerencia } from "../services/sugerencia.service.js";

export const enviarSugerencia = async (req, res) => {
  try {
    const { usuario_id, mensaje } = req.body;
    const sug = await crearSugerencia(usuario_id, mensaje);
    res.json(sug);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};