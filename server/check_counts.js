import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Doctor from './src/models/Doctor.js';
import Medicine from './src/models/Medicine.js';
import User from './src/models/User.js';

dotenv.config();

const checkCounts = async () => {
    try {
        console.log("Connecting to DB...");
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected.");

        const doctorCount = await Doctor.countDocuments();
        const medicineCount = await Medicine.countDocuments();
        const userCount = await User.countDocuments();

        console.log(`Doctors: ${doctorCount}`);
        console.log(`Medicines: ${medicineCount}`);
        console.log(`Users: ${userCount}`);

        if (doctorCount === 0 || medicineCount === 0) {
            console.log("Database appears empty or incomplete.");
        } else {
            console.log("Database has data.");
        }

        process.exit(0);
    } catch (error) {
        console.error("Error checking counts:", error);
        process.exit(1);
    }
};

checkCounts();
