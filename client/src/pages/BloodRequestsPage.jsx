import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getBloodRequests, createBloodRequest, resetBloodState } from '../features/bloodRequests/bloodSlice';

const BloodRequestsPage = () => {
    const dispatch = useDispatch();
    const { requests, isLoading, isError, message, isSuccess } = useSelector((state) => state.blood);
    const { user } = useSelector((state) => state.auth);

    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        patientName: '',
        bloodGroup: 'A+',
        unitsRequired: 1,
        city: '',
        hospitalName: '',
        contactNumber: '',
        urgency: 'Normal'
    });

    useEffect(() => {
        dispatch(getBloodRequests());
    }, [dispatch]);

    useEffect(() => {
        if (isSuccess && showForm) {
            alert('Request created successfully');
            setShowForm(false);
            dispatch(resetBloodState());
        }
    }, [isSuccess, showForm, dispatch]);

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(createBloodRequest({
            ...formData,
            location: {
                city: formData.city,
                hospitalName: formData.hospitalName
            }
        }));
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-slate-800">Blood Requests</h1>
                <button 
                    onClick={() => user ? setShowForm(!showForm) : alert('Please login')} 
                    className="btn-primary"
                >
                    {showForm ? 'Cancel Request' : 'Create Request'}
                </button>
            </div>

            {showForm && (
                <div className="bg-white p-6 rounded-xl border border-red-100 shadow-sm mb-8 max-w-2xl mx-auto">
                    <h2 className="text-xl font-bold mb-4 text-red-600">New Emergency Request</h2>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input type="text" placeholder="Patient Name" className="input-field" 
                            onChange={e => setFormData({...formData, patientName: e.target.value})} required />
                        <select className="input-field" onChange={e => setFormData({...formData, bloodGroup: e.target.value})}>
                            {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(g => <option key={g} value={g}>{g}</option>)}
                        </select>
                        <input type="text" placeholder="City" className="input-field" 
                            onChange={e => setFormData({...formData, city: e.target.value})} />
                        <input type="text" placeholder="Hospital Name" className="input-field" 
                            onChange={e => setFormData({...formData, hospitalName: e.target.value})} />
                        <input type="text" placeholder="Contact Number" className="input-field" 
                             onChange={e => setFormData({...formData, contactNumber: e.target.value})} required />
                        <select className="input-field" onChange={e => setFormData({...formData, urgency: e.target.value})}>
                            <option value="Normal">Normal</option>
                            <option value="Critical">Critical</option>
                        </select>
                         <input type="number" placeholder="Units" min="1" className="input-field" 
                             onChange={e => setFormData({...formData, unitsRequired: e.target.value})} required />
                        
                        <div className="md:col-span-2 mt-4">
                            <button className="w-full btn-primary bg-red-600 hover:bg-red-700">Submit Request</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {isLoading ? <div>Loading...</div> : requests.map(req => (
                    <div key={req._id} className={`card p-6 border-l-4 ${req.urgency === 'Critical' ? 'border-l-red-500' : 'border-l-blue-500'}`}>
                        <div className="flex justify-between items-start mb-2">
                             <span className="text-2xl font-bold text-slate-800">{req.bloodGroup}</span>
                             <span className={`px-2 py-1 rounded text-xs font-bold ${req.urgency === 'Critical' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                                 {req.urgency.toUpperCase()}
                             </span>
                        </div>
                        <h3 className="font-semibold">{req.patientName}</h3>
                        <p className="text-sm text-slate-500 mb-2">at {req.location?.hospitalName}, {req.location?.city}</p>
                        <p className="text-sm mb-4">Contact: <span className="font-medium">{req.contactNumber}</span></p>
                        
                        <div className="mt-auto pt-4 border-t border-slate-100 flex justify-between items-center text-sm">
                            <span className="text-slate-500">Needed: {req.unitsRequired} Units</span>
                            <button className="text-red-600 font-medium hover:underline">Donate</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BloodRequestsPage;
