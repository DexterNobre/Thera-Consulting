import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ 
    summary: 'Criar novo produto',
    description: 'Cria um novo produto no sistema com validação de dados'
  })
  @ApiBody({ type: CreateProductDto })
  @ApiResponse({
    status: 201,
    description: 'Produto criado com sucesso',
    schema: {
      example: {
        id: 'clr123abc456',
        nome: 'MacBook Pro 16"',
        categoria: 'Eletrônicos',
        descricao: 'Notebook profissional com chip M3 Pro',
        preco: 12999.99,
        quantidade_estoque: 10,
        createdAt: '2024-01-08T19:00:00.000Z',
        updatedAt: '2024-01-08T19:00:00.000Z'
      }
    }
  })
  @ApiResponse({
    status: 400,
    description: 'Dados inválidos fornecidos'
  })
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  @Get()
  @ApiOperation({ 
    summary: 'Listar todos os produtos',
    description: 'Retorna uma lista com todos os produtos cadastrados'
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de produtos retornada com sucesso',
    schema: {
      type: 'array',
      items: {
        example: {
          id: 'clr123abc456',
          nome: 'MacBook Pro 16"',
          categoria: 'Eletrônicos',
          descricao: 'Notebook profissional com chip M3 Pro',
          preco: 12999.99,
          quantidade_estoque: 10,
          createdAt: '2024-01-08T19:00:00.000Z',
          updatedAt: '2024-01-08T19:00:00.000Z'
        }
      }
    }
  })
  findAll() {
    return this.productsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ 
    summary: 'Buscar produto por ID',
    description: 'Retorna um produto específico pelo seu ID'
  })
  @ApiParam({
    name: 'id',
    description: 'ID único do produto',
    example: 'clr123abc456'
  })
  @ApiResponse({
    status: 200,
    description: 'Produto encontrado com sucesso'
  })
  @ApiResponse({
    status: 404,
    description: 'Produto não encontrado'
  })
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ 
    summary: 'Atualizar produto',
    description: 'Atualiza os dados de um produto existente'
  })
  @ApiParam({
    name: 'id',
    description: 'ID único do produto',
    example: 'clr123abc456'
  })
  @ApiBody({ type: UpdateProductDto })
  @ApiResponse({
    status: 200,
    description: 'Produto atualizado com sucesso'
  })
  @ApiResponse({
    status: 404,
    description: 'Produto não encontrado'
  })
  @ApiResponse({
    status: 400,
    description: 'Dados inválidos fornecidos'
  })
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productsService.update(id, updateProductDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ 
    summary: 'Remover produto',
    description: 'Remove um produto do sistema permanentemente'
  })
  @ApiParam({
    name: 'id',
    description: 'ID único do produto',
    example: 'clr123abc456'
  })
  @ApiResponse({
    status: 204,
    description: 'Produto removido com sucesso'
  })
  @ApiResponse({
    status: 404,
    description: 'Produto não encontrado'
  })
  remove(@Param('id') id: string) {
    return this.productsService.remove(id);
  }
}