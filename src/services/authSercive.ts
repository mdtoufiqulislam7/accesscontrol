import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import * as AuthModel from '../models/authModel'

const JWT_SECRET = process.env.JWT_SECRET || 'your_secret_key';

export const registerUser = async (email: string, password: string, role: string) => {
    const existingUser = await AuthModel.findUserByEmail(email);
    if (existingUser) throw new Error('User already exists');

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    return await AuthModel.createUser(email, hashedPassword, role);
};

export const loginUser = async (email: string, password: string) => {
    const user = await AuthModel.findUserByEmail(email);
    if (!user) throw new Error('Invalid credentials');

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error('Invalid credentials');

    const payload = { id: user.id, email: user.email, role: user.role };

    const accessToken = jwt.sign(payload, JWT_SECRET, { expiresIn: '15m' });
    const refreshToken = jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });

    return {
        accessToken,
        refreshToken,
        user: { id: user.id, email: user.email, role: user.role }
    };
};