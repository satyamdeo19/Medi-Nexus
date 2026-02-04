import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { registerUser, reset } from '../features/auth/authSlice';

const RegisterPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    });
    const { name, email, password } = formData;

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user, isLoading, isError, isSuccess, message } = useSelector(
        (state) => state.auth
    );

    useEffect(() => {
        if (isError) {
            console.log(message);
        }
        if (isSuccess || user) {
            navigate('/dashboard');
        }
        dispatch(reset());
    }, [user, isError, isSuccess, message, navigate, dispatch]);

    const onChange = (e) => {
        setFormData((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value,
        }));
    };

    const onSubmit = (e) => {
        e.preventDefault();
        dispatch(registerUser(formData));
    };

    return (
      <div className="max-w-md mx-auto mt-12 bg-white p-8 rounded-xl shadow-md border border-slate-100">
        <h2 className="text-2xl font-bold mb-6 text-center">Create Account</h2>
        <form onSubmit={onSubmit}>
            <div className="mb-4">
                <label className="block text-slate-700 mb-2">Full Name</label>
                <input 
                    type="text" 
                    name="name"
                    value={name}
                    onChange={onChange}
                    className="input-field" 
                    placeholder="John Doe" 
                />
            </div>
            <div className="mb-4">
                <label className="block text-slate-700 mb-2">Email</label>
                <input 
                    type="email" 
                    name="email"
                    value={email}
                    onChange={onChange}
                    className="input-field" 
                    placeholder="you@example.com" 
                />
            </div>
            <div className="mb-6">
                <label className="block text-slate-700 mb-2">Password</label>
                <input 
                    type="password" 
                    name="password"
                    value={password}
                    onChange={onChange}
                    className="input-field" 
                    placeholder="••••••••" 
                />
            </div>
            <button className="w-full btn-primary py-3" disabled={isLoading}>
                {isLoading ? 'Creating Account...' : 'Register'}
            </button>
        </form>
      </div>
    );
  };

export default RegisterPage;
