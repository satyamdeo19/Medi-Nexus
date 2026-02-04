import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, Clock, Stethoscope } from 'lucide-react';

const DoctorCard = ({ doctor }) => {
    return (
        <div className="card group p-0 overflow-hidden flex flex-col h-full border-slate-100 hover:border-primary-100/50">
            <div className="p-6 flex flex-col items-center border-b border-slate-50 bg-slate-50/50">
                <div className="relative mb-4">
                    <img 
                        src={doctor.avatar || `https://ui-avatars.com/api/?name=${doctor.name}&background=0D9488&color=fff&size=128`} 
                        alt={doctor.name} 
                        className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute bottom-0 right-0 bg-white rounded-full p-1 shadow-sm border border-slate-100">
                        <div className="bg-emerald-500 w-3 h-3 rounded-full border-2 border-white"></div>
                    </div>
                </div>
                
                <h3 className="text-lg font-bold text-slate-800 text-center mb-1 group-hover:text-primary-600 transition-colors">{doctor.name}</h3>
                <div className="flex items-center gap-1.5 text-primary-600 font-medium text-sm bg-primary-50 px-3 py-1 rounded-full mb-3">
                    <Stethoscope className="w-3.5 h-3.5" />
                    {doctor.specialization}
                </div>
                
                <div className="flex items-center gap-4 text-sm text-slate-500 w-full justify-center">
                    <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                        <span className="font-semibold text-slate-700">{doctor.rating || '4.8'}</span>
                        <span className="text-xs">({doctor.reviewsCount || 120})</span>
                    </div>
                    <div className="w-px h-4 bg-slate-200"></div>
                     <div className="flex items-center gap-1">
                        <span className="font-semibold text-slate-700">{doctor.experience}+</span>
                        <span className="text-xs">Years</span>
                    </div>
                </div>
            </div>

            <div className="p-5 flex-grow flex flex-col">
                <div className="flex items-start gap-2 mb-4">
                    <MapPin className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                        {doctor.hospitalName || 'City General Hospital, New York'}
                    </p>
                </div>
                
                 <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
                    <div>
                        <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Consultation</p>
                        <p className="text-lg font-bold text-slate-900">${doctor.fees}</p>
                    </div>
                    <Link to={`/doctors/${doctor._id}`} className="btn-outline text-sm px-4 py-2 hover:bg-primary-600 hover:text-white transition-colors">
                        Book Now
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default DoctorCard;
