import express from 'express';
import { getTotalCustomers } from '../controller/userController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import authorizeRoles from '../middleware/roleMiddleware.js';
const router = express.Router();

router.get(
    '/count',
    authMiddleware,
    authorizeRoles('admin'),
    getTotalCustomers
);

export default router;