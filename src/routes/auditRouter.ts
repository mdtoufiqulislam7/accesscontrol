import { Router } from 'express';
import { verifyToken } from '../middelware/authMiddleware';
import { createAuditLog, fetchAllLogs } from '../controllers/auditController';
const router = Router();

router.post('/logs',verifyToken,createAuditLog)
router.get('/logs',verifyToken,fetchAllLogs)

export default router;