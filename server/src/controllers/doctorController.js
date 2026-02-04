import User from '../models/User.js';
import Doctor from '../models/Doctor.js';
import Medicine from '../models/Medicine.js';
import bcrypt from 'bcryptjs';

const users = [
    { name: 'Admin User', email: 'admin@example.com', password: 'password123', role: 'admin' },
    { name: 'John Doe', email: 'user@example.com', password: 'password123', role: 'user' },
    { name: 'Dr. Sarah Wilson', email: 'sarah@example.com', password: 'password123', role: 'doctor' },
    { name: 'Dr. James Carter', email: 'james@example.com', password: 'password123', role: 'doctor' },
    { name: 'Dr. Emily Chen', email: 'emily@example.com', password: 'password123', role: 'doctor' },
    { name: 'Dr. Michael Brown', email: 'michael@example.com', password: 'password123', role: 'doctor' },
    { name: 'Dr. Lisa Ray', email: 'lisa@example.com', password: 'password123', role: 'doctor' },
    { name: 'Dr. Robert Smith', email: 'robert@example.com', password: 'password123', role: 'doctor' },
    { name: 'Dr. Anita Gupta', email: 'anita@example.com', password: 'password123', role: 'doctor' },
    { name: 'Dr. Kevin White', email: 'kevin@example.com', password: 'password123', role: 'doctor' },
    { name: 'Dr. Olivia Green', email: 'olivia@example.com', password: 'password123', role: 'doctor' },
    { name: 'Dr. Daniel Lee', email: 'daniel@example.com', password: 'password123', role: 'doctor' },
];

const doctorsList = [
    { specialization: 'Cardiologist', hospitalName: 'City Heart Center', qualifications: [{ degree: 'MD', institution: 'Harvard', year: 2010 }], experience: 15, fees: 150, bio: 'Expert in interventional cardiology with over 15 years of experience treating complex heart conditions.' },
    { specialization: 'Dermatologist', hospitalName: 'Skin Care Clinic', qualifications: [{ degree: 'MBBS', institution: 'UCLA', year: 2012 }], experience: 12, fees: 100, bio: 'Passionate about skin health and aesthetic dermatology.' },
    { specialization: 'Pediatrician', hospitalName: 'Little Smiles Hospital', qualifications: [{ degree: 'MD', institution: 'Johns Hopkins', year: 2015 }], experience: 8, fees: 80, bio: 'Dedicated to providing comprehensive care for infants, children, and adolescents.' },
    { specialization: 'Neurologist', hospitalName: 'Brain & Spine Institute', qualifications: [{ degree: 'DM', institution: 'Oxford', year: 2008 }], experience: 18, fees: 200, bio: 'Specializing in stroke management and neurodegenerative disorders.' },
    { specialization: 'Orthopedic', hospitalName: 'Joint Care Center', qualifications: [{ degree: 'MS', institution: 'Stanford', year: 2014 }], experience: 10, fees: 120, bio: 'Focus on sports injuries and joint replacement surgeries.' },
    { specialization: 'Gynecologist', hospitalName: 'Women Wellness Hub', qualifications: [{ degree: 'MD', institution: 'Yale', year: 2011 }], experience: 13, fees: 130, bio: 'Providing compassionate care for women at all stages of life.' },
    { specialization: 'Psychiatrist', hospitalName: 'Mind Matters Clinic', qualifications: [{ degree: 'MD', institution: 'Cambridge', year: 2016 }], experience: 7, fees: 110, bio: 'Expertise in treating anxiety, depression, and stress-related disorders.' },
    { specialization: 'ENT Specialist', hospitalName: 'Clear Hearing ENT', qualifications: [{ degree: 'MS', institution: 'Mayo Clinic', year: 2009 }], experience: 16, fees: 90, bio: 'Specialist in ear, nose, and throat disorders with advanced surgical skills.' },
    { specialization: 'General Physician', hospitalName: 'Family Health Clinic', qualifications: [{ degree: 'MBBS', institution: 'AIIMS', year: 2018 }], experience: 5, fees: 50, bio: 'Focus on preventive medicine and chronic disease management.' },
    { specialization: 'Dentist', hospitalName: 'Bright Smiles Dental', qualifications: [{ degree: 'BDS', institution: 'NYU', year: 2017 }], experience: 6, fees: 70, bio: 'Committed to delivering pain-free and aesthetic dental treatments.' }
];

const medicines = [
    { name: 'Paracetamol 500mg', manufacturer: 'GSK', category: 'Pain Relief', description: 'Effective for fever and mild pain.', indication: 'Fever, Headache', composition: 'Paracetamol 500mg', dosage: '1 tablet every 6 hours', status: 'In Stock', price: 5, stock: 100, form: 'Tablet', requiresPrescription: false },
    { name: 'Amoxicillin 500mg', manufacturer: 'Pfizer', category: 'Antibiotics', description: 'Broad-spectrum antibiotic.', indication: 'Bacterial Infections', composition: 'Amoxicillin 500mg', dosage: '1 capsule every 8 hours', status: 'In Stock', price: 12, stock: 50, form: 'Capsule', requiresPrescription: true },
    { name: 'Cetirizine 10mg', manufacturer: 'Cipla', category: 'Allergy', description: 'Relieves allergy symptoms.', indication: 'Runny nose, Sneezing', composition: 'Cetirizine 10mg', dosage: '1 tablet daily', status: 'In Stock', price: 3, stock: 200, form: 'Tablet', requiresPrescription: false },
    { name: 'Metformin 500mg', manufacturer: 'Sun Pharma', category: 'Diabetes', description: 'Controls blood sugar levels.', indication: 'Type 2 Diabetes', composition: 'Metformin 500mg', dosage: 'As prescribed', status: 'In Stock', price: 8, stock: 80, form: 'Tablet', requiresPrescription: true },
    { name: 'Atorvastatin 10mg', manufacturer: 'Lupin', category: 'Cardiac', description: 'Lowers cholesterol.', indication: 'High Cholesterol', composition: 'Atorvastatin 10mg', dosage: '1 tablet at night', status: 'In Stock', price: 15, stock: 60, form: 'Tablet', requiresPrescription: true },
    { name: 'Pantoprazole 40mg', manufacturer: 'Alkem', category: 'Gastric', description: 'Reduces stomach acid.', indication: 'Acid Reflux, Gastritis', composition: 'Pantoprazole 40mg', dosage: '1 tablet before breakfast', status: 'In Stock', price: 6, stock: 150, form: 'Tablet', requiresPrescription: false },
    { name: 'Vitamin C 500mg', manufacturer: 'Abbott', category: 'Supplements', description: 'Boosts immunity.', indication: 'Vitamin Deficiency', composition: 'Ascorbic Acid 500mg', dosage: '1 tablet daily', status: 'In Stock', price: 4, stock: 300, form: 'Tablet', requiresPrescription: false },
    { name: 'Ibuprofen 400mg', manufacturer: 'Abbott', category: 'Pain Relief', description: 'Anti-inflammatory painkiller.', indication: 'Pain, Inflammation', composition: 'Ibuprofen 400mg', dosage: '1 tablet after food', status: 'In Stock', price: 7, stock: 90, form: 'Tablet', requiresPrescription: false },
    { name: 'Azithromycin 500mg', manufacturer: 'Cipla', category: 'Antibiotics', description: 'Antibiotic for respiratory infections.', indication: 'Throat Infection', composition: 'Azithromycin 500mg', dosage: '1 tablet daily for 3 days', status: 'In Stock', price: 20, stock: 40, form: 'Tablet', requiresPrescription: true },
    { name: 'Amlodipine 5mg', manufacturer: 'Torrent', category: 'Cardiac', description: 'Treats high blood pressure.', indication: 'Hypertension', composition: 'Amlodipine 5mg', dosage: '1 tablet daily', status: 'In Stock', price: 5, stock: 120, form: 'Tablet', requiresPrescription: true },
    { name: 'Dolo 650', manufacturer: 'Micro Labs', category: 'Pain Relief', description: 'Paracetamol for high fever.', indication: 'Fever', composition: 'Paracetamol 650mg', dosage: 'As needed', status: 'In Stock', price: 2, stock: 500, form: 'Tablet', requiresPrescription: false },
    { name: 'Shelcal 500', manufacturer: 'Torrent', category: 'Supplements', description: 'Calcium and Vitamin D3.', indication: 'Calcium Deficiency', composition: 'Calcium 500mg, Vit D3', dosage: '1 tablet daily', status: 'In Stock', price: 10, stock: 150, form: 'Tablet', requiresPrescription: false },
    { name: 'Ascoril LS', manufacturer: 'Glenmark', category: 'Cough Syrup', description: 'Expectorant for wet cough.', indication: 'Cough', composition: 'Levosalbutamol', dosage: '5ml thrice daily', status: 'In Stock', price: 8, stock: 70, form: 'Syrup', requiresPrescription: false },
    { name: 'Volini Gel', manufacturer: 'Sun Pharma', category: 'Pain Relief', description: 'Pain relief gel.', indication: 'Muscle Pain', composition: 'Diclofenac', dosage: 'Apply locally', status: 'In Stock', price: 6, stock: 100, form: 'Gel', requiresPrescription: false },
    { name: 'Thyronorm 50mcg', manufacturer: 'Abbott', category: 'Thyroid', description: 'Treats Hypothyroidism.', indication: 'Thyroid', composition: 'Thyroxine', dosage: 'Empty stomach morning', status: 'In Stock', price: 9, stock: 110, form: 'Tablet', requiresPrescription: true },
    { name: 'Montair LC', manufacturer: 'Cipla', category: 'Allergy', description: 'Relieves allergic rhinitis.', indication: 'Allergy, Asthma', composition: 'Montelukast, Levocetirizine', dosage: '1 tablet at night', status: 'In Stock', price: 14, stock: 85, form: 'Tablet', requiresPrescription: true },
    { name: 'Neurobion Forte', manufacturer: 'P&G', category: 'Supplements', description: 'Vitamin B complex.', indication: 'Nerve Health', composition: 'Vit B1, B6, B12', dosage: '1 tablet daily', status: 'In Stock', price: 5, stock: 200, form: 'Tablet', requiresPrescription: false },
    { name: 'Omee Capsule', manufacturer: 'Alkem', category: 'Gastric', description: 'Relieves acidity.', indication: 'Acidity', composition: 'Omeprazole 20mg', dosage: 'Before food', status: 'In Stock', price: 4, stock: 180, form: 'Capsule', requiresPrescription: false },
    { name: 'Telma 40', manufacturer: 'Glenmark', category: 'Cardiac', description: 'Blood pressure control.', indication: 'Hypertension', composition: 'Telmisartan 40mg', dosage: '1 tablet daily', status: 'In Stock', price: 11, stock: 95, form: 'Tablet', requiresPrescription: true },
    { name: 'Betadine Ointment', manufacturer: 'Win-Medicare', category: 'First Aid', description: 'Antiseptic ointment.', indication: 'Wounds, Cuts', composition: 'Povidone Iodine', dosage: 'Apply on wound', status: 'In Stock', price: 3, stock: 130, form: 'Ointment', requiresPrescription: false }
];

export const seedMainData = async (req, res) => {
    try {
        console.log("Seeding Data...");
        await User.deleteMany({});
        await Doctor.deleteMany({});
        await Medicine.deleteMany({});

        // Create Users & Doctors
        const createdUsers = [];
        for (const user of users) {
             const salt = await bcrypt.genSalt(10);
             const hashedPassword = await bcrypt.hash(user.password, salt);
             const newUser = await User.create({ ...user, password: hashedPassword });
             createdUsers.push(newUser);
        }
        console.log(`Created ${createdUsers.length} users`);

        // Map Doctors to Users (skipping first 2: Admin + User)
        const doctorUsers = createdUsers.filter(u => u.role === 'doctor');
        console.log(`Found ${doctorUsers.length} doctor users`);
        
        let doctorsCreatedCount = 0;
        for (let i = 0; i < doctorUsers.length; i++) {
            if (doctorsList[i]) {
                await Doctor.create({
                    userId: doctorUsers[i]._id,
                    ...doctorsList[i],
                    status: 'approved',
                    availability: [
                        { day: 'Monday', startTime: '09:00', endTime: '17:00' },
                        { day: 'Wednesday', startTime: '09:00', endTime: '13:00' },
                        { day: 'Friday', startTime: '10:00', endTime: '16:00' }
                    ]
                });
                doctorsCreatedCount++;
            }
        }
        console.log(`Created ${doctorsCreatedCount} doctors`);

        const meds = await Medicine.insertMany(medicines);
        console.log(`Created ${meds.length} medicines`);
        
        const docCount = await Doctor.countDocuments();
        const medCount = await Medicine.countDocuments();

        console.log("Seeding Complete!");
        res.status(200).json({ message: 'Data seeded successfully!', stats: { doctors: docCount, medicines: medCount } });
    } catch (error) {
        console.error("Seeding error:", error);
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all doctors (with search & filter)
// @route   GET /api/doctors
// @access  Public
export const getDoctors = async (req, res) => {
    try {
        const { search, specialization } = req.query;
        let query = { status: 'approved' };
        
        console.log("Fetching doctors with query:", query);

        if (specialization) {
            query.specialization = specialization;
        }

        // If search term (name or spec) - difficult since Doctor ref User.
        // We might need aggregate or two queries.
        // Simplest: Find Users matching name, then Doctors with those userIds.
        
        let doctorUserIds = null;
        if (search) {
             const users = await User.find({ 
                 name: { $regex: search, $options: 'i' },
                 role: 'doctor' 
             }).select('_id');
             doctorUserIds = users.map(u => u._id);
        }

        if (doctorUserIds) {
            query.userId = { $in: doctorUserIds };
        }

        const doctors = await Doctor.find(query).populate('userId', 'name email avatar').lean();
        console.log(`Found ${doctors.length} doctors`);
        
        // Transform for frontend
        const result = doctors.map(doc => ({
            _id: doc._id,
            name: doc.userId.name,
            avatar: doc.userId.avatar,
            specialization: doc.specialization,
            experience: doc.experience,
            fees: doc.fees,
            rating: doc.rating,
            reviewsCount: doc.reviewsCount
        }));

        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get doctor details by ID
// @route   GET /api/doctors/:id
// @access  Public
export const getDoctorById = async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.params.id)
            .populate('userId', 'name email avatar')
            .lean();
            
        if (!doctor) {
            return res.status(404).json({ message: 'Doctor not found' });
        }
        res.json(doctor);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Apply as a doctor (Create Profile)
// @route   POST /api/doctors/apply
// @access  Private (User)
export const applyDoctor = async (req, res) => {
    try {
        const { specialization, experience, fees, phone, bio } = req.body;
        
        // Helper to check if already exists
        const existingProfile = await Doctor.findOne({ userId: req.user._id });
        if (existingProfile) {
            return res.status(400).json({ message: 'Doctor profile already exists' });
        }

        const doctor = await Doctor.create({
            userId: req.user._id,
            specialization,
            experience,
            fees,
            bio,
            status: 'pending' // Admin must approve
        });

        // Update User Phone/Role potentially
        // Ideally role stays 'user' until approved? Or 'doctor' but logic checks status?
        // Let's set role to 'doctor' but checks will fail if status != approved.
        // Or keep 'user' and update to 'doctor' on approval.
        // Plan says: Apply -> Admin Approves.
        
        res.status(201).json(doctor);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update Doctor Profile (Slots, Fees)
// @route   PUT /api/doctors/profile
// @access  Private (Doctor)
export const updateDoctorProfile = async (req, res) => {
    try {
        const doctor = await Doctor.findOne({ userId: req.user._id });
        if (!doctor) {
             return res.status(404).json({ message: 'Doctor profile not found' });
        }
        
        const { availability, fees, bio } = req.body;
        if (availability) doctor.availability = availability;
        if (fees) doctor.fees = fees;
        if (bio) doctor.bio = bio;

        const updatedDoctor = await doctor.save();
        res.json(updatedDoctor);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
