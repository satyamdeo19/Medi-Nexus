import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { getMyAppointments } from '../../features/appointments/appointmentSlice';
import { Calendar, ShoppingBag, Clock, MapPin, ChevronRight, Activity, User } from 'lucide-react';
import axios from 'axios';

const PatientDashboard = () => {
    const { user } = useSelector(state => state.auth);
    const { appointments, isLoading: appsLoading } = useSelector(state => state.appointments);
    const dispatch = useDispatch();
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        dispatch(getMyAppointments());
        fetchOrders();
    }, [dispatch]);

    const fetchOrders = async () => {
        try {
            const token = user?.token; // assuming persisted or re-fetch from store properly if token not in user obj directly
            // Actually slice usually puts token in state.auth.user.token.
            // If user object structure in slice is nested properly.
            // Let's assume axios interceptor or passing token manually.
             const config = { headers: { Authorization: `Bearer ${user.token}` } };
             const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/orders/myorders`, config);
             if (Array.isArray(res.data)) {
                 setOrders(res.data);
             } else {
                 setOrders([]);
                 console.error("Orders API returned invalid format:", res.data);
             }
        } catch (error) {
            console.error("Failed to fetch orders", error);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex items-center gap-4 mb-10">
                <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 text-2xl font-bold border-4 border-white shadow-sm">
                    {user?.name?.charAt(0) || 'U'}
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Welcome back, {user?.name}</h1>
                    <p className="text-slate-500">Here's your health overview.</p>
                </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content Area */}
                <div className="lg:col-span-2 space-y-8">
                    
                    {/* Recent Appointments */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                                <Calendar className="w-5 h-5 text-primary-600" /> Upcoming Appointments
                            </h2>
                            <Link to="/doctors" className="text-sm font-medium text-primary-600 hover:text-primary-700">Book New</Link>
                        </div>

                        {appsLoading ? (
                            <div className="animate-pulse space-y-4">
                                <div className="h-20 bg-slate-100 rounded-xl"></div>
                                <div className="h-20 bg-slate-100 rounded-xl"></div>
                            </div>
                        ) : appointments.length > 0 ? (
                            <div className="space-y-4">
                                {appointments.map(app => (
                                    <div key={app._id} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-primary-200 transition-colors">
                                        <div className="w-12 h-12 rounded-lg bg-white flex flex-col items-center justify-center border border-slate-200 shadow-sm text-center">
                                            <span className="text-xs font-bold text-slate-500 uppercase">{new Date(app.date).toLocaleDateString('en-US', { month: 'short' })}</span>
                                            <span className="text-lg font-bold text-slate-900">{new Date(app.date).getDate()}</span>
                                        </div>
                                        <div className="flex-grow">
                                            <h3 className="font-bold text-slate-900">{app.doctorId?.name || 'Unknown Doctor'}</h3>
                                            <p className="text-sm text-slate-500">{app.doctorId?.specialization || 'Specialist'}</p>
                                        </div>
                                        <div className="flex items-center gap-3 text-sm text-slate-500">
                                            <span className="flex items-center gap-1 bg-white px-3 py-1 rounded-lg border border-slate-200">
                                                <Clock className="w-4 h-4 text-primary-500" /> {app.timeSlot}
                                            </span>
                                            <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${app.status === 'confirmed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                                {app.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-10 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                                <p className="text-slate-500 mb-2">No upcoming appointments.</p>
                                <Link to="/doctors" className="btn-primary text-sm inline-flex">Find a Doctor</Link>
                            </div>
                        )}
                    </div>

                    {/* Recent Orders */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                                <ShoppingBag className="w-5 h-5 text-emerald-600" /> Recent Orders
                            </h2>
                            <Link to="/medicines" className="text-sm font-medium text-primary-600 hover:text-primary-700">Order More</Link>
                        </div>
                        
                        {Array.isArray(orders) && orders.length > 0 ? (
                             <div className="space-y-4">
                                {orders.map(order => (
                                    <div key={order._id} className="p-4 rounded-xl border border-slate-100 flex justify-between items-center group hover:bg-slate-50 transition-colors">
                                        <div>
                                            <h3 className="font-bold text-slate-800 text-sm">Order #{order._id.slice(-6)}</h3>
                                            <p className="text-xs text-slate-500">{new Date(order.createdAt).toLocaleDateString()} • {order.items.length} Items</p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="font-bold text-slate-900">${order.totalPrice}</span>
                                            <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded uppercase">
                                                {order.isPaid ? 'Paid' : 'Pending'}
                                            </span>
                                            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-primary-600" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                             <div className="text-center py-10 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                                <p className="text-slate-500 mb-2">No past orders found.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Sidebar */}
                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl p-6 text-white shadow-lg">
                        <h3 className="text-lg font-bold mb-2">Need Emergency Blood?</h3>
                        <p className="text-primary-100 text-sm mb-4">You can request specific blood groups urgently.</p>
                        <Link to="/blood-requests" className="block w-full text-center bg-white text-primary-700 font-bold py-2 rounded-lg hover:bg-primary-50 transition-colors">
                            Request Blood
                        </Link>
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                        <h3 className="font-bold text-slate-900 mb-4">Quick Actions</h3>
                        <div className="space-y-2">
                            <Link to="/doctors" className="flex items-center p-3 rounded-lg hover:bg-slate-50 transition-colors text-slate-600 hover:text-primary-600">
                                <User className="w-5 h-5 mr-3" /> Find Doctors
                            </Link>
                            <Link to="/medicines" className="flex items-center p-3 rounded-lg hover:bg-slate-50 transition-colors text-slate-600 hover:text-primary-600">
                                <ShoppingBag className="w-5 h-5 mr-3" /> Buy Medicines
                            </Link>
                            <Link to="/blood-requests" className="flex items-center p-3 rounded-lg hover:bg-slate-50 transition-colors text-slate-600 hover:text-primary-600">
                                <Activity className="w-5 h-5 mr-3" /> Blood Bank
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PatientDashboard;
