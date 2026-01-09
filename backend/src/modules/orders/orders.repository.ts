import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { Order, OrderItem, OrderStatus, Prisma } from '@prisma/client';

export interface CreateOrderData {
  total_pedido: number;
  status: OrderStatus;
  orderItems: Array<{
    productId: string;
    quantidade: number;
    preco_unitario: number;
  }>;
}

@Injectable()
export class OrdersRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateOrderData): Promise<Order & { orderItems: OrderItem[] }> {
    return this.prisma.order.create({
      data: {
        total_pedido: new Prisma.Decimal(data.total_pedido),
        status: data.status,
        orderItems: {
          create: data.orderItems.map(item => ({
            productId: item.productId,
            quantidade: item.quantidade,
            preco_unitario: new Prisma.Decimal(item.preco_unitario),
          })),
        },
      },
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
      },
    });
  }

  async findAll(): Promise<(Order & { orderItems: (OrderItem & { product: any })[] })[]> {
    return this.prisma.order.findMany({
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string): Promise<(Order & { orderItems: (OrderItem & { product: any })[] }) | null> {
    return this.prisma.order.findUnique({
      where: { id },
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
      },
    });
  }

  async updateStatus(id: string, status: OrderStatus): Promise<Order> {
    return this.prisma.order.update({
      where: { id },
      data: { status },
    });
  }
}