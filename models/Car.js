import mongoose from 'mongoose';

const carSchema = new mongoose.Schema({
    brand: {
        type: String,
        required: true,
        trim: true
    },
    model: {
        type: String,
        required: true,
        trim: true
    },
    variant: {
        type: String,
        trim: true
    },
    year: {
        type: Number,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    originalPrice: {
        type: Number
    },
    fuelType: {
        type: String,
        enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG'],
        required: true
    },
    transmission: {
        type: String,
        enum: ['Manual', 'Automatic'],
        required: true
    },
    kilometers: {
        type: Number,
        required: true
    },
    owner: {
        type: String,
        enum: ['1st Owner', '2nd Owner', '3rd Owner', '4th+ Owner'],
        default: '1st Owner'
    },
    bodyType: {
        type: String,
        enum: ['SUV', 'Sedan', 'Hatchback', 'Luxury', 'MUV', 'Coupe'],
        required: true
    },
    color: {
        type: String,
        trim: true
    },
    registrationNumber: {
        type: String,
        trim: true,
        uppercase: true
    },
    images: [{
        type: String
    }],
    status: {
        type: String,
        enum: ['available', 'sold', 'on-hold'],
        default: 'available'
    },
    // Badges
    isNew: {
        type: Boolean,
        default: false
    },
    isHot: {
        type: Boolean,
        default: false
    },
    isCertified: {
        type: Boolean,
        default: false
    },
    isVerified: {
        type: Boolean,
        default: true
    },
    // Specifications
    specifications: {
        engine: String,
        mileage: String,
        insurance: String,
        rtoLocation: String,
        manufacturingDate: String
    },
    // Location
    location: {
        city: String,
        area: String
    }
}, {
    timestamps: true
});

// Virtual for title
carSchema.virtual('title').get(function () {
    return `${this.year} ${this.brand} ${this.model}${this.variant ? ' ' + this.variant : ''}`;
});

// Ensure virtuals are included in JSON
carSchema.set('toJSON', { virtuals: true });
carSchema.set('toObject', { virtuals: true });

const Car = mongoose.model('Car', carSchema);

export default Car;
