// routes/userRoutes.js
import { Router } from 'express';
import { getUsers, getUserById } from '../controllers/userController.js';

const router = Router();

// get tanan na user
router.get('/users', getUsers);

// get user by id
router.get('/users/:id', getUserById);

export default router;
