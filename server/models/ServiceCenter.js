import mongoose from 'mongoose';

const serviceCenterSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String
    },
    providerType: {
        type: String,
        enum: ['general', 'detailing'],
        required: true
    },
    address: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    state: {
        type: String,
        required: true
    },
    pincode: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    services: [{
        type: String
    }],
    location: {
        type: {
            type: String,
            enum: ['Point'],
            required: true,
            default: 'Point'
        },
        coordinates: {
            type: [Number],
            required: true
        }
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

serviceCenterSchema.index({ location: '2dsphere' });

const ServiceCenter = mongoose.model('ServiceCenter', serviceCenterSchema);

export default ServiceCenter;