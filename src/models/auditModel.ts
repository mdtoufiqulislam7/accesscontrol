// src/model/auditModel.ts
import pool from '../config/db';

export const createLog = async (userId: number, action: string, targetId?: number) => {
    await pool.query(
        'INSERT INTO audit_logs (user_id, action, target_id) VALUES ($1, $2, $3)',
        [userId, action, targetId]
    );
};

export const getAllLogs = async () => {
    const result = await pool.query('SELECT * FROM audit_logs');
    return result.rows;
};
