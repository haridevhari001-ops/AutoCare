import ServiceCenter from "../models/ServiceCenter.js";

// Add a new service center (Admin)
export const addServiceCenter = async (req, res) => {
    try {
        const serviceCenter = await ServiceCenter.create(req.body);

        res.status(201).json({
            message: 'Service center added Successfully',
            serviceCenter
        });
    } catch (error) {
        console.error('Add Service Centre Backend Error:', error);
        res.status(500).json({
            message: 'Failed to add service center',
            error: error.message
        });
    }
};
// Update Service Centre (Admin)
export const updateServiceCenter = async (req, res) => {
    try {
        const serviceCenter = await ServiceCenter.findByIdAndUpdate(
            req.params.id, req.body,
            {
                returnDocument: 'after',
                runValidators: true
            }
        );
        if (!serviceCenter) {
            return res.status(404).json({
                message: 'Service center not found!',
            })
        }
        res.status(200).json({
            message: 'Service centre updated successfully!',
            serviceCenter
        });
    } catch (error) {
        console.error('updated Service cebtre Error:', error);

        res.status(500).json({
            message: 'Failed to update service centre',
            error: error.message
        });
    }
}

// Toggle Service Centre Status (Admin)
export const toggleServiceCebterStatus = async (req, res) => {
    try {
        const serviceCenter = await ServiceCenter.findById(req.params.id);

        if (!serviceCenter) {
            return res.status(404).json({
                message: 'Service centre not found'
            });
        }

        // Change the current status
        serviceCenter.isActive = !serviceCenter.isActive;

        // Save the updated document
        await serviceCenter.save();

        res.status(200).json({
            message: `Service centre ${serviceCenter.isActive ? 'activated' : 'deactivated'} successfully`,
            serviceCenter
        });

    } catch (error) {
        console.error('Toggle Service Centre Error:', error);

        res.status(500).json({
            message: 'Failed to update service centre status',
            error: error.message
        });
    }
};

// Get all active service centres

export const getServiceCenters = async (req, res) => {
    try {
        const { providerType, city, pincode, service } = req.query;

        const filter = {
            isActive: true
        };

        // Filter by provider type
        if (providerType) {
            filter.providerType = providerType;
        }

        // Filter by city
        if (city) {
            filter.city = {
                $regex: city,
                $options: 'i'
            };
        }

        // Filter by PIN code
        if (pincode) {
            filter.pincode = pincode;
        }

        // Filter by available service
        if (service) {
            filter.services = {
                $regex: service,
                $options: 'i'
            };
        }

        const serviceCenters = await ServiceCenter.find(filter);

        res.status(200).json({
            total: serviceCenters.length,
            serviceCenters
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch service centres',
            error: error.message
        });
    }
};

export const getNearbyServiceCenters = async (req, res) => {
    try {
        const {
            latitude, longitude, providerType, service
        } = req.query;

        if (!latitude || !longitude) {
            return res.status(400).json({
                message: 'Latitude and Longitude are required'
            });
        }
        const filter = {
            isActive: true,
            location: {
                $near: {
                    $geometry: {
                        type: 'Point',
                        coordinates: [
                            Number(longitude),
                            Number(latitude)
                        ]
                    },
                    $maxDistance: 50000
                }
            }
        };
        if (providerType) {
            filter.providerType = providerType;
        }
        if (service) {
            filter.services = {
                $regex: service,
                $options: 'i'
            };
        }
        const serviceCenters = await ServiceCenter.find(filter);

        res.status(200).json({
            total: serviceCenters.length,
            serviceCenters
        });
    } catch (error) {
        console.error('Nearby Service Centers Error:', error);

        res.status(500).json({
            message: 'Failed to find nearby service centers',
            error: error.message
        });
    }
}

// Get all service centres (Admin)
export const getAllServiceCenters = async (req, res) => {
    try {
        const serviceCenters = await ServiceCenter.find();

        res.status(200).json({
            total: serviceCenters.length,
            serviceCenters
        });

    } catch (error) {
        console.error('Get All Service Centres Error:', error);

        res.status(500).json({
            message: 'Failed to fetch all service centres',
            error: error.message
        });
    }
};

