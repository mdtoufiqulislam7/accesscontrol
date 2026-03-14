import * as AuditModel from '../models/auditModel';

export const logAction = async (userId: number, action: string, targetId?: number) => {

    return await AuditModel.createLog(userId, action, targetId);
};

export const getSystemLogs = async () => {
    return await AuditModel.getAllLogs(); 
};