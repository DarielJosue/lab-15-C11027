import "dotenv/config";
import { fileURLToPath } from "node:url";
import express from "express";
import { getAll } from "./routes/albumes/getAll.js";
import { getBySlug } from "./routes/albumes/getBySlug.js";
import { getByGenero } from "./routes/albumes/getByGenero.js";
import { search } from "./routes/albumes/search.js";
import { create } from "./routes/albumes/create.js";
import { update } from "./routes/albumes/update.js";
import { remove } from "./routes/albumes/delete.js";

const app = express();
app.enable("strict routing");
app.use(express.json());

const HOST = process.env.HOST ?? "localhost";
const PORT = parseInt(process.env.PORT ?? "3000");

app.get("/", (req, res) =>
  res.json({
    name: "DiscoStore API",
    version: "1.0",
    description: "API REST para el catalogo de albumes de DiscoStore",
    endpoints: {
      "GET /albumes": "Lista de slugs de todos los albumes",
      "GET /album/:slug": "Detalle de un album por slug",
      "GET /genero/:genero": "Slugs de los albumes de un genero",
      "GET /search/:text": "Busqueda por texto (minimo 3 caracteres)",
      "POST /albumes": "Crear un nuevo album",
      "PUT /album/:slug": "Actualizar un album existente",
      "DELETE /album/:slug": "Eliminar un album",
      "GET /imagenes/*": "Imagenes estaticas de los albumes",
    },
  })
);

app.get("/albumes", getAll);
app.get("/album/:slug", getBySlug);
app.get("/genero/:genero", getByGenero);
app.get("/search/:text", search);

app.post("/albumes", create);
app.put("/album/:slug", update);
app.delete("/album/:slug", remove);

app.use("/imagenes", express.static("public/imagenes"));

app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  app.listen(PORT, HOST, () => {
    console.log(`Servidor en http://${HOST}:${PORT}/`);
  });
}

export default app;
