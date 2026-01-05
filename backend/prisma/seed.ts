import { PrismaClient, UserRole, CouponType, OrderStatus } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create admin user
  const adminPassword = await bcrypt.hash('Admin123!', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@cloudluxury.com' },
    update: {},
    create: {
      email: 'admin@cloudluxury.com',
      password: adminPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: UserRole.ADMIN,
    },
  });

  // Create test customer
  const customerPassword = await bcrypt.hash('Customer123!', 10);
  const customer = await prisma.user.upsert({
    where: { email: 'customer@example.com' },
    update: {},
    create: {
      email: 'customer@example.com',
      password: customerPassword,
      firstName: 'Jane',
      lastName: 'Doe',
      role: UserRole.CUSTOMER,
    },
  });

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { name: 'Makeup' },
      update: {},
      create: {
        name: 'Makeup',
        description: 'Luxury makeup products for a flawless look',
        image: '/category-makeup.jpg',
      },
    }),
    prisma.category.upsert({
      where: { name: 'Skincare' },
      update: {},
      create: {
        name: 'Skincare',
        description: 'Premium skincare for radiant, glowing skin',
        image: '/category-skincare.jpg',
      },
    }),
    prisma.category.upsert({
      where: { name: 'Tools' },
      update: {},
      create: {
        name: 'Tools',
        description: 'Professional beauty tools and brushes',
        image: '/category-tools.jpg',
      },
    }),
    prisma.category.upsert({
      where: { name: 'Body' },
      update: {},
      create: {
        name: 'Body',
        description: 'Luxurious body care products',
        image: '/category-body.jpg',
      },
    }),
    prisma.category.upsert({
      where: { name: 'Fragrance' },
      update: {},
      create: {
        name: 'Fragrance',
        description: 'Signature scents and perfumes',
        image: '/category-fragrance.jpg',
      },
    }),
    prisma.category.upsert({
      where: { name: 'Limited Editions' },
      update: {},
      create: {
        name: 'Limited Editions',
        description: 'Exclusive limited edition collections',
        image: '/category-bundles.jpg',
      },
    }),
    prisma.category.upsert({
      where: { name: 'Bundles' },
      update: {},
      create: {
        name: 'Bundles',
        description: 'Curated product bundles and sets',
        image: '/category-bundles.jpg',
      },
    }),
  ]);

  const makeupCategory = categories[0];
  const skincareCategory = categories[1];
  const toolsCategory = categories[2];
  const bodyCategory = categories[3];
  const fragranceCategory = categories[4];
  const bundlesCategory = categories[6];

  // Create products
  const products = await Promise.all([
    // Makeup products
    prisma.product.create({
      data: {
        name: 'Cloud Glow Highlighter',
        description: 'Luminous highlighter with a dreamy, cloud-like finish. Perfect for achieving that ethereal glow.',
        price: 34.99,
        categoryId: makeupCategory.id,
        images: ['/products/highlighter-1.jpg', '/products/highlighter-2.jpg'],
        featured: true,
        stock: 150,
        variants: {
          create: [
            { name: 'Shade', value: 'Rose Gold', price: 34.99, stock: 50 },
            { name: 'Shade', value: 'Champagne', price: 34.99, stock: 50 },
            { name: 'Shade', value: 'Pearl', price: 34.99, stock: 50 },
          ],
        },
      },
    }),
    prisma.product.create({
      data: {
        name: 'Blush Dream Liquid Blush',
        description: 'Buildable liquid blush in soft, cloud-inspired shades. Long-lasting and blendable.',
        price: 28.99,
        categoryId: makeupCategory.id,
        images: ['/products/blush-1.jpg', '/products/blush-2.jpg'],
        featured: true,
        stock: 200,
        variants: {
          create: [
            { name: 'Shade', value: 'Cloud Pink', price: 28.99, stock: 70 },
            { name: 'Shade', value: 'Lavender Dream', price: 28.99, stock: 65 },
            { name: 'Shade', value: 'Rose Mist', price: 28.99, stock: 65 },
          ],
        },
      },
    }),
    prisma.product.create({
      data: {
        name: 'Velvet Cloud Lipstick',
        description: 'Creamy, matte lipstick with a velvety finish. Richly pigmented and comfortable to wear.',
        price: 24.99,
        categoryId: makeupCategory.id,
        images: ['/products/lipstick-1.jpg', '/products/lipstick-2.jpg'],
        featured: false,
        stock: 180,
        variants: {
          create: [
            { name: 'Shade', value: 'Rose Gold', price: 24.99, stock: 60 },
            { name: 'Shade', value: 'Blush Nude', price: 24.99, stock: 60 },
            { name: 'Shade', value: 'Lavender Kiss', price: 24.99, stock: 60 },
          ],
        },
      },
    }),
    prisma.product.create({
      data: {
        name: 'Cloud Luxe Eyeshadow Palette',
        description: '12-shade eyeshadow palette with matte and shimmer finishes. Inspired by dreamy cloudscapes.',
        price: 52.99,
        categoryId: makeupCategory.id,
        images: ['/products/palette-1.jpg', '/products/palette-2.jpg'],
        featured: true,
        stock: 120,
        variants: {
          create: [
            { name: 'Palette', value: 'Sunset Dreams', price: 52.99, stock: 40 },
            { name: 'Palette', value: 'Lavender Skies', price: 52.99, stock: 40 },
            { name: 'Palette', value: 'Rose Gold Hour', price: 52.99, stock: 40 },
          ],
        },
      },
    }),

    // Skincare products
    prisma.product.create({
      data: {
        name: 'Cloud Dew Hydrating Serum',
        description: 'Lightweight, hydrating serum with hyaluronic acid. Leaves skin plump and dewy.',
        price: 42.99,
        categoryId: skincareCategory.id,
        images: ['/products/serum-1.jpg', '/products/serum-2.jpg'],
        featured: true,
        stock: 100,
        variants: {
          create: [
            { name: 'Size', value: '30ml', price: 42.99, stock: 50 },
            { name: 'Size', value: '50ml', price: 64.99, stock: 50 },
          ],
        },
      },
    }),
    prisma.product.create({
      data: {
        name: 'Lavender Dream Night Cream',
        description: 'Rich, nourishing night cream with lavender extract. Promotes restful sleep and skin repair.',
        price: 58.99,
        categoryId: skincareCategory.id,
        images: ['/products/cream-1.jpg', '/products/cream-2.jpg'],
        featured: true,
        stock: 90,
        variants: {
          create: [
            { name: 'Size', value: '50ml', price: 58.99, stock: 45 },
            { name: 'Size', value: '100ml', price: 98.99, stock: 45 },
          ],
        },
      },
    }),
    prisma.product.create({
      data: {
        name: 'Cloud Glow Face Mask',
        description: 'Sheet mask infused with cloud-inspired ingredients. Instant radiance boost.',
        price: 8.99,
        categoryId: skincareCategory.id,
        images: ['/products/mask-1.jpg'],
        featured: false,
        stock: 300,
        variants: {
          create: [
            { name: 'Pack', value: 'Single', price: 8.99, stock: 150 },
            { name: 'Pack', value: '5-Pack', price: 39.99, stock: 150 },
          ],
        },
      },
    }),

    // Body products
    prisma.product.create({
      data: {
        name: 'Blush Cloud Body Lotion',
        description: 'Luxurious body lotion with a soft, cloud-like texture. Leaves skin silky smooth.',
        price: 32.99,
        categoryId: bodyCategory.id,
        images: ['/products/body-lotion-1.jpg', '/products/body-lotion-2.jpg'],
        featured: false,
        stock: 150,
        variants: {
          create: [
            { name: 'Size', value: '250ml', price: 32.99, stock: 75 },
            { name: 'Size', value: '500ml', price: 54.99, stock: 75 },
          ],
        },
      },
    }),
    prisma.product.create({
      data: {
        name: 'Rose Gold Body Oil',
        description: 'Nourishing body oil with rose gold shimmer. Perfect for special occasions.',
        price: 38.99,
        categoryId: bodyCategory.id,
        images: ['/products/body-oil-1.jpg'],
        featured: true,
        stock: 100,
        variants: {
          create: [
            { name: 'Size', value: '100ml', price: 38.99, stock: 50 },
            { name: 'Size', value: '200ml', price: 68.99, stock: 50 },
          ],
        },
      },
    }),

    // Fragrance
    prisma.product.create({
      data: {
        name: 'Cloud Luxury Eau de Parfum',
        description: 'Signature fragrance with notes of lavender, rose, and vanilla. Dreamy and sophisticated.',
        price: 89.99,
        categoryId: fragranceCategory.id,
        images: ['/products/perfume-1.jpg', '/products/perfume-2.jpg'],
        featured: true,
        stock: 80,
        variants: {
          create: [
            { name: 'Size', value: '30ml', price: 89.99, stock: 40 },
            { name: 'Size', value: '50ml', price: 129.99, stock: 40 },
            { name: 'Size', value: '100ml', price: 199.99, stock: 40 },
          ],
        },
      },
    }),

    // Tools
    prisma.product.create({
      data: {
        name: 'Luxury Brush Set',
        description: 'Professional-grade brush set with soft, cloud-inspired handles. Complete collection for flawless application.',
        price: 79.99,
        categoryId: toolsCategory.id,
        images: ['/products/brushes-1.jpg', '/products/brushes-2.jpg'],
        featured: true,
        stock: 60,
        variants: {
          create: [
            { name: 'Set', value: 'Essential (5 brushes)', price: 79.99, stock: 30 },
            { name: 'Set', value: 'Complete (12 brushes)', price: 149.99, stock: 30 },
          ],
        },
      },
    }),

    // Bundles
    prisma.product.create({
      data: {
        name: 'Cloud Glow Complete Set',
        description: 'Complete makeup set featuring highlighter, blush, lipstick, and eyeshadow palette. Perfect starter collection.',
        price: 129.99,
        categoryId: bundlesCategory.id,
        images: ['/products/bundle-1.jpg', '/products/bundle-2.jpg'],
        featured: true,
        stock: 50,
        variants: {
          create: [
            { name: 'Bundle', value: 'Rose Gold Collection', price: 129.99, stock: 25 },
            { name: 'Bundle', value: 'Lavender Dreams Collection', price: 129.99, stock: 25 },
          ],
        },
      },
    }),
  ]);

  // Create coupons
  await Promise.all([
    prisma.coupon.create({
      data: {
        code: 'WELCOME20',
        type: CouponType.PERCENTAGE,
        value: 20,
        minPurchase: 50,
        expiresAt: new Date('2025-12-31'),
        active: true,
      },
    }),
    prisma.coupon.create({
      data: {
        code: 'SAVE15',
        type: CouponType.PERCENTAGE,
        value: 15,
        minPurchase: 30,
        expiresAt: new Date('2025-12-31'),
        active: true,
      },
    }),
    prisma.coupon.create({
      data: {
        code: 'FREESHIP',
        type: CouponType.FIXED,
        value: 10,
        minPurchase: 75,
        expiresAt: new Date('2025-12-31'),
        active: true,
      },
    }),
    prisma.coupon.create({
      data: {
        code: 'MAKEUP25',
        type: CouponType.PERCENTAGE,
        value: 25,
        categoryId: makeupCategory.id,
        minPurchase: 50,
        expiresAt: new Date('2025-12-31'),
        active: true,
      },
    }),
  ]);

  console.log('Database seeded successfully!');
  console.log('Admin credentials:');
  console.log('Email: admin@cloudluxury.com');
  console.log('Password: Admin123!');
  console.log('Customer credentials:');
  console.log('Email: customer@example.com');
  console.log('Password: Customer123!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
