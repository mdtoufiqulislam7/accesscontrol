import pool from '../config/db';

// all permissions list
export const getAllPermissions = async () => {
    const result = await pool.query('SELECT * FROM permissions');
    return result.rows;
};

// user permission  (Atomic Grant)
export const grantPermissionToUser = async (userId: number, permissionId: number, grantedBy: number) => {
    const query = `
        INSERT INTO user_permissions (user_id, permission_id, granted_by)
        VALUES ($1, $2, $3)
        ON CONFLICT DO NOTHING
        RETURNING *;
    `;
    const result = await pool.query(query, [userId, permissionId, grantedBy]);
    return result.rows[0];
};

// current user permissions 
export const getUserPermissions = async (userId: number) => {
    const query = `
        SELECT p.name FROM permissions p
        JOIN user_permissions up ON p.id = up.permission_id
        WHERE up.user_id = $1;
    `;
    const result = await pool.query(query, [userId]);
    return result.rows.map(row => row.name);
};