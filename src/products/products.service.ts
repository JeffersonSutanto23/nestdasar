import { Injectable } from '@nestjs/common';
import { ProductsRepository } from './products.repository';

@Injectable()
export class ProductsService {
  constructor(private repo: ProductsRepository) {}

  findAll() {
    return this.repo.findAll();
  }

  create(data: { name: string; price: number }) {
    return { message: 'Product created', data };
  }
}
