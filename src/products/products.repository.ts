import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductsRepository {
  private products = [
    { id: 1, name: 'Keyboard' },
    { id: 2, name: 'Mouse' },
    { id: 3, name: 'Monitor' },
  ];

  findAll() {
    return this.products;
  }

  findById(id: number) {
    return this.products.find((p) => p.id === id);
  }
}
