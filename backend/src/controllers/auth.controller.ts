import { Request, Response } from 'express';
import { register, login } from '../services/auth.service';
import { generateAccessToken, generateRefreshToken } from '../utils/generateTokens';
import { verifyRefreshToken } from '../utils/generateTokens';
import { AuthRequest } from '../middleware/auth';

export const registerController = async (req: Request, res: Response) => {
  try {
    const result = await register({
      email: req.body.email,
      password: req.body.password,
      firstName: req.body.firstName,
      lastName: req.body.lastName,
    });

    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const loginController = async (req: Request, res: Response) => {
  try {
    const result = await login({
      email: req.body.email,
      password: req.body.password,
    });

    res.json(result);
  } catch (error: any) {
    res.status(401).json({ error: error.message });
  }
};

export const refreshTokenController = async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      res.status(400).json({ error: 'Refresh token required' });
      return;
    }

    const decoded = verifyRefreshToken(refreshToken);
    const newAccessToken = generateAccessToken({
      userId: decoded.userId,
      email: decoded.email,
      role: decoded.role,
    });

    res.json({ accessToken: newAccessToken });
  } catch (error: any) {
    res.status(401).json({ error: 'Invalid refresh token' });
  }
};

export const logoutController = async (req: AuthRequest, res: Response) => {
  // In a real app, you might want to blacklist the token
  // For now, we'll just return success
  res.json({ message: 'Logged out successfully' });
};
