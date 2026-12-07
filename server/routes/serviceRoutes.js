
import express from 'express';

import { addService, getAllServices, getServiceById, updateService, deleteService } from '../controller/serviceController.js';

import authMiddleware from '../middleware/authMiddleware.js';
import authorizeRoles from '../middleware/roleMiddleware.js';

const router = express.Router();

// Add a new service (Admin only)
router.post(
    '/',
    authMiddleware,
    authorizeRoles('admin'),
    addService
);

// Get all services
router.get('/', getAllServices);

// Get service by ID
router.get('/:id', getServiceById);

// Update service (Admin only)
router.put(
    '/:id',
    authMiddleware,
    authorizeRoles('admin'),
    updateService
);

// Delete service (Admin only)
router.delete(
    '/:id',
    authMiddleware,
    authorizeRoles('admin'),
    deleteService
);

export default router;
