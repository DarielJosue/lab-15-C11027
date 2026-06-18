import * as albumes from "../../data/albumes.js";

export const getByGenero = (req, res) => {
  const items = albumes.getByGenero(req.params.genero);
  const slugs = items.map((item) => item.slug);
  res.json(slugs);
};
