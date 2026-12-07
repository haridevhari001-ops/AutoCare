import Booking from "../models/Booking.js";
import Service from "../models/Service.js";
import ServiceCenter from "../models/ServiceCenter.js";
import User from "../models/User.js";

// Create a new booking

export const createBooking = async (req, res) => {
    try {
        const {
            service,
            serviceCenter,
            serviceName,
            bookingDate,
            customerPhone,
            vehicle,
            instructions
        } = req.body;
        if (!bookingDate) {
            return res.status(400).json({
                message: 'Booking date is required'
            });
        }

        if (isNaN(new Date(bookingDate).getTime())) {
            return res.status(400).json({
                message: 'Invalid booking date'
            });
        }
        // Validate customer details
        const customer = await User.findById(req.user.id).select('name email');

        if (!customer) {
            return res.status(404).json({
                message: 'Customer account not found'
            });
        }

        if (!customerPhone || !/^\+?[0-9\s-]{7,15}$/.test(customerPhone.trim())) {
            return res.status(400).json({
                message: 'Please provide a valid phone number'
            });
        }

        // Validate vehicle details
        if (
            !vehicle?.brand?.trim() ||
            !vehicle?.model?.trim() ||
            !vehicle?.registrationNumber?.trim()
        ) {
            return res.status(400).json({
                message: 'Please provide all required vehicle details'
            });
        }

        // Validate selected service center
        if (serviceCenter) {
            if (!serviceName) {
                return res.status(400).json({
                    message: 'Please select a service'
                });
            }

            const existingCenter = await ServiceCenter.findOne({
                _id: serviceCenter,
                isActive: true
            });

            if (!existingCenter) {
                return res.status(404).json({
                    message: 'Service center not found or unavailable'
                });
            }

            const serviceAvailable = existingCenter.services.some(
                item => item.toLowerCase() === serviceName.trim().toLowerCase()
            );

            if (!serviceAvailable) {
                return res.status(400).json({
                    message: 'This service is not available at the selected center'
                });
            }
        }

        // Validate existing AutoCare service, if provided
        if (service) {
            const existingService = await Service.findById(service);

            if (!existingService || !existingService.isActive) {
                return res.status(404).json({
                    message: 'Service not found or unavailable'
                });
            }
        }

        // Support both old and new booking requests
        if (!service && !serviceCenter) {
            return res.status(400).json({
                message: 'Please select a service or service center'
            });
        }

        const booking = await Booking.create({
            user: req.user.id,
            customerName: customer.name,
            customerEmail: customer.email,
            customerPhone,
            vehicle,
            instructions,
            service: service || undefined,
            serviceCenter: serviceCenter || undefined,
            serviceName: serviceName || undefined,
            bookingDate
        });

        res.status(201).json({
            message: 'Booking request submitted successfully',
            booking
        });

    } catch (error) {
        console.error('Create Booking Error:', error);

        res.status(500).json({
            message: 'Failed to create booking',
            error: error.message
        });
    }
};


export const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate('user', 'name email')
            .populate('service', 'name category price')
            .populate('serviceCenter', 'name address city phone providerType')
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: 'Booking fetched successfully',
            totalBookings: bookings.length,
            bookings
        });
    } catch (error) {
        console.error('Get All Bookings Error:', error);
        res.status(500).json({
            message: 'Failed to fetch bookings',
            error: error.message
        })
    }
}

// Update booking status (Admin)
export const updateBookingStatus = async (req, res) => {
    try {
        const { status } = req.body;

        // Allowed booking statuses
        const allowedStatuses = [
            'Pending',
            'Confirmed',
            'Completed',
            'Cancelled'
        ];

        // Validate status
        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: 'Invalid booking status'
            });
        }

        // Update booking
        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { status },
            { returnDocument: 'after', runValidators: true }
        );

        if (!booking) {
            return res.status(404).json({
                message: 'Booking not found'
            });
        }

        res.status(200).json({
            message: 'Booking status updated successfully',
            booking
        });

    } catch (error) {
        console.error('Update Booking Status Error:', error);

        res.status(500).json({
            message: 'Failed to update booking status',
            error: error.message
        });
    }
};

// Get logged-in customers bookings
export const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({
            user: req.user.id
        })
            .populate('service', 'name category price image')
            .populate('serviceCenter', 'name address city phone providerType')
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: 'your bookings fetched successfully',
            totalBookings: bookings.length,
            bookings
        })
    } catch (error) {
        console.log('Get MyBookings Error:', error);
        res.status(500).json({
            message: 'Failed to fetch your bookings',
            error: error.message
        })
    }
}
export const cancelMyBooking = async (req, res) => {
    try {
        const booking = await Booking.findOneAndUpdate({
            _id: req.params.id,
            user: req.user.id
        });

        if (!booking) {
            return res.status(404).json({
                message: 'Booking not found'
            })
        }

        if (!['Pending', 'Confirmed'].includes(booking.status)) {
            return res.status(400).json({
                message: 'Thus booking cannot be cancelled'
            });
        }
        booking.status = 'Cancelled';
        await booking.save();

        res.status(200).json({
            message: 'Booking cancelled successfully',
            booking
        })
    } catch (error) {
        res.status(500).json({
            message: 'Failed to cancel booking',
            error: error.message
        })
    }
};