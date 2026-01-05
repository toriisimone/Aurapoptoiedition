import axiosClient from './axiosClient';
import { User } from '../types/global';

export interface UsersResponse {
  users: User[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const getUsers = async (page?: number, limit?: number): Promise<UsersResponse> => {
  const params = new URLSearchParams();
  if (page) params.append('page', String(page));
  if (limit) params.append('limit', String(limit));
  const response = await axiosClient.get(`/users?${params.toString()}`);
  return response.data;
};

export const getUserById = async (id: string): Promise<User> => {
  const response = await axiosClient.get(`/users/${id}`);
  return response.data;
};

export const getCurrentUser = async (): Promise<User> => {
  const response = await axiosClient.get('/users/me');
  return response.data;
};

export const updateUser = async (id: string | undefined, data: Partial<User>): Promise<User> => {
  const endpoint = id ? `/users/${id}` : '/users/me';
  const response = await axiosClient.put(endpoint, data);
  return response.data;
};

export const deleteUser = async (id: string): Promise<void> => {
  await axiosClient.delete(`/users/${id}`);
};
