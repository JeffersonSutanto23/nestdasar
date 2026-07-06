import { z } from 'zod';

export const CreateProductSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  price: z.number().positive('Price must be positive'),
});

export class CreateProductDto {
  static schema = CreateProductSchema;

  name: string;
  price: number;
}
