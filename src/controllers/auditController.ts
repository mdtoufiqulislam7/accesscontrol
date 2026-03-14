import { Request, Response } from 'express';
import * as AuditService from '../services/auditService';

export const createAuditLog = async (req: any, res: Response) => {
    try {
        const { action, targetId } = req.body;
        const userId = req.user.id; // JWT থেকে পাওয়া ইউজার আইডি

        await AuditService.logAction(userId, action, targetId);
        
        res.status(201).json({ message: "Log recorded successfully" });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const fetchAllLogs = async (req: Request, res: Response) => {
    try {
        const logs = await AuditService.getSystemLogs();
        res.status(200).json(logs);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};