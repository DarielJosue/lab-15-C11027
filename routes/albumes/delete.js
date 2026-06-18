import * as albumes from "../../data/albumes.js";

export const remove = (req, res) => {
  const { slug } = req.params;

  const existing = albumes.getBySlug(slug);
  if (!existing) {
    return res.status(404).json({ error: "Album no encontrado" });
  }

  albumes.remove(slug);

  res.status(204).send();
};
