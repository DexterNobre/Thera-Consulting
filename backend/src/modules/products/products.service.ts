import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { ProductsRepository } from './products.repository';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from '@prisma/client';

@Injectable()
export class ProductsService {
  constructor(private readonly productsRepository: ProductsRepository) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    try {
      return await this.productsRepository.create(createProductDto);
    } catch (error) {
      throw new BadRequestException('Erro ao criar produto: ' + error.message);
    }
  }

  async findAll(): Promise<Product[]> {
    return this.productsRepository.findAll();
  }

  async findOne(id: string): Promise<Product> {
    const product = await this.productsRepository.findOne(id);
    
    if (!product) {
      throw new NotFoundException(`Produto com ID ${id} não encontrado`);
    }
    
    return product;
  }

  async update(id: string, updateProductDto: UpdateProductDto): Promise<Product> {
    await this.findOne(id); // Verifica se existe
    
    try {
      return await this.productsRepository.update(id, updateProductDto);
    } catch (error) {
      throw new BadRequestException('Erro ao atualizar produto: ' + error.message);
    }
  }

  async remove(id: string): Promise<Product> {
    await this.findOne(id); // Verifica se existe
    
    try {
      return await this.productsRepository.remove(id);
    } catch (error) {
      throw new BadRequestException('Erro ao remover produto: ' + error.message);
    }
  }

  async validateProductsStock(productRequests: Array<{ productId: string; quantidade: number }>): Promise<Product[]> {
    const productIds = productRequests.map(req => req.productId);
    const products = await this.productsRepository.findByIds(productIds);
    
    // Verifica se todos os produtos existem
    if (products.length !== productIds.length) {
      const foundIds = products.map(p => p.id);
      const missingIds = productIds.filter(id => !foundIds.includes(id));
      throw new NotFoundException(`Produtos não encontrados: ${missingIds.join(', ')}`);
    }
    
    // Verifica estoque disponível
    for (const request of productRequests) {
      const product = products.find(p => p.id === request.productId);
      if (product.quantidade_estoque < request.quantidade) {
        throw new BadRequestException(
          `Estoque insuficiente para o produto "${product.nome}". ` +
          `Disponível: ${product.quantidade_estoque}, Solicitado: ${request.quantidade}`
        );
      }
    }
    
    return products;
  }

  async decrementStock(productId: string, quantity: number): Promise<Product> {
    return this.productsRepository.decrementStock(productId, quantity);
  }
}