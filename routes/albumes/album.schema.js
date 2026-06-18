import { z } from "zod";

const schema = z.object({
  titulo: z.string().trim().min(1, "El titulo es requerido"),
  artista: z.string().trim().min(1, "El artista es requerido"),
  genero: z.string().trim().min(1, "El genero es requerido"),
  anio: z
    .number({ invalid_type_error: "El anio debe ser un numero" })
    .int("El anio debe ser un entero")
    .min(1900, "El anio debe ser mayor o igual a 1900")
    .max(2030, "El anio no puede ser mayor a 2030"),
  sello: z.string().trim().min(1, "El sello es requerido"),
  pistas: z
    .number({ invalid_type_error: "Las pistas deben ser un numero" })
    .int("Las pistas deben ser un entero")
    .min(1, "Debe haber al menos 1 pista"),
  imagen: z.string().trim().min(1, "La imagen es requerida"),
  resumen: z.string().trim().min(1, "El resumen es requerido"),
  descripcion: z.string().trim().min(1, "La descripcion es requerida"),
});

export default schema;
