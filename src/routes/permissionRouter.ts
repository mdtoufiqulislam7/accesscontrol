import { Router } from 'express';
import { assign, getMyPermissions } from '../controllers/permissionController';
import { verifyToken } from '../middelware/authMiddleware';
const router = Router();

router.get('/permissions/me', verifyToken,getMyPermissions);
router.post('/permissions/assign',verifyToken, assign)

export default router;