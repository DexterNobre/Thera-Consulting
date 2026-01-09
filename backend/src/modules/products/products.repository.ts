import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product, Prisma } from '@prisma/client';

@Injectable()
export class ProductsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    return this.prisma.product.create({
      data: {
        nome: createProductDto.nome,
        categoria: createProductDto.categoria,
        descricao: createProductDto.descricao,
        preco: new Prisma.Decimal(createProductDto.preco),
        quantidade_estoque: createProductDto.quantidade_estoque,
      },
    });
  }

  async findAll(): Promise<Product[]> {
    return this.prisma.product.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string): Promise<Product | null> {
    return this.prisma.product.findUnique({
      where: { id },
    });
  }

  async update(id: string, updateProductDto: UpdateProductDto): Promise<Product> {
    const updateData: any = { ...updateProductDto };
    
    if (updateProductDto.preco !== undefined) {
      updateData.preco = new Prisma.Decimal(updateProductDto.preco);
    }

    return this.prisma.product.update({
      where: { id },
      data: updateData,
    });
  }

  async remove(id: string): Promise<Product> {
    return this.prisma.product.delete({
      where: { id },
    });
  }

  async findByIds(ids: string[]): Promise<Product[]> {
    return this.prisma.product.findMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }

  async updateStock(id: string, newStock: number): Promise<Product> {
    return this.prisma.product.update({
      where: { id },
      data: {
        quantidade_estoque: newStock,
      },
    });
  }

  async decrementStock(id: string, quantity: number): Promise<Product> {
    return this.prisma.product.update({
      where: { id },
      data: {
        quantidade_estoque: {
          decrement: quantity,
        },
      },
    });
  }
}