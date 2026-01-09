import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { OrdersService } from '../orders.service';
import { OrdersRepository } from '../orders.repository';
import { ProductsService } from '../../products/products.service';
import { OrderStatus } from '@prisma/client';

describe('OrdersService', () => {
  let service: OrdersService;
  let ordersRepository: OrdersRepository;
  let productsService: ProductsService;

  const mockProduct = {
    id: 'product-1',
    nome: 'Test Product',
    categoria: 'Test Category',
    descricao: 'Test Description',
    preco: 100.00,
    quantidade_estoque: 10,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockOrder = {
    id: 'order-1',
    total_pedido: 200.00,
    status: OrderStatus.PENDING,
    createdAt: new Date(),
    updatedAt: new Date(),
    orderItems: [
      {
        id: 'item-1',
        quantidade: 2,
        preco_unitario: 100.00,
        productId: 'product-1',
        orderId: 'order-1',
        createdAt: new Date(),
        updatedAt: new Date(),
        product: mockProduct,
      },
    ],
  };

  const mockOrdersRepository = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    updateStatus: jest.fn(),
  };

  const mockProductsService = {
    validateProductsStock: jest.fn(),
    decrementStock: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrdersService,
        {
          provide: OrdersRepository,
          useValue: mockOrdersRepository,
        },
        {
          provide: ProductsService,
          useValue: mockProductsService,
        },
      ],
    }).compile();

    service = module.get<OrdersService>(OrdersService);
    ordersRepository = module.get<OrdersRepository>(OrdersRepository);
    productsService = module.get<ProductsService>(ProductsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create an order with correct total calculation', async () => {
      const createOrderDto = {
        produtos: [
          { productId: 'product-1', quantidade: 2 },
        ],
      };

      mockProductsService.validateProductsStock.mockResolvedValue([mockProduct]);
      mockOrdersRepository.create.mockResolvedValue(mockOrder);

      const result = await service.create(createOrderDto);

      expect(productsService.validateProductsStock).toHaveBeenCalledWith([
        { productId: 'product-1', quantidade: 2 },
      ]);

      expect(ordersRepository.create).toHaveBeenCalledWith({
        total_pedido: 200.00, // 100.00 * 2
        status: OrderStatus.PENDING,
        orderItems: [
          {
            productId: 'product-1',
            quantidade: 2,
            preco_unitario: 100.00,
          },
        ],
      });

      expect(result).toEqual(mockOrder);
    });

    it('should calculate total correctly for multiple products', async () => {
      const createOrderDto = {
        produtos: [
          { productId: 'product-1', quantidade: 2 },
          { productId: 'product-2', quantidade: 1 },
        ],
      };

      const mockProducts = [
        { ...mockProduct, id: 'product-1', preco: 100.00 },
        { ...mockProduct, id: 'product-2', preco: 50.00 },
      ];

      mockProductsService.validateProductsStock.mockResolvedValue(mockProducts);
      mockOrdersRepository.create.mockResolvedValue({
        ...mockOrder,
        total_pedido: 250.00,
      });

      await service.create(createOrderDto);

      expect(ordersRepository.create).toHaveBeenCalledWith({
        total_pedido: 250.00, // (100.00 * 2) + (50.00 * 1)
        status: OrderStatus.PENDING,
        orderItems: [
          {
            productId: 'product-1',
            quantidade: 2,
            preco_unitario: 100.00,
          },
          {
            productId: 'product-2',
            quantidade: 1,
            preco_unitario: 50.00,
          },
        ],
      });
    });
  });

  describe('completeOrder', () => {
    it('should complete order and decrement stock', async () => {
      mockOrdersRepository.findOne.mockResolvedValue(mockOrder);
      mockProductsService.validateProductsStock.mockResolvedValue([mockProduct]);
      mockProductsService.decrementStock.mockResolvedValue(mockProduct);
      mockOrdersRepository.updateStatus.mockResolvedValue({
        ...mockOrder,
        status: OrderStatus.COMPLETED,
      });

      const result = await service.completeOrder('order-1');

      expect(productsService.validateProductsStock).toHaveBeenCalledWith([
        { productId: 'product-1', quantidade: 2 },
      ]);
      expect(productsService.decrementStock).toHaveBeenCalledWith('product-1', 2);
      expect(ordersRepository.updateStatus).toHaveBeenCalledWith('order-1', OrderStatus.COMPLETED);
      expect(result.status).toBe(OrderStatus.COMPLETED);
    });

    it('should throw BadRequestException if order is already completed', async () => {
      const completedOrder = { ...mockOrder, status: OrderStatus.COMPLETED };
      mockOrdersRepository.findOne.mockResolvedValue(completedOrder);

      await expect(service.completeOrder('order-1')).rejects.toThrow(BadRequestException);
    });

    it('should throw BadRequestException if order is canceled', async () => {
      const canceledOrder = { ...mockOrder, status: OrderStatus.CANCELED };
      mockOrdersRepository.findOne.mockResolvedValue(canceledOrder);

      await expect(service.completeOrder('order-1')).rejects.toThrow(BadRequestException);
    });
  });

  describe('cancelOrder', () => {
    it('should cancel pending order', async () => {
      mockOrdersRepository.findOne.mockResolvedValue(mockOrder);
      mockOrdersRepository.updateStatus.mockResolvedValue({
        ...mockOrder,
        status: OrderStatus.CANCELED,
      });

      const result = await service.cancelOrder('order-1');

      expect(ordersRepository.updateStatus).toHaveBeenCalledWith('order-1', OrderStatus.CANCELED);
      expect(result.status).toBe(OrderStatus.CANCELED);
    });

    it('should throw BadRequestException if order is already completed', async () => {
      const completedOrder = { ...mockOrder, status: OrderStatus.COMPLETED };
      mockOrdersRepository.findOne.mockResolvedValue(completedOrder);

      await expect(service.cancelOrder('order-1')).rejects.toThrow(BadRequestException);
    });
  });
});