import User from '../models/User.js';

// Get total registered customers
export const getTotalCustomers = async (req, res) => {
    try {
        const totalCustomers = await User.countDocuments({
            role: 'user'
        });
        res.status(200).json({
            message: 'Total customers fetched successfully',
            totalCustomers
        });
    } catch (error) {
        console.error('Customer Count Error:', error);

        res.status(500).json({
            message: 'Failed to fetch total customers',
            error: error.message
        });
    }
};