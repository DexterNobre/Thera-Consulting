import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { OrdersRepository } from './orders.repository';
import { ProductsService } from '../products/products.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { Order, OrderItem, OrderStatus } from '@prisma/client';

@Injectable()
export class OrdersService {
  constructor(
    private readonly ordersRepository: OrdersRepository,
    private readonly productsService: ProductsService,
  ) {}

  async create(createOrderDto: CreateOrderDto): Promise<Order & { orderItems: OrderItem[] }> {
    // 1. Validar se todos os produtos existem e têm estoque suficiente
    const products = await this.productsService.validateProductsStock(
      createOrderDto.produtos.map(item => ({
        productId: item.productId,
        quantidade: item.quantidade,
      }))
    );

    // 2. Calcular total do pedido
    let totalPedido = 0;
    const orderItems = createOrderDto.produtos.map(item => {
      const product = products.find(p => p.id === item.productId);
      const precoUnitario = Number(product.preco);
      const subtotal = precoUnitario * item.quantidade;
      totalPedido += subtotal;

      return {
        productId: item.productId,
        quantidade: item.quantidade,
        preco_unitario: precoUnitario,
      };
    });

    // 3. Criar o pedido com status PENDING (não debita estoque ainda)
    const order = await this.ordersRepository.create({
      total_pedido: totalPedido,
      status: OrderStatus.PENDING,
      orderItems,
    });

    return order;
  }

  async findAll(): Promise<(Order & { orderItems: (OrderItem & { product: any })[] })[]> {
    return this.ordersRepository.findAll();
  }

  async findOne(id: string): Promise<Order & { orderItems: (OrderItem & { product: any })[] }> {
    const order = await this.ordersRepository.findOne(id);
    
    if (!order) {
      throw new NotFoundException(`Pedido com ID ${id} não encontrado`);
    }
    
    return order;
  }

  async completeOrder(id: string): Promise<Order> {
    const order = await this.findOne(id);
    
    if (order.status === OrderStatus.COMPLETED) {
      throw new BadRequestException('Pedido já foi concluído');
    }
    
    if (order.status === OrderStatus.CANCELED) {
      throw new BadRequestException('Não é possível concluir um pedido cancelado');
    }

    // Validar estoque novamente (pode ter mudado desde a criação)
    await this.productsService.validateProductsStock(
      order.orderItems.map(item => ({
        productId: item.productId,
        quantidade: item.quantidade,
      }))
    );

    // Debitar estoque de cada produto
    for (const item of order.orderItems) {
      await this.productsService.decrementStock(item.productId, item.quantidade);
    }

    // Atualizar status do pedido
    return this.ordersRepository.updateStatus(id, OrderStatus.COMPLETED);
  }

  async cancelOrder(id: string): Promise<Order> {
    const order = await this.findOne(id);
    
    if (order.status === OrderStatus.COMPLETED) {
      throw new BadRequestException('Não é possível cancelar um pedido já concluído');
    }
    
    if (order.status === OrderStatus.CANCELED) {
      throw new BadRequestException('Pedido já foi cancelado');
    }

    return this.ordersRepository.updateStatus(id, OrderStatus.CANCELED);
  }
}