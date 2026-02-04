import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Stethoscope, Pill, Activity, ArrowRight, ShieldCheck, Clock, Users } from 'lucide-react';
import { useSelector } from 'react-redux';

const HomePage = () => {
    const { user } = useSelector((state) => state.auth);

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-slate-50 pt-16 pb-32 lg:pt-32 lg:pb-40">
                <div className="absolute top-0 right-0 -mr-20 -mt-20">
                    <div className="w-96 h-96 rounded-full bg-primary-100/50 blur-3xl"></div>
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <div className="text-center lg:text-left lg:grid lg:grid-cols-2 lg:gap-12 items-center">
                        <div className="mb-10 lg:mb-0">
                            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-700 text-sm font-bold tracking-wide uppercase mb-6 border border-primary-100">
                                #1 Healthcare Platform
                            </span>
                            <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
                                Your <span className="text-primary-600">Health</span> Is <br/> Our Top Priority
                            </h1>
                            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                                Connect with top specialists, order genuine medicines, and manage your health seamlessly. Expert care is just a click away.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                <Link to="/doctors" className="btn-primary flex items-center justify-center gap-2 text-lg px-8 py-3.5 shadow-lg shadow-primary-500/30">
                                    Book Appointment <ArrowRight className="w-5 h-5" />
                                </Link>
                                <Link to="/medicines" className="flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-slate-700 border border-slate-200 rounded-lg hover:border-slate-300 hover:bg-slate-50 font-medium transition-all shadow-sm text-lg">
                                    <Pill className="w-5 h-5 text-slate-500" /> Order Medicine
                                </Link>
                            </div>
                            
                             <div className="mt-10 flex items-center justify-center lg:justify-start gap-8 text-slate-500 text-sm font-medium">
                                <div className="flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-emerald-500"/> Verified Doctors</div>
                                <div className="flex items-center gap-2"><Clock className="w-5 h-5 text-blue-500"/> 24/7 Support</div>
                                <div className="flex items-center gap-2"><Users className="w-5 h-5 text-amber-500"/> 10k+ Patients</div>
                            </div>
                        </div>
                        <div className="relative">
                            <img 
                                src="https://images.unsplash.com/photo-1638202993928-7267aad84c31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                                alt="DoctorTeam" 
                                className="rounded-3xl shadow-2xl border-4 border-white mx-auto lg:ml-auto w-full max-w-lg transform hover:scale-[1.02] transition-transform duration-500"
                            />
                            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden sm:block animate-fade-in">
                                <div className="flex items-center gap-3 mb-2">
                                     <div className="flex -space-x-2">
                                         {[1,2,3].map(i => (
                                             <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white"></div>
                                         ))}
                                     </div>
                                     <span className="text-sm font-bold text-slate-900">500+ Doctors</span>
                                </div>
                                <p className="text-xs text-slate-500">Online now & ready to help</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Services</h2>
                        <p className="text-lg text-slate-500 max-w-2xl mx-auto">Comprehensive healthcare solutions designed for your convenience and well-being.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <Link to="/doctors" className="group p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:border-primary-100 transition-all duration-300">
                             <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                                <Stethoscope className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary-600 transition-colors">Expert Consultation</h3>
                            <p className="text-slate-500 leading-relaxed">Book appointments with top-rated doctors across various specializations. Online and in-clinic visits available.</p>
                        </Link>
                        
                        <Link to="/medicines" className="group p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:border-emerald-100 transition-all duration-300">
                             <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 group-hover:scale-110 transition-transform">
                                <Pill className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors">Pharmacy Store</h3>
                            <p className="text-slate-500 leading-relaxed">Get 100% genuine medicines and health products delivered to your doorstep with express delivery.</p>
                        </Link>

                        <Link to="/blood-requests" className="group p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:border-rose-100 transition-all duration-300">
                             <div className="w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-600 mb-6 group-hover:scale-110 transition-transform">
                                <Activity className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-rose-600 transition-colors">Emergency Blood</h3>
                            <p className="text-slate-500 leading-relaxed">Connect with voluntary blood donors in your area during emergencies. Save lives with our network.</p>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
