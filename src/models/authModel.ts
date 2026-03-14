import pool from '../config/db';

export const findUserByEmail = async (email: string) => {
    const query = 'SELECT * FROM users_auth WHERE email = $1';
    const result = await pool.query(query, [email]);
    return result.rows[0];
};

export const createUser = async (email: string, passwordHash: string, role: string) => {
    const query = `
        INSERT INTO users_auth (email, password, role) 
        VALUES ($1, $2, $3) 
        RETURNING id, email, role
    `;
    const result = await pool.query(query, [email, passwordHash, role]);
    return result.rows[0];
};