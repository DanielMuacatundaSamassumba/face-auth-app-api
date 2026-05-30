import e from "express";
import { z } from "zod";

const userSchema = z.object({
  name: z.string().min(1, "name é obrigatório"),
  email: z.string().email({ message: "email inválido" }),
  descriptor: z.string().min(1),
});


export { userSchema };

