import { z } from "zod";

export const signupSchema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  address: z.string().max(400),
  password: z.string()
    .min(8)
    .max(16)
    .regex(/[A-Z]/, "Must contain uppercase")
    .regex(/[^a-zA-Z0-9]/, "Must contain special character"),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const createUserSchema = signupSchema.extend({
  role: z.enum(["ADMIN", "USER", "OWNER"]),
});

export const createStoreSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  address: z.string(),
  ownerId: z.number().optional().nullable(),
});

export const ratingSchema = z.object({
  value: z.number().min(1).max(5)
});

export function validate(schema) {
  return (req, res, next) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (err) {
      res.status(400).json({ error: err.errors?.[0]?.message || "Validation failed" });
    }
  };
}
