import { Request, Response } from 'express';
import * as AuthService from '../services/authSercive';

export const register = async (req: Request, res: Response) => {
    try {
        const { email, password, role } = req.body;
        const user = await AuthService.registerUser(email, password, role || 'agent');
        res.status(201).json({ message: 'User registered successfully', user });
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;
        const { accessToken, refreshToken, user } = await AuthService.loginUser(email, password);

        res
            .cookie('refreshToken', refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
            })
            .status(200)
            .json({
                message: 'Login successful',
                accessToken,
                user,
            });
    } catch (error: any) {
        res.status(401).json({ error: error.message });
    }
};