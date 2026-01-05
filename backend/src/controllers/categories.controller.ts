import { Request, Response } from 'express';
import {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../services/categories.service';

export const getCategoriesController = async (req: Request, res: Response) => {
  try {
    const categories = await getCategories();
    res.json(categories);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getCategoryByIdController = async (
  req: Request,
  res: Response
) => {
  try {
    const category = await getCategoryById(req.params.id);
    res.json(category);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
};

export const createCategoryController = async (
  req: Request,
  res: Response
) => {
  try {
    const category = await createCategory(req.body);
    res.status(201).json(category);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const updateCategoryController = async (
  req: Request,
  res: Response
) => {
  try {
    const category = await updateCategory(req.params.id, req.body);
    res.json(category);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const deleteCategoryController = async (
  req: Request,
  res: Response
) => {
  try {
    await deleteCategory(req.params.id);
    res.json({ message: 'Category deleted successfully' });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};
