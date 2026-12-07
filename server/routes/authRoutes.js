import express from 'express';
import { registerUser, loginUser } from '../controller/authController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import authorizeRoles from '../middleware/roleMiddleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);

router.get('/profile', authMiddleware, (req, res) => {
    res.json({
        message: 'Profile accessed successfully',
        user: req.user
    });
});

router.get(
    '/admin-test',
    authMiddleware,
    authorizeRoles('admin'),
    (req, res) => {
        res.status(200).json({
            message: 'Welcome Admin! Access granted.'
        });
    }
);

export default router;