import { Test, TestingModule } from '@nestjs/testing';
import { ProductsService } from './products.service';
import { ProductsRepository } from './products.repository';

const mockRepo = {
  findAll: jest.fn().mockReturnValue([{ id: 1, name: 'Mock Product' }]),
};

describe('ProductsService', () => {
  let service: ProductsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductsService,
        { provide: ProductsRepository, useValue: mockRepo },
      ],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return list of products', () => {
    const result = service.findAll();

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Mock Product');
  });
});
