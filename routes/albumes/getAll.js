import * as albumes from "../../data/albumes.js";

export const getAll = (req, res) => {
  const items = albumes.getAll();
  const slugs = items.map((item) => item.slug);
  res.json(slugs);
};
