import express from 'express';
import cors from 'cors';

const app = express();

import authRouter from './routes/authRouter'
import permissionRouter from './routes/permissionRouter'
import auditRouter from './routes/auditRouter'

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth',authRouter);
app.use('/api',permissionRouter);
app.use('/api',auditRouter);
app.get('/', (req, res) => res.send('RBAC System API is running...'));

export default app;