import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();
const MONGO_URL = process.env.MONGO_URL;

const connectDB = async () => {
    if (!MONGO_URL) {
        console.error('MONGO_URL not set in environment variables');
        process.exit(1);
    }
    try {
        await mongoose.connect(MONGO_URL);
        console.log('MongoDB Connected');
    } catch (err) {
        console.log(err);
        process.exit(1);
    }
};

export default connectDB;
