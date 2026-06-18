import { DatabaseSync } from "node:sqlite";
import data from "./data.json" with { type: "json" };
import { cwd } from "node:process";
import { readFileSync } from "node:fs";

const DATABASE_FILE = `${cwd()}/data/albumes.db`;
const CREATE_SCRIPT = `${cwd()}/data/CREATE.SQL`;

const db = new DatabaseSync(DATABASE_FILE);

const sql = readFileSync(CREATE_SCRIPT, "utf-8");
db.exec(sql);

const insert = db.prepare(
  `INSERT INTO albumes
     (slug, titulo, artista, genero, anio, sello, pistas, imagen, resumen, descripcion)
   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
);

for (const item of data) {
  insert.run(
    item.slug,
    item.titulo,
    item.artista,
    item.genero,
    item.anio,
    item.sello,
    item.pistas,
    item.imagen,
    item.resumen,
    item.descripcion
  );
}

console.log(`Base de datos creada con ${data.length} albumes en ${DATABASE_FILE}`);
db.close();
