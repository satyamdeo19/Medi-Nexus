import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { bookAppointment } from '../features/appointments/appointmentSlice';
import axios from 'axios';
import { Calendar, Clock, MapPin, Award, CheckCircle, Shield, ArrowLeft } from 'lucide-react';

const DoctorDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    
    const [doctor, setDoctor] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedSlot, setSelectedSlot] = useState('');

    useEffect(() => {
        const fetchDoctor = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/doctors/${id}`);
                setDoctor(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchDoctor();
    }, [id]);

    const handleBook = () => {
        if (!user) return navigate('/login');
        if (!selectedDate || !selectedSlot) return alert('Please select date and time');

        dispatch(bookAppointment({
            doctorId: doctor._id,
            date: selectedDate,
            timeSlot: selectedSlot
        }));
        alert('Appointment request sent!');
        navigate('/dashboard');
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    if (!doctor) return <div className="min-h-screen flex items-center justify-center">Doctor not found</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <button onClick={() => navigate(-1)} className="flex items-center text-slate-500 hover:text-primary-600 mb-6 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to specialists
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Profile */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Header Card */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm flex flex-col md:flex-row gap-8 items-start">
                        <img 
                            src={doctor.avatar || `https://ui-avatars.com/api/?name=${doctor.name}&size=200`} 
                            alt={doctor.name} 
                            className="w-32 h-32 rounded-2xl object-cover shadow-md"
                        />
                        <div className="flex-grow">
                             <div className="flex items-center gap-3 mb-2">
                                <span className="badge badge-success">Verified Expert</span>
                                <span className="text-sm text-slate-500 flex items-center gap-1"><Shield className="w-3 h-3 text-primary-500"/> LICENSE: {doctor.hospitalValidation?.licenseNumber || 'DOC-88229'}</span>
                            </div>
                            <h1 className="text-3xl font-bold text-slate-900 mb-2">{doctor.name}</h1>
                            <p className="text-xl text-primary-600 font-medium mb-4">{doctor.specialization}</p>
                            
                            <div className="flex flex-wrap gap-6 text-sm text-slate-600">
                                 <div className="flex items-center gap-2">
                                    <div className="p-2 bg-slate-50 rounded-lg"><Award className="w-4 h-4 text-amber-500" /></div>
                                    <div>
                                        <p className="font-bold text-slate-900">{doctor.experience}+ Years</p>
                                        <p className="text-xs">Experience</p>
                                    </div>
                                </div>
                                 <div className="flex items-center gap-2">
                                    <div className="p-2 bg-slate-50 rounded-lg"><MapPin className="w-4 h-4 text-red-500" /></div>
                                    <div>
                                        <p className="font-bold text-slate-900">{doctor.hospitalName || 'City Central Hospital'}</p>
                                        <p className="text-xs">Location</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* About Section */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
                        <h2 className="text-xl font-bold mb-4">About Doctor</h2>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            {doctor.bio || 'Dr. Smith is a renowned specialist with over a decade of experience in treating complex cases. He is dedicated to providing patient-centered care and staying updated with the latest medical advancements.'}
                        </p>
                        
                        <h3 className="text-lg font-bold mb-3">Qualifications</h3>
                         <ul className="space-y-2 mb-6">
                            {doctor.qualifications && doctor.qualifications.length > 0 ? doctor.qualifications.map((q, i) => (
                                <li key={i} className="flex items-center gap-3 text-slate-700">
                                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                                    <span>{q.degree} from <strong>{q.institution}</strong> ({q.year})</span>
                                </li>
                            )) : (
                                <li className="flex items-center gap-3 text-slate-700">
                                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                                    <span>MBBS, MD - General Medicine</span>
                                </li>
                            )}
                        </ul>
                    </div>
                </div>

                {/* Right Column: Booking */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-lg sticky top-24">
                        <div className="flex justify-between items-center mb-6 pb-6 border-b border-slate-100">
                            <span className="text-slate-500 font-medium">Consultation Fee</span>
                            <span className="text-2xl font-bold text-primary-600">${doctor.fees}</span>
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm font-bold text-slate-700 mb-2">Select Date</label>
                            <div className="relative">
                                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <input 
                                    type="date" 
                                    className="input-field pl-10 cursor-pointer"
                                    min={new Date().toISOString().split('T')[0]}
                                    onChange={(e) => setSelectedDate(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="mb-8">
                            <label className="block text-sm font-bold text-slate-700 mb-2">Available Slots</label>
                            <div className="grid grid-cols-2 gap-3">
                                {['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '04:00 PM'].map(slot => (
                                    <button 
                                        key={slot}
                                        onClick={() => setSelectedSlot(slot)}
                                        className={`py-2 px-3 rounded-lg text-sm font-medium transition-all border ${selectedSlot === slot ? 'bg-primary-600 text-white border-primary-600' : 'bg-white text-slate-600 border-slate-200 hover:border-primary-400'}`}
                                    >
                                        {slot}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button 
                            onClick={handleBook}
                            className="w-full btn-primary py-4 text-lg shadow-lg hover:shadow-primary-500/30"
                        >
                            Book Appointment
                        </button>
                        <p className="text-xs text-center text-slate-400 mt-4">No cancellation fee up to 24h before.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DoctorDetailsPage;
