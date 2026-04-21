import express from "express";
import cors from "cors";
import favoritoRoutes from "./routes/favorito.routes.js";
import sugerenciaRoutes from "./routes/sugerencia.routes.js";

import recetaRoutes from "./routes/receta.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// rutas
app.use("/recetas", recetaRoutes);

app.use("/favoritos", favoritoRoutes);
app.use("/sugerencias", sugerenciaRoutes);
export default app;