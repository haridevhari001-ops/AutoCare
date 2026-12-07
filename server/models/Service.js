
import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: [
            // General Car Services
            'Periodic Service',
            'Engine Oil Change',
            'Brake Service',
            'AC Service',

            // Detailing and Protection
            'ppf',
            'Ceramic Coating',
            'Car Wrapping',
            'Car Painting',
            'Alloy Upgrade',
            'Interior Detailing',
            'Exterior Detailing'
        ]
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    duration: {
        type: Number,
        required: true,
        min: [1, 'Duration must be at least 1']
    },
    image: {
        type: String,
        default: ''
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

const Service = mongoose.model('Service', serviceSchema);

export default Service;
