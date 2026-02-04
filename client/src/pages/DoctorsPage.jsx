import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getDoctors, reset } from '../features/doctors/doctorSlice';
import DoctorCard from '../components/DoctorCard';
import { Search, Filter, Stethoscope } from 'lucide-react';

const DoctorsPage = () => {
    const dispatch = useDispatch();
    const { doctors, isLoading, isError, message } = useSelector((state) => state.doctors);
    const [searchTerm, setSearchTerm] = useState('');
    const [specialization, setSpecialization] = useState('');

    const specializations = [
        'All', 'Cardiologist', 'Dermatologist', 'Neurologist', 'Pediatrician', 
        'Orthopedic', 'General Physician', 'Dentist', 'Gynecologist', 'Psychiatrist'
    ];

    useEffect(() => {
        dispatch(getDoctors({ search: searchTerm, specialization: specialization === 'All' ? '' : specialization }));
        
        return () => {
            dispatch(reset());
        }
    }, [dispatch, specialization]); 

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
             dispatch(getDoctors({ search: searchTerm, specialization: specialization === 'All' ? '' : specialization }));
        }, 500);
        return () => clearTimeout(timer);
    }, [searchTerm, dispatch]);


    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                     <div className="flex items-center gap-2 text-primary-600 font-semibold mb-2">
                        <Stethoscope className="w-5 h-5" />
                        <span>Book an Appointment</span>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                        Find the Best <span className="text-primary-600">Specialists</span> <br/> Near You
                    </h1>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                    <div className="relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
                        <input 
                            type="text" 
                            placeholder="Search doctors..." 
                            className="pl-10 input-field w-full sm:w-64"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    
                    <div className="relative">
                        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <select 
                            className="pl-10 input-field w-full sm:w-48 appearance-none cursor-pointer"
                            value={specialization}
                            onChange={(e) => setSpecialization(e.target.value)}
                        >
                            {specializations.map(spec => (
                                <option key={spec} value={spec}>{spec}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="h-96 bg-slate-200 rounded-2xl"></div>
                    ))}
                </div>
            ) : isError ? (
                <div className="text-center py-20 bg-red-50 rounded-2xl border border-red-100">
                    <h3 className="text-red-800 font-bold text-lg mb-2">Oops! Something went wrong</h3>
                    <p className="text-red-600">{message}</p>
                </div>
            ) : (
                <>
                    {doctors.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {doctors.map((doc) => (
                                <DoctorCard key={doc._id} doctor={doc} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-32 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                            <Stethoscope className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-slate-700 mb-2">No doctors found</h3>
                            <p className="text-slate-500">Try adjusting your search or filter criteria.</p>
                             <button onClick={() => {setSearchTerm(''); setSpecialization('All')}} className="mt-6 btn-outline">
                                Clear Filters
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default DoctorsPage;
