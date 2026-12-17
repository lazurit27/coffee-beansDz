import { z } from "zod";

export const createCoffeeSchema = z.object({
    name: z.string().trim().min(1, { message: "Name is required" }),
    base_price: z.number({ message: "Price is required" }).positive({ message: "Price must be more than 0" }),
    description: z.string().optional(),
})

export type CreateCoffeeSchema = z.infer<typeof createCoffeeSchema>;

export const editCoffeeSchema = createCoffeeSchema;
export type EditCoffeeSchema = z.infer<typeof editCoffeeSchema>;
