import { z } from 'zod';

export const calculateSchema = z.object({
  email: z.string().email('Некорректный формат email'),
  age: z.number().min(18, 'Возраст должен быть не менее 18 лет'),
});

export type CalculateInput = z.infer<typeof calculateSchema>;
