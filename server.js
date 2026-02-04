import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import carsRouter from './routes/cars.js';
import inquiriesRouter from './routes/inquiries.js';
import authRouter from './routes/auth.js';
import User from './models/User.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB Connection
mongoose.connect('mongodb+srv://sudextechhub:Sudextechhub%40123@cluster0.yntxlw7.mongodb.net/car')
    .then(async () => {
        console.log('✅ Connected to MongoDB - Database: car');

        // Seed Admin User
        try {
            const adminEmail = 'sujan@gmail.com';
            const userExists = await User.findOne({ email: adminEmail });

            if (!userExists) {
                const adminUser = new User({
                    email: adminEmail,
                    password: '123456789', // Will be hashed by pre-save hook
                    role: 'admin'
                });
                await adminUser.save();
                console.log('👤 Admin user seeded: sujan@gmail.com');
            } else {
                console.log('👤 Admin user already exists');
            }
        } catch (error) {
            console.error('❌ Error seeding admin user:', error);
        }
    })
    .catch(err => console.error('❌ MongoDB connection error:', err));

// Routes
app.use('/api/cars', carsRouter);
app.use('/api/inquiries', inquiriesRouter);
app.use('/api/auth', authRouter);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Car Showroom API is running' });
});

app.listen(PORT, () => {
    console.log(`🚗 Server running on http://localhost:${PORT}`);
});
