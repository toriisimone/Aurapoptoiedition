import axiosClient from './axiosClient';
import { User } from '../types/global';

export interface RegisterData {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export const register = async (data: RegisterData): Promise<AuthResponse> => {
  const response = await axiosClient.post('/auth/register', data);
  return response.data;
};

export const login = async (data: LoginData): Promise<AuthResponse> => {
  const response = await axiosClient.post('/auth/login', data);
  return response.data;
};

export const refreshToken = async (refreshToken: string): Promise<{ accessToken: string }> => {
  const response = await axiosClient.post('/auth/refresh', { refreshToken });
  return response.data;
};

export const logout = async (): Promise<void> => {
  await axiosClient.post('/auth/logout');
};
