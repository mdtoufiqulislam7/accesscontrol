import { Request, Response } from 'express';
import * as PermissionService from '../services/permissionService';
import * as PermissionModel from '../models/permissionModel';

export const getMyPermissions = async (req: any, res: Response) => {
    try {
        const permissions = await PermissionModel.getUserPermissions(req.user.id);
        res.json({ permissions });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const assign = async (req: any, res: Response) => {
    try {
        const { targetUserId, permissionId } = req.body;
        const result = await PermissionService.assignPermission(
            targetUserId, 
            permissionId, 
            req.user.id, 
            req.user.role
        );
        res.json({ message: 'Permission granted successfully', result });
    } catch (error: any) {
        res.status(403).json({ error: error.message });
    }
};