import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginUser, reset } from '../features/auth/authSlice';

const LoginPage = () => {
  const [formData, setFormData] = React.useState({ email: '', password: '' });
  const { email, password } = formData;
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isLoading, isError, isSuccess, message } = useSelector((state) => state.auth);

  React.useEffect(() => {
    if (isError) {
        // Could show toast here
        console.log(message)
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
      }))
  }

  const onSubmit = (e) => {
      e.preventDefault();
      dispatch(loginUser({ email, password }));
  }

  return (
    <div className="max-w-md mx-auto mt-12 bg-white p-8 rounded-xl shadow-md border border-slate-100">
      <h2 className="text-2xl font-bold mb-6 text-center">Welcome Back</h2>
      <form onSubmit={onSubmit}>
          <div className="mb-4">
              <label className="block text-slate-700 mb-2">Email</label>
              <input 
                type="email" 
                name="email"
                value={email}
                onChange={onChange}
                className="input-field" 
                placeholder="you@example.com" 
                required 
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
                required
              />
          </div>
          <button className="w-full btn-primary py-3 mb-4" disabled={isLoading}>
              {isLoading ? 'Logging in...' : 'Login'}
          </button>
          
          <div className="relative mb-4">
            <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-slate-500">Or continue with</span>
            </div>
          </div>

          <a 
            href={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/google`} 
            className="w-full flex justify-center items-center gap-2 py-3 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors font-medium text-slate-700"
          >
           <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                />
                <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                />
                <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                />
                <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                />
            </svg>
            Google
          </a>
      </form>
    </div>
  );
};

export default LoginPage;
