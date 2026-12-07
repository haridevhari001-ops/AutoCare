import express from 'express'
import authMiddleware from '../middleware/authMiddleware.js'
import { createBooking, getAllBookings, getMyBookings, updateBookingStatus, cancelMyBooking } from '../controller/bookingController.js';
import authorizeRoles from '../middleware/roleMiddleware.js';


const router = express.Router();

// Only logged-in customers can create bookings
router.post('/', authMiddleware, createBooking);

// only admin can view all bookings
router.get('/', authMiddleware, authorizeRoles('admin'), getAllBookings)

// Admin:Update booking status
router.put('/:id', authMiddleware, authorizeRoles('admin'), updateBookingStatus)
router.get('/my-bookings', authMiddleware, getMyBookings);
router.put('/cancel/:id', authMiddleware, cancelMyBooking);




export default router;