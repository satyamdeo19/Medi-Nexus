import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getMyAppointments } from '../../features/appointments/appointmentSlice';

const DoctorDashboard = () => {
    // Need to implement fetching doctor's appointments
    // Simplified view
    
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6">Doctor Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="text-xl font-bold mb-4">Upcoming Appointments</h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center p-4 bg-slate-50 rounded-lg">
                            <div>
                                <p className="font-bold">Patient: Sarah Smith</p>
                                <p className="text-sm text-slate-500">Today, 10:00 AM</p>
                            </div>
                            <button className="btn-primary text-sm px-3 py-1">Join Call</button>
                        </div>
                         <div className="flex justify-between items-center p-4 bg-slate-50 rounded-lg">
                            <div>
                                <p className="font-bold">Patient: Mike Jones</p>
                                <p className="text-sm text-slate-500">Today, 11:00 AM</p>
                            </div>
                             <button className="px-3 py-1 bg-white border border-slate-300 rounded text-sm hover:bg-slate-100">Reschedule</button>
                        </div>
                    </div>
                </div>
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="text-xl font-bold mb-4">Manage Slots</h3>
                    <p className="text-slate-500">Availability management UI would go here.</p>
                </div>
            </div>
        </div>
    );
};

export default DoctorDashboard;
