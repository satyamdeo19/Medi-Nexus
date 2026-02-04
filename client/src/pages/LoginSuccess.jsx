import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { setUser } from '../features/auth/authSlice';

const LoginSuccess = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        const data = searchParams.get('data');
        if (data) {
            try {
                const user = JSON.parse(decodeURIComponent(data));
                dispatch(setUser(user));
                localStorage.setItem('user', JSON.stringify(user));
                navigate('/dashboard');
            } catch (error) {
                console.error('Failed to parse user data', error);
                navigate('/login');
            }
        } else {
            navigate('/login');
        }
    }, [searchParams, navigate, dispatch]);

    return (
        <div className="flex justify-center items-center h-screen">
            <div className="text-xl font-semibold text-slate-600">Logging you in...</div>
        </div>
    );
};

export default LoginSuccess;
