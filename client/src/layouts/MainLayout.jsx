import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { requestLogout } from '../features/auth/authSlice';
import { Menu, X, User as UserIcon, LogOut, ChevronDown, LayoutDashboard, ShoppingBag, Activity } from 'lucide-react';

const MainLayout = () => {
    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const handleLogout = () => {
        dispatch(requestLogout());
        setIsProfileOpen(false);
    };

    const isActive = (path) => {
        return location.pathname === path ? 'text-primary-600 bg-primary-50' : 'text-slate-600 hover:text-primary-600 hover:bg-slate-50';
    };

    const navLinks = [
        { name: 'Find Doctors', path: '/doctors' },
        { name: 'Medicines', path: '/medicines' },
        { name: 'Blood Bank', path: '/blood-requests' },
    ];

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            {/* Sticky Glass Navbar */}
            <nav className="glass-nav">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        {/* Logo */}
                        <div className="flex items-center">
                            <Link to="/" className="flex items-center gap-2 group">
                                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 transition-transform">
                                    M
                                </div>
                                <span className="text-xl font-bold text-slate-900 tracking-tight">Medi-Nexus</span>
                            </Link>

                            {/* Desktop Navigation */}
                            <div className="hidden md:flex ml-10 space-x-1">
                                {navLinks.map((link) => (
                                    <Link key={link.path} to={link.path} className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${isActive(link.path)}`}>
                                        {link.name}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Right Side Actions */}
                        <div className="hidden md:flex items-center space-x-4">
                            <Link to="/cart" className={`p-2 rounded-full hover:bg-slate-100 relative ${isActive('/cart')}`}>
                                <ShoppingBag className="w-5 h-5" />
                                {/* Cart Badge could go here */}
                            </Link>

                            {user ? (
                                <div className="relative">
                                    <button 
                                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                                        className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-primary-600 transition-colors focus:outline-none"
                                    >
                                        <img src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=0D9488&color=fff`} alt="" className="w-8 h-8 rounded-full border border-slate-200" />
                                        <span>{user.name}</span>
                                        <ChevronDown className={`w-4 h-4 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
                                    </button>

                                    {/* Dropdown Menu */}
                                    {isProfileOpen && (
                                        <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-slate-100 py-1 animate-fade-in origin-top-right">
                                            <div className="px-4 py-2 border-b border-slate-100">
                                                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">{user.role}</p>
                                                <p className="text-sm font-medium truncate">{user.email}</p>
                                            </div>
                                            
                                            <Link to="/dashboard" onClick={() => setIsProfileOpen(false)} className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors">
                                                <LayoutDashboard className="w-4 h-4 mr-2" /> Dashboard
                                            </Link>
                                            
                                            <button onClick={handleLogout} className="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                                                <LogOut className="w-4 h-4 mr-2" /> Logout
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="flex items-center gap-3">
                                    <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-primary-600">Log in</Link>
                                    <Link to="/register" className="btn-primary text-sm px-4 py-2">Sign up</Link>
                                </div>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="flex items-center md:hidden">
                            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 rounded-md text-slate-600 hover:bg-slate-100 focus:outline-none">
                                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden bg-white border-b border-slate-200 animate-fade-in">
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                            {navLinks.map((link) => (
                                <Link key={link.path} to={link.path} onClick={() => setIsMobileMenuOpen(false)} className={`block px-3 py-2 rounded-md text-base font-medium ${isActive(link.path)}`}>
                                    {link.name}
                                </Link>
                            ))}
                            <Link to="/cart" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-600 hover:bg-slate-50">
                                Cart
                            </Link>
                            
                            {user ? (
                                <div className="border-t border-slate-100 mt-4 pt-4">
                                     <div className="flex items-center px-3 mb-3">
                                        <img src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=0D9488&color=fff`} className="w-8 h-8 rounded-full" />
                                        <div className="ml-3">
                                            <div className="text-base font-medium text-slate-800">{user.name}</div>
                                            <div className="text-sm font-medium text-slate-500">{user.email}</div>
                                        </div>
                                    </div>
                                    <Link to="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-600 hover:bg-slate-50">Dashboard</Link>
                                    <button onClick={() => {handleLogout(); setIsMobileMenuOpen(false);}} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50">Logout</button>
                                </div>
                            ) : (
                                <div className="border-t border-slate-100 mt-4 pt-4 flex flex-col gap-2 px-3">
                                    <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-center px-4 py-2 border border-slate-300 rounded-lg text-slate-700 font-medium">Log in</Link>
                                    <Link to="/register" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-center px-4 py-2 bg-primary-600 text-white rounded-lg font-medium">Sign up</Link>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </nav>

            <main className="flex-grow w-full">
                <Outlet />
            </main>

            <footer className="bg-white border-t border-slate-200 py-12 mt-auto">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="col-span-1 md:col-span-2">
                             <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">M</div>
                                <span className="text-xl font-bold text-slate-900">Medi-Nexus</span>
                            </div>
                            <p className="text-slate-500 text-sm max-w-xs">
                                Connecting you with the best healthcare professionals and services. Your health is our priority.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Services</h3>
                            <ul className="space-y-2 text-sm text-slate-500">
                                <li><Link to="/doctors" className="hover:text-primary-600">Find Doctors</Link></li>
                                <li><Link to="/medicines" className="hover:text-primary-600">Order Medicines</Link></li>
                                <li><Link to="/blood-requests" className="hover:text-primary-600">Blood Bank</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Support</h3>
                            <ul className="space-y-2 text-sm text-slate-500">
                                <li><a href="#" className="hover:text-primary-600">Help Center</a></li>
                                <li><a href="#" className="hover:text-primary-600">Privacy Policy</a></li>
                                <li><a href="#" className="hover:text-primary-600">Terms of Service</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-slate-100 mt-12 pt-8 text-center text-slate-400 text-sm">
                        © {new Date().getFullYear()} Medi-Nexus. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default MainLayout;
