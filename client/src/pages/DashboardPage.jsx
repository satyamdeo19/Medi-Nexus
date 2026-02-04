import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import AdminDashboard from './dashboard/AdminDashboard';
import DoctorDashboard from './dashboard/DoctorDashboard';
import PatientDashboard from './dashboard/PatientDashboard';

const DashboardPage = () => {
    const { user } = useSelector((state) => state.auth);
    const navigate = useNavigate();

    React.useEffect(() => {
        if (!user) {
            navigate('/login');
        }
    }, [user, navigate]);

    if (!user) return null;

    if (user.role === 'admin') {
        return <AdminDashboard />;
    } else if (user.role === 'doctor') {
        return <DoctorDashboard />;
    } else {
        return <PatientDashboard />;
    }
};

export default DashboardPage;
