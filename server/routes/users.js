import { Router } from 'express';
import { getPublicProfile } from '../controllers/userController.js';

const router = Router();

router.get('/:userId', getPublicProfile);

export default router;


