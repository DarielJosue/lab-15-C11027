import * as albumes from "../../data/albumes.js";
import schema from "./album.schema.js";

const generateSlug = (titulo) => {
  return titulo
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s]/g, "")
    .trim()
    .replace(/\s+/g, "-");
};

export const create = (req, res) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.issues[0].message });
  }

  const data = result.data;
  const slug = generateSlug(data.titulo);

  const existing = albumes.getBySlug(slug);
  if (existing) {
    return res.status(409).json({ error: "Ya existe un album con ese slug" });
  }

  albumes.create({ ...data, slug });

  res
    .status(201)
    .location(`/album/${slug}`)
    .json({ ...data, slug });
};
