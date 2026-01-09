import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNotEmpty, ValidateNested, IsString, IsNumber, IsPositive, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class OrderItemDto {
  @ApiProperty({
    description: 'ID do produto',
    example: 'clr123abc456',
  })
  @IsString()
  @IsNotEmpty()
  productId: string;

  @ApiProperty({
    description: 'Quantidade do produto no pedido',
    example: 2,
    minimum: 1,
  })
  @IsNumber()
  @IsPositive()
  @Min(1)
  quantidade: number;
}

export class CreateOrderDto {
  @ApiProperty({
    description: 'Lista de produtos no pedido',
    type: [OrderItemDto],
    example: [
      {
        productId: 'clr123abc456',
        quantidade: 2
      },
      {
        productId: 'clr789def012',
        quantidade: 1
      }
    ]
  })
  @IsArray()
  @IsNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  produtos: OrderItemDto[];
}