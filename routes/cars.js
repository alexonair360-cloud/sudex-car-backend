import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import Car from '../models/Car.js';

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configure multer for image uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '../uploads'));
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        const allowedTypes = /jpeg|jpg|png|webp/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);
        if (extname && mimetype) {
            return cb(null, true);
        }
        cb(new Error('Only image files are allowed'));
    }
});

// GET /api/cars - List all cars with filters
router.get('/', async (req, res) => {
    try {
        const {
            bodyType,
            fuelType,
            transmission,
            status,
            minPrice,
            maxPrice,
            minYear,
            maxYear,
            search,
            limit = 20,
            page = 1
        } = req.query;

        const query = {};

        if (bodyType) query.bodyType = bodyType;
        if (fuelType) query.fuelType = fuelType;
        if (transmission) query.transmission = transmission;
        if (status) query.status = status;

        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = Number(minPrice);
            if (maxPrice) query.price.$lte = Number(maxPrice);
        }

        if (minYear || maxYear) {
            query.year = {};
            if (minYear) query.year.$gte = Number(minYear);
            if (maxYear) query.year.$lte = Number(maxYear);
        }

        // Search by brand, model, variant, or registration number (partial match)
        if (search) {
            query.$or = [
                { brand: { $regex: search, $options: 'i' } },
                { model: { $regex: search, $options: 'i' } },
                { variant: { $regex: search, $options: 'i' } },
                { registrationNumber: { $regex: search, $options: 'i' } }
            ];
        }

        const skip = (Number(page) - 1) * Number(limit);

        const [cars, total] = await Promise.all([
            Car.find(query)
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(Number(limit)),
            Car.countDocuments(query)
        ]);

        res.json({
            cars,
            total,
            page: Number(page),
            pages: Math.ceil(total / Number(limit))
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET /api/cars/stats - Get car statistics
router.get('/stats', async (req, res) => {
    try {
        const [total, available, sold, onHold] = await Promise.all([
            Car.countDocuments(),
            Car.countDocuments({ status: 'available' }),
            Car.countDocuments({ status: 'sold' }),
            Car.countDocuments({ status: 'on-hold' })
        ]);

        res.json({ total, available, sold, onHold });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET /api/cars/latest - Get latest arrivals
router.get('/latest', async (req, res) => {
    try {
        const cars = await Car.find({ status: 'available' })
            .sort({ createdAt: -1 })
            .limit(4);
        res.json(cars);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET /api/cars/:id - Get single car
router.get('/:id', async (req, res) => {
    try {
        const car = await Car.findById(req.params.id);
        if (!car) {
            return res.status(404).json({ error: 'Car not found' });
        }
        res.json(car);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST /api/cars - Create new car
router.post('/', upload.array('images', 10), async (req, res) => {
    try {
        const carData = { ...req.body };

        // Parse specifications if it's a string
        if (typeof carData.specifications === 'string') {
            carData.specifications = JSON.parse(carData.specifications);
        }

        // Parse location if it's a string
        if (typeof carData.location === 'string') {
            carData.location = JSON.parse(carData.location);
        }

        // Handle uploaded images
        if (req.files && req.files.length > 0) {
            carData.images = req.files.map(file => `/uploads/${file.filename}`);
        }

        // Handle images array from body (URLs)
        if (carData.images && typeof carData.images === 'string') {
            carData.images = JSON.parse(carData.images);
        }

        const car = new Car(carData);
        await car.save();
        res.status(201).json(car);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// PUT /api/cars/:id - Update car
router.put('/:id', upload.array('images', 10), async (req, res) => {
    try {
        const carData = { ...req.body };

        // Parse specifications if it's a string
        if (typeof carData.specifications === 'string') {
            carData.specifications = JSON.parse(carData.specifications);
        }

        // Parse location if it's a string
        if (typeof carData.location === 'string') {
            carData.location = JSON.parse(carData.location);
        }

        // Handle new uploaded images
        if (req.files && req.files.length > 0) {
            const newImages = req.files.map(file => `/uploads/${file.filename}`);
            // Append to existing images or replace
            if (carData.appendImages === 'true') {
                const existingCar = await Car.findById(req.params.id);
                carData.images = [...(existingCar?.images || []), ...newImages];
            } else {
                carData.images = newImages;
            }
        }

        // Handle images array from body
        if (carData.images && typeof carData.images === 'string') {
            carData.images = JSON.parse(carData.images);
        }

        delete carData.appendImages;

        const car = await Car.findByIdAndUpdate(
            req.params.id,
            carData,
            { new: true, runValidators: true }
        );

        if (!car) {
            return res.status(404).json({ error: 'Car not found' });
        }

        res.json(car);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// DELETE /api/cars/:id - Delete car
router.delete('/:id', async (req, res) => {
    try {
        const car = await Car.findByIdAndDelete(req.params.id);
        if (!car) {
            return res.status(404).json({ error: 'Car not found' });
        }
        res.json({ message: 'Car deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
