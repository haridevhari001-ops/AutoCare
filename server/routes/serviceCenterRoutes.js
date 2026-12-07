
import express from 'express';

import {
    addServiceCenter, getServiceCenters, getNearbyServiceCenters, updateServiceCenter, toggleServiceCebterStatus
    , getAllServiceCenters
} from '../controller/serviceCenterController.js';

import authMiddleware from '../middleware/authMiddleware.js';
import authorizeRoles from '../middleware/roleMiddleware.js';

const router = express.Router();

// Get all service centers
router.get('/', getServiceCenters);

// Get nearby service centers using GPS coordinates
router.get('/nearby', getNearbyServiceCenters);

// Admin: add a service center
router.post('/', authMiddleware, authorizeRoles('admin'), addServiceCenter);
router.put('/:id', authMiddleware, authorizeRoles('admin'), updateServiceCenter);
router.patch('/:id/status', authMiddleware, authorizeRoles('admin'), toggleServiceCebterStatus);
router.get('/admin', authMiddleware, authorizeRoles('admin'), getAllServiceCenters);
export default router;
