import prisma from '../config/database';

export interface CreateCategoryData {
  name: string;
  description?: string;
  image?: string;
}

export const getCategories = async () => {
  return prisma.category.findMany({
    orderBy: { name: 'asc' },
  });
};

export const getCategoryById = async (id: string) => {
  const category = await prisma.category.findUnique({
    where: { id },
    include: {
      products: {
        include: {
          variants: true,
        },
      },
    },
  });

  if (!category) {
    throw new Error('Category not found');
  }

  return category;
};

export const createCategory = async (data: CreateCategoryData) => {
  const category = await prisma.category.create({
    data,
  });

  return category;
};

export const updateCategory = async (
  id: string,
  data: Partial<CreateCategoryData>
) => {
  const category = await prisma.category.update({
    where: { id },
    data,
  });

  return category;
};

export const deleteCategory = async (id: string) => {
  await prisma.category.delete({
    where: { id },
  });
};
