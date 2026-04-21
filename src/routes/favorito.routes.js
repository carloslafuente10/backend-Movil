import { Router } from "express";
import {
  crearFavorito,
  listarFavoritos
} from "../controllers/favorito.controller.js";

const router = Router();

router.post("/", crearFavorito);
router.get("/:usuario_id", listarFavoritos);

export default router;