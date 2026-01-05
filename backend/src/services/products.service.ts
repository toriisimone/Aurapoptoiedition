import prisma from '../config/database';

export interface ProductFilters {
  page?: number;
  limit?: number;
  category?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  featured?: boolean;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface CreateProductData {
  name: string;
  description?: string;
  price: number;
  categoryId: string;
  images: string[];
  featured?: boolean;
  stock: number;
  variants?: Array<{
    name: string;
    value: string;
    price?: number;
    stock: number;
  }>;
}

export const getProducts = async (filters: ProductFilters = {}) => {
  const {
    page = 1,
    limit = 20,
    category,
    search,
    minPrice,
    maxPrice,
    featured,
    sortBy = 'createdAt',
    sortOrder = 'desc',
  } = filters;

  const skip = (page - 1) * limit;

  const where: any = {};

  if (category) {
    where.categoryId = category;
  }

  if (search) {
    where.OR = [
      { name: { contains: search, mode: 'insensitive' } },
      { description: { contains: search, mode: 'insensitive' } },
    ];
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    where.price = {};
    if (minPrice !== undefined) {
      where.price.gte = minPrice;
    }
    if (maxPrice !== undefined) {
      where.price.lte = maxPrice;
    }
  }

  if (featured !== undefined) {
    where.featured = featured;
  }

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: {
        category: true,
        variants: true,
      },
      orderBy: {
        [sortBy]: sortOrder,
      },
      skip,
      take: limit,
    }),
    prisma.product.count({ where }),
  ]);

  return {
    products,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getProductById = async (id: string) => {
  const product = await prisma.product.findUnique({
    where: { id },
    include: {
      category: true,
      variants: true,
    },
  });

  if (!product) {
    throw new Error('Product not found');
  }

  return product;
};

export const createProduct = async (data: CreateProductData) => {
  const product = await prisma.product.create({
    data: {
      name: data.name,
      description: data.description,
      price: data.price,
      categoryId: data.categoryId,
      images: data.images,
      featured: data.featured || false,
      stock: data.stock,
      variants: data.variants
        ? {
            create: data.variants,
          }
        : undefined,
    },
    include: {
      category: true,
      variants: true,
    },
  });

  return product;
};

export const updateProduct = async (id: string, data: Partial<CreateProductData>) => {
  const product = await prisma.product.update({
    where: { id },
    data: {
      name: data.name,
      description: data.description,
      price: data.price,
      categoryId: data.categoryId,
      images: data.images,
      featured: data.featured,
      stock: data.stock,
    },
    include: {
      category: true,
      variants: true,
    },
  });

  return product;
};

export const deleteProduct = async (id: string) => {
  await prisma.product.delete({
    where: { id },
  });
};
