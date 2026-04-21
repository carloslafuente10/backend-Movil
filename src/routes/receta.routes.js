import { Router } from "express";
import { getRecetas, getReceta } from "../controllers/receta.controller.js";

const router = Router();

router.get("/", getRecetas);
router.get("/:id", getReceta);

export default router;