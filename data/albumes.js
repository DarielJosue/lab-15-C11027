import { DatabaseSync } from "node:sqlite";
import { cwd } from "node:process";

const DATABASE_FILE = `${cwd()}/data/albumes.db`;

const db = new DatabaseSync(DATABASE_FILE);

export const getAll = () => {
  return db.prepare("SELECT * FROM albumes").all();
};

export const getBySlug = (slug) => {
  return db.prepare("SELECT * FROM albumes WHERE slug = ?").get(slug);
};

export const getByGenero = (genero) => {
  return db
    .prepare("SELECT * FROM albumes WHERE LOWER(genero) = LOWER(?)")
    .all(genero);
};

export const search = (text) => {
  const query = `%${text}%`;
  return db
    .prepare(
      `SELECT * FROM albumes
       WHERE LOWER(titulo || ' ' || artista || ' ' || genero || ' ' ||
                   sello || ' ' || resumen || ' ' || descripcion) LIKE ?`
    )
    .all(query);
};

export const create = (album) => {
  const { slug, titulo, artista, genero, anio, sello, pistas, imagen, resumen, descripcion } = album;
  return db
    .prepare(
      `INSERT INTO albumes (slug, titulo, artista, genero, anio, sello, pistas, imagen, resumen, descripcion)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(slug, titulo, artista, genero, anio, sello, pistas, imagen, resumen, descripcion);
};

export const update = (slug, album) => {
  const { titulo, artista, genero, anio, sello, pistas, imagen, resumen, descripcion } = album;
  return db
    .prepare(
      `UPDATE albumes
       SET titulo=?, artista=?, genero=?, anio=?, sello=?, pistas=?, imagen=?, resumen=?, descripcion=?
       WHERE slug=?`
    )
    .run(titulo, artista, genero, anio, sello, pistas, imagen, resumen, descripcion, slug);
};

export const remove = (slug) => {
  return db.prepare("DELETE FROM albumes WHERE slug = ?").run(slug);
};
