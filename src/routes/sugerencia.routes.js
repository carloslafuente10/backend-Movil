import { Router } from "express";
import { enviarSugerencia } from "../controllers/sugerencia.controller.js";

const router = Router();

router.post("/", enviarSugerencia);

export default router;