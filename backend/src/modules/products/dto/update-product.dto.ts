import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { CreateProductDto } from './create-product.dto';

export class UpdateProductDto extends PartialType(CreateProductDto) {
  @ApiPropertyOptional({
    description: 'Nome do produto',
    example: 'MacBook Pro 16" - Atualizado',
  })
  nome?: string;

  @ApiPropertyOptional({
    description: 'Categoria do produto',
    example: 'Eletrônicos Premium',
  })
  categoria?: string;

  @ApiPropertyOptional({
    description: 'Descrição detalhada do produto',
    example: 'Notebook profissional atualizado com chip M3 Pro',
  })
  descricao?: string;

  @ApiPropertyOptional({
    description: 'Preço do produto em reais',
    example: 13999.99,
  })
  preco?: number;

  @ApiPropertyOptional({
    description: 'Quantidade disponível em estoque',
    example: 15,
  })
  quantidade_estoque?: number;
}