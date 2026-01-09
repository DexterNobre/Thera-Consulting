import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { ProductsService } from '../products.service';
import { ProductsRepository } from '../products.repository';

describe('ProductsService', () => {
  let service: ProductsService;
  let repository: ProductsRepository;

  const mockProduct = {
    id: 'test-id-1',
    nome: 'Test Product',
    categoria: 'Test Category',
    descricao: 'Test Description',
    preco: 99.99,
    quantidade_estoque: 10,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockProductsRepository = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
    findByIds: jest.fn(),
    decrementStock: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductsService,
        {
          provide: ProductsRepository,
          useValue: mockProductsRepository,
        },
      ],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
    repository = module.get<ProductsRepository>(ProductsRepository);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create a product successfully', async () => {
      const createProductDto = {
        nome: 'Test Product',
        categoria: 'Test Category',
        descricao: 'Test Description',
        preco: 99.99,
        quantidade_estoque: 10,
      };

      mockProductsRepository.create.mockResolvedValue(mockProduct);

      const result = await service.create(createProductDto);

      expect(repository.create).toHaveBeenCalledWith(createProductDto);
      expect(result).toEqual(mockProduct);
    });

    it('should throw BadRequestException when creation fails', async () => {
      const createProductDto = {
        nome: 'Test Product',
        categoria: 'Test Category',
        descricao: 'Test Description',
        preco: 99.99,
        quantidade_estoque: 10,
      };

      mockProductsRepository.create.mockRejectedValue(new Error('Database error'));

      await expect(service.create(createProductDto)).rejects.toThrow(BadRequestException);
    });
  });

  describe('findOne', () => {
    it('should return a product when found', async () => {
      mockProductsRepository.findOne.mockResolvedValue(mockProduct);

      const result = await service.findOne('test-id-1');

      expect(repository.findOne).toHaveBeenCalledWith('test-id-1');
      expect(result).toEqual(mockProduct);
    });

    it('should throw NotFoundException when product not found', async () => {
      mockProductsRepository.findOne.mockResolvedValue(null);

      await expect(service.findOne('non-existent-id')).rejects.toThrow(NotFoundException);
    });
  });

  describe('validateProductsStock', () => {
    it('should validate products stock successfully', async () => {
      const productRequests = [
        { productId: 'test-id-1', quantidade: 5 },
        { productId: 'test-id-2', quantidade: 3 },
      ];

      const mockProducts = [
        { ...mockProduct, id: 'test-id-1', quantidade_estoque: 10 },
        { ...mockProduct, id: 'test-id-2', quantidade_estoque: 5 },
      ];

      mockProductsRepository.findByIds.mockResolvedValue(mockProducts);

      const result = await service.validateProductsStock(productRequests);

      expect(repository.findByIds).toHaveBeenCalledWith(['test-id-1', 'test-id-2']);
      expect(result).toEqual(mockProducts);
    });

    it('should throw NotFoundException when products not found', async () => {
      const productRequests = [
        { productId: 'test-id-1', quantidade: 5 },
        { productId: 'non-existent-id', quantidade: 3 },
      ];

      const mockProducts = [
        { ...mockProduct, id: 'test-id-1', quantidade_estoque: 10 },
      ];

      mockProductsRepository.findByIds.mockResolvedValue(mockProducts);

      await expect(service.validateProductsStock(productRequests)).rejects.toThrow(NotFoundException);
    });

    it('should throw BadRequestException when insufficient stock', async () => {
      const productRequests = [
        { productId: 'test-id-1', quantidade: 15 }, // More than available
      ];

      const mockProducts = [
        { ...mockProduct, id: 'test-id-1', quantidade_estoque: 10 },
      ];

      mockProductsRepository.findByIds.mockResolvedValue(mockProducts);

      await expect(service.validateProductsStock(productRequests)).rejects.toThrow(BadRequestException);
    });
  });
});