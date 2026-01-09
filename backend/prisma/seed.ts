import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create sample products
  const products = await Promise.all([
    prisma.product.create({
      data: {
        nome: 'MacBook Pro 16"',
        categoria: 'Eletrônicos',
        descricao: 'Notebook profissional com chip M3 Pro, 18GB RAM e 512GB SSD. Ideal para desenvolvimento e design.',
        preco: 12999.99,
        quantidade_estoque: 5,
      },
    }),
    prisma.product.create({
      data: {
        nome: 'iPhone 15 Pro',
        categoria: 'Eletrônicos',
        descricao: 'Smartphone premium com câmera profissional, chip A17 Pro e design em titânio.',
        preco: 8999.99,
        quantidade_estoque: 10,
      },
    }),
    prisma.product.create({
      data: {
        nome: 'Cadeira Ergonômica Herman Miller',
        categoria: 'Móveis',
        descricao: 'Cadeira de escritório premium com suporte lombar ajustável e materiais sustentáveis.',
        preco: 4500.00,
        quantidade_estoque: 3,
      },
    }),
    prisma.product.create({
      data: {
        nome: 'Monitor 4K Dell UltraSharp',
        categoria: 'Eletrônicos',
        descricao: 'Monitor profissional 27" 4K com cobertura de cor sRGB 99% e conectividade USB-C.',
        preco: 2899.99,
        quantidade_estoque: 8,
      },
    }),
    prisma.product.create({
      data: {
        nome: 'Tênis Nike Air Max',
        categoria: 'Calçados',
        descricao: 'Tênis esportivo com tecnologia Air Max para máximo conforto e performance.',
        preco: 699.99,
        quantidade_estoque: 15,
      },
    }),
  ]);

  console.log(`✅ Created ${products.length} products`);

  // Create sample orders
  const order1 = await prisma.order.create({
    data: {
      total_pedido: 21999.98,
      status: 'PENDING',
      orderItems: {
        create: [
          {
            productId: products[0].id, // MacBook Pro
            quantidade: 1,
            preco_unitario: 12999.99,
          },
          {
            productId: products[1].id, // iPhone 15 Pro
            quantidade: 1,
            preco_unitario: 8999.99,
          },
        ],
      },
    },
    include: {
      orderItems: true,
    },
  });

  const order2 = await prisma.order.create({
    data: {
      total_pedido: 7399.98,
      status: 'COMPLETED',
      orderItems: {
        create: [
          {
            productId: products[2].id, // Cadeira Herman Miller
            quantidade: 1,
            preco_unitario: 4500.00,
          },
          {
            productId: products[3].id, // Monitor Dell
            quantidade: 1,
            preco_unitario: 2899.99,
          },
        ],
      },
    },
    include: {
      orderItems: true,
    },
  });

  console.log(`✅ Created 2 sample orders`);
  console.log(`📦 Order 1 (PENDING): R$ ${order1.total_pedido}`);
  console.log(`📦 Order 2 (COMPLETED): R$ ${order2.total_pedido}`);

  console.log('🎉 Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });