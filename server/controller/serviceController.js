
import Service from '../models/Service.js';
import mongoose from 'mongoose';

// Add New Service
export const addService = async (req, res) => {
    try {
        const {
            name,
            description,
            category,
            price,
            duration,
            image
        } = req.body;

        // Validate required fields
        if (
            !name ||
            !description ||
            !category ||
            price === undefined ||
            duration === undefined
        ) {
            return res.status(400).json({
                message: 'Please provide all required fields'
            });
        }

        // Create new service
        const service = await Service.create({
            name,
            description,
            category,
            price,
            duration,
            image
        });

        return res.status(201).json({
            message: 'Service added successfully',
            service
        });

    } catch (error) {
        console.error('Add Service Error:', error);

        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: 'Validation failed',
                errors: Object.values(error.errors).map(
                    err => err.message
                )
            });
        }

        return res.status(500).json({
            message: 'Failed to add service'
        });
    }
};

// Get All Services with Filtering, Search, Pagination and Sorting
export const getAllServices = async (req, res) => {
    try {
        const { category, search, sort } = req.query;

        // Pagination Validation
        const page = Number(req.query.page ?? 1);
        const limit = Number(req.query.limit ?? 5);

        if (
            !Number.isInteger(page) ||
            !Number.isInteger(limit) ||
            page < 1 ||
            limit < 1 ||
            limit > 50
        ) {
            return res.status(400).json({
                message: 'Invalid pagination values. Page must be at least 1 and limit must be between 1 and 50.'
            });
        }

        const skip = (page - 1) * limit;
        // Filtering
        let filter = {
            isActive: true
        };

        if (category) {
            filter.category = category;
        }

        if (search) {
            filter.name = {
                $regex: search,
                $options: 'i'
            };
        }

        // Sorting
        let sortOption = {};

        if (sort === 'price-low') {
            sortOption.price = 1;
        } else if (sort === 'price-high') {
            sortOption.price = -1;
        } else if (sort === 'newest') {
            sortOption.createdAt = -1;
        }

        // Fetch services
        const services = await Service.find(filter)
            .sort(sortOption)
            .skip(skip)
            .limit(limit);

        const totalServices = await Service.countDocuments(filter);

        return res.status(200).json({
            message: 'Services fetched successfully',
            currentPage: page,
            totalPages: Math.ceil(totalServices / limit),
            totalServices,
            count: services.length,
            services
        });

    } catch (error) {
        console.error('Get Services Error:', error);

        return res.status(500).json({
            message: 'Failed to fetch services'
        });
    }
};

// Get Service By ID
export const getServiceById = async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({
            message: 'Invalid service ID'
        });
    }
    try {
        const service = await Service.findById(req.params.id);

        if (!service) {
            return res.status(404).json({
                message: 'Service not found'
            });
        }

        return res.status(200).json({
            message: 'Service fetched successfully',
            service
        });

    } catch (error) {
        console.error('Get Service Error:', error);

        return res.status(500).json({
            message: 'Failed to fetch service'
        });
    }
};


// Update Service (Admin only)
export const updateService = async (req, res) => {
    try {

        // Validate MongoDB ID
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid service ID'
            });
        }

        const service = await Service.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!service) {
            return res.status(404).json({
                message: 'Service not found'
            });
        }

        return res.status(200).json({
            message: 'Service updated successfully',
            service
        });

    } catch (error) {
        console.error('Update Service Error:', error);

        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: 'Validation failed',
                errors: Object.values(error.errors).map(
                    err => err.message
                )
            });
        }

        return res.status(500).json({
            message: 'Failed to update service'
        });
    }
};


// Delete Service (Admin only)
export const deleteService = async (req, res) => {
    try {

        // Validate MongoDB ID
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid service ID'
            });
        }

        const service = await Service.findByIdAndDelete(req.params.id);

        if (!service) {
            return res.status(404).json({
                message: 'Service not found'
            });
        }

        return res.status(200).json({
            message: 'Service deleted successfully',
            service
        });

    } catch (error) {
        console.error('Delete Service Error:', error);

        return res.status(500).json({
            message: 'Failed to delete service'
        });
    }
};


