import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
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
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';

@ApiTags('Orders')
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ 
    summary: 'Criar novo pedido',
    description: 'Cria um novo pedido validando estoque e calculando total automaticamente'
  })
  @ApiBody({ type: CreateOrderDto })
  @ApiResponse({
    status: 201,
    description: 'Pedido criado com sucesso',
    schema: {
      example: {
        id: 'clr456def789',
        total_pedido: 25999.98,
        status: 'PENDING',
        createdAt: '2024-01-08T19:00:00.000Z',
        updatedAt: '2024-01-08T19:00:00.000Z',
        orderItems: [
          {
            id: 'clr789ghi012',
            quantidade: 2,
            preco_unitario: 12999.99,
            productId: 'clr123abc456',
            product: {
              id: 'clr123abc456',
              nome: 'MacBook Pro 16"',
              categoria: 'Eletrônicos'
            }
          }
        ]
      }
    }
  })
  @ApiResponse({
    status: 400,
    description: 'Estoque insuficiente ou dados inválidos'
  })
  @ApiResponse({
    status: 404,
    description: 'Um ou mais produtos não encontrados'
  })
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.ordersService.create(createOrderDto);
  }

  @Get()
  @ApiOperation({ 
    summary: 'Listar todos os pedidos',
    description: 'Retorna uma lista com todos os pedidos e seus itens'
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de pedidos retornada com sucesso'
  })
  findAll() {
    return this.ordersService.findAll();
  }

  @Get(':id')
  @ApiOperation({ 
    summary: 'Buscar pedido por ID',
    description: 'Retorna um pedido específico com todos os seus itens'
  })
  @ApiParam({
    name: 'id',
    description: 'ID único do pedido',
    example: 'clr456def789'
  })
  @ApiResponse({
    status: 200,
    description: 'Pedido encontrado com sucesso'
  })
  @ApiResponse({
    status: 404,
    description: 'Pedido não encontrado'
  })
  findOne(@Param('id') id: string) {
    return this.ordersService.findOne(id);
  }

  @Patch(':id/complete')
  @ApiOperation({ 
    summary: 'Concluir pedido',
    description: 'Marca o pedido como concluído e debita o estoque dos produtos'
  })
  @ApiParam({
    name: 'id',
    description: 'ID único do pedido',
    example: 'clr456def789'
  })
  @ApiResponse({
    status: 200,
    description: 'Pedido concluído com sucesso e estoque debitado'
  })
  @ApiResponse({
    status: 400,
    description: 'Pedido já concluído, cancelado ou estoque insuficiente'
  })
  @ApiResponse({
    status: 404,
    description: 'Pedido não encontrado'
  })
  complete(@Param('id') id: string) {
    return this.ordersService.completeOrder(id);
  }

  @Patch(':id/cancel')
  @ApiOperation({ 
    summary: 'Cancelar pedido',
    description: 'Marca o pedido como cancelado (não debita estoque)'
  })
  @ApiParam({
    name: 'id',
    description: 'ID único do pedido',
    example: 'clr456def789'
  })
  @ApiResponse({
    status: 200,
    description: 'Pedido cancelado com sucesso'
  })
  @ApiResponse({
    status: 400,
    description: 'Pedido já concluído ou já cancelado'
  })
  @ApiResponse({
    status: 404,
    description: 'Pedido não encontrado'
  })
  cancel(@Param('id') id: string) {
    return this.ordersService.cancelOrder(id);
  }
}