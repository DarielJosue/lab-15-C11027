import * as albumes from "../../data/albumes.js";
import schema from "./album.schema.js";

export const update = (req, res) => {
  const { slug } = req.params;

  const existing = albumes.getBySlug(slug);
  if (!existing) {
    return res.status(404).json({ error: "Album no encontrado" });
  }

  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.issues[0].message });
  }

  albumes.update(slug, result.data);

  res.json({ ...result.data, slug });
};
