import express from 'express';
import Inquiry from '../models/Inquiry.js';
import Car from '../models/Car.js';

const router = express.Router();

// POST /api/inquiries - Create new inquiry
router.post('/', async (req, res) => {
    try {
        const { carId, name, mobile, interest, message } = req.body;

        // Validate car exists
        const car = await Car.findById(carId);
        if (!car) {
            return res.status(404).json({ error: 'Car not found' });
        }

        const inquiry = new Inquiry({
            car: carId,
            carTitle: car.title,
            name,
            mobile,
            interest,
            message
        });

        await inquiry.save();
        res.status(201).json(inquiry);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// GET /api/inquiries - List all inquiries (admin)
router.get('/', async (req, res) => {
    try {
        const { status, limit = 20, page = 1 } = req.query;

        const query = {};
        if (status) query.status = status;

        const skip = (Number(page) - 1) * Number(limit);

        const [inquiries, total] = await Promise.all([
            Inquiry.find(query)
                .populate('car', 'brand model year images price')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(Number(limit)),
            Inquiry.countDocuments(query)
        ]);

        res.json({
            inquiries,
            total,
            page: Number(page),
            pages: Math.ceil(total / Number(limit))
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PUT /api/inquiries/:id - Update inquiry status
router.put('/:id', async (req, res) => {
    try {
        const { status } = req.body;

        const inquiry = await Inquiry.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        ).populate('car', 'brand model year images price');

        if (!inquiry) {
            return res.status(404).json({ error: 'Inquiry not found' });
        }

        res.json(inquiry);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// DELETE /api/inquiries/:id - Delete inquiry
router.delete('/:id', async (req, res) => {
    try {
        const inquiry = await Inquiry.findByIdAndDelete(req.params.id);
        if (!inquiry) {
            return res.status(404).json({ error: 'Inquiry not found' });
        }
        res.json({ message: 'Inquiry deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
