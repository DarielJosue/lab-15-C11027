import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import app from "../index.js";

const SLUG_SEMBRADO = "continuum";

const albumPrueba = {
  titulo: "Album De Prueba",
  artista: "Artista Test",
  genero: "Rock",
  anio: 2020,
  sello: "Test Records",
  pistas: 8,
  imagen: "prueba.avif",
  resumen: "Album creado por la suite de pruebas.",
  descripcion: "Este album es usado unicamente para probar la API de DiscoStore.",
};
const SLUG_PRUEBA = "album-de-prueba";


describe("GET /albumes", () => {
  it("200 y el arreglo contiene un slug sembrado", async () => {
    const res = await request(app).get("/albumes");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body).toContain(SLUG_SEMBRADO);
  });
});


describe("GET /album/:slug", () => {
  it("slug existente → 200 y el objeto del album", async () => {
    const res = await request(app).get(`/album/${SLUG_SEMBRADO}`);
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ slug: SLUG_SEMBRADO });
  });

  it("slug inexistente → 404 en JSON", async () => {
    const res = await request(app).get("/album/no-existe-este-slug");
    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty("error");
  });
});


describe("GET /search/:text", () => {
  it("texto con menos de 3 caracteres → 400 en JSON", async () => {
    const res = await request(app).get("/search/ab");
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });
});


describe("POST /albumes", () => {
  afterAll(async () => {
    await request(app).delete(`/album/${SLUG_PRUEBA}`);
  });

  it("cuerpo valido → 201, cabecera Location y objeto creado", async () => {
    const res = await request(app).post("/albumes").send(albumPrueba);
    expect(res.status).toBe(201);
    expect(res.headers.location).toBe(`/album/${SLUG_PRUEBA}`);
    expect(res.body).toMatchObject({ slug: SLUG_PRUEBA, titulo: albumPrueba.titulo });
  });

  it("slug duplicado → 409 en JSON", async () => {
    const res = await request(app).post("/albumes").send(albumPrueba);
    expect(res.status).toBe(409);
    expect(res.body).toHaveProperty("error");
  });

  it("cuerpo invalido → 400 en JSON", async () => {
    const res = await request(app).post("/albumes").send({ titulo: "Solo titulo" });
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });
});


describe("PUT /album/:slug", () => {
  beforeAll(async () => {
    await request(app).post("/albumes").send(albumPrueba);
  });

  afterAll(async () => {
    await request(app).delete(`/album/${SLUG_PRUEBA}`);
  });

  it("existente y valido → 200 y objeto actualizado", async () => {
    const actualizado = { ...albumPrueba, genero: "Jazz" };
    const res = await request(app).put(`/album/${SLUG_PRUEBA}`).send(actualizado);
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ slug: SLUG_PRUEBA, genero: "Jazz" });
  });

  it("slug inexistente → 404 en JSON", async () => {
    const res = await request(app).put("/album/no-existe-este-slug").send(albumPrueba);
    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty("error");
  });
});


describe("DELETE /album/:slug", () => {
  beforeAll(async () => {
    await request(app).post("/albumes").send(albumPrueba);
  });

  it("existente → 204 sin cuerpo", async () => {
    const res = await request(app).delete(`/album/${SLUG_PRUEBA}`);
    expect(res.status).toBe(204);
    expect(res.body).toEqual({});
  });

  it("inexistente → 404 en JSON", async () => {
    const res = await request(app).delete("/album/no-existe-este-slug");
    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty("error");
  });
});
