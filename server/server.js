import serviceRoutes from './routes/serviceRoutes.js';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import authMiddleware from './middleware/authMiddleware.js';
import userRoutes from './routes/userRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';
import serviceCenterRoutes from './routes/serviceCenterRoutes.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());


// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/users', userRoutes);
app.use('/api/bookings', bookingRoutes)
app.use('/api/service-centers', serviceCenterRoutes)

// Test route
app.get('/api/test-protected', authMiddleware, (req, res) => {
    res.json({
        message: 'JWT Authentication Working!',
        user: req.user
    });
});

// Server startup
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();
        
        app.get('/', (req, res) => {
            res.status(200).json({
                message: 'Welcome to AutoCare API',
                status: 'Server is running successfully'
            });
        });
        app.listen(PORT, () => {
            console.log(`AutoCare Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Server Startup Failed:', error.message);
        process.exit(1);
    }
};

startServer();
