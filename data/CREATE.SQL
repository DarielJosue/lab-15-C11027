DROP TABLE IF EXISTS albumes;

CREATE TABLE albumes (
  slug        TEXT    NOT NULL PRIMARY KEY,
  titulo      TEXT    NOT NULL,
  artista     TEXT    NOT NULL,
  genero      TEXT    NOT NULL,
  anio        INTEGER NOT NULL,
  sello       TEXT    NOT NULL,
  pistas      INTEGER NOT NULL,
  imagen      TEXT    NOT NULL,
  resumen     TEXT    NOT NULL,
  descripcion TEXT    NOT NULL
);
