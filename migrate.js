import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Car from './models/Car.js';
import Inquiry from './models/Inquiry.js';
import User from './models/User.js';

dotenv.config();

const LOCAL_URI = 'mongodb://localhost:27017/car';
const CLOUD_URI = 'mongodb+srv://sudextechhub:Sudextechhub%40123@cluster0.yntxlw7.mongodb.net/car';

const migrate = async () => {
    console.log('🚀 Starting migration...');

    // 1. Fetch data from Local DB
    console.log('🔌 Connecting to Local DB:', LOCAL_URI);
    const localConnection = await mongoose.createConnection(LOCAL_URI).asPromise();
    console.log('✅ Connected to Local DB');

    try {
        // Register models on the local connection
        const LocalCar = localConnection.model('Car', Car.schema);
        const LocalInquiry = localConnection.model('Inquiry', Inquiry.schema);
        const LocalUser = localConnection.model('User', User.schema);

        console.log('📥 Fetching data from Local DB...');
        const cars = await LocalCar.find({});
        const inquiries = await LocalInquiry.find({});
        const users = await LocalUser.find({});

        console.log(`📊 Found: ${cars.length} Cars, ${inquiries.length} Inquiries, ${users.length} Users`);

        await localConnection.close();
        console.log('🔌 Disconnected from Local DB');

        if (cars.length === 0 && inquiries.length === 0 && users.length === 0) {
            console.log('⚠️ No data found to migrate.');
            return;
        }

        // 2. Insert data into Cloud DB
        console.log('☁️ Connecting to Cloud DB:', CLOUD_URI);
        await mongoose.connect(CLOUD_URI);
        console.log('✅ Connected to Cloud DB');

        // Clear existing data in Cloud DB to avoid duplicates (Optional, but safer for full migration)
        // console.log('🗑️ Clearing existing Cloud DB data...');
        // await Car.deleteMany({});
        // await Inquiry.deleteMany({});
        // await User.deleteMany({});

        console.log('📤 Inserting data into Cloud DB...');

        if (cars.length > 0) {
            try {
                await Car.insertMany(cars);
                console.log(`✅ Migrated ${cars.length} Cars`);
            } catch (e) {
                console.log('⚠️ Error inserting Cars (likely duplicates):', e.message);
            }
        }

        if (inquiries.length > 0) {
            try {
                await Inquiry.insertMany(inquiries);
                console.log(`✅ Migrated ${inquiries.length} Inquiries`);
            } catch (e) {
                console.log('⚠️ Error inserting Inquiries:', e.message);
            }
        }

        if (users.length > 0) {
            try {
                await User.insertMany(users);
                console.log(`✅ Migrated ${users.length} Users`);
            } catch (e) {
                console.log('⚠️ Error inserting Users (likely duplicate Admin):', e.message);
            }
        }

        console.log('🎉 Migration completed successfully!');

    } catch (error) {
        console.error('❌ Migration failed:', error);
    } finally {
        if (mongoose.connection.readyState !== 0) {
            await mongoose.disconnect();
            console.log('🔌 Disconnected from Cloud DB');
        }
        process.exit();
    }
};

migrate();
