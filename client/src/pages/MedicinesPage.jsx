import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { getMedicines } from '../features/medicines/medicineSlice';
import { addToCart } from '../features/cart/cartSlice';
import { Search, ShoppingBag, Pill, Filter, Plus } from 'lucide-react';

const MedicinesPage = () => {
    const dispatch = useDispatch();
    const { medicines, isLoading, isError, message } = useSelector((state) => state.medicines);
    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState('');

    const categories = ['All', 'Pain Relief', 'Antibiotics', 'Cardiac', 'Supplements', 'Diabetes', 'First Aid', 'Gastric', 'Allergy'];

    useEffect(() => {
        // Since API doesn't support complex filtering yet in this quick setup, we might filter client side or basic search
        // Ideally update API to support category. For now using search term.
        dispatch(getMedicines(searchTerm));
    }, [dispatch, searchTerm]); // Add debouncing in real scenario

    const filteredMedicines = category && category !== 'All' 
        ? medicines.filter(m => m.category === category) 
        : medicines;

    const handleAddToCart = (e, medicine) => {
        e.preventDefault(); // Prevent navigation if clicking button inside Link
        dispatch(addToCart({
            medicineId: medicine._id,
            name: medicine.name,
            image: medicine.image,
            price: medicine.price,
            qty: 1
        }));
        // Show toast ideally
        alert(`Added ${medicine.name} to cart`);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            
            {/* Header & Search */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                     <div className="flex items-center gap-2 text-primary-600 font-semibold mb-2">
                        <Pill className="w-5 h-5" />
                        <span>Online Pharmacy</span>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                        Order Medicines & <br/> <span className="text-primary-600">Essentials</span> Instantly
                    </h1>
                </div>
                
                 <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                    <div className="relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
                        <input 
                            type="text" 
                            placeholder="Search medicines..." 
                            className="pl-10 input-field w-full sm:w-64"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    
                    <div className="relative">
                        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <select 
                            className="pl-10 input-field w-full sm:w-48 appearance-none cursor-pointer"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            {categories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Categories Pills (Optional - for quick access) */}
            <div className="flex gap-2 overflow-x-auto pb-6 mb-4 no-scrollbar">
                {categories.map(cat => (
                    <button 
                        key={cat}
                        onClick={() => setCategory(cat)}
                        className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${category === cat ? 'bg-primary-600 text-white shadow-md' : 'bg-white text-slate-600 border border-slate-200 hover:border-primary-400'}`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Grid */}
            {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
                     {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                        <div key={i} className="h-80 bg-slate-200 rounded-2xl"></div>
                    ))}
                </div>
            ) : isError ? (
                 <div className="text-red-500 text-center py-12">Error: {message}</div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredMedicines.length > 0 ? (
                        filteredMedicines.map((med) => (
                            <Link to={`/medicines/${med._id}`} key={med._id} className="card group p-4 border-slate-100 hover:border-primary-100 flex flex-col h-full">
                                <div className="h-48 bg-slate-50 rounded-xl mb-4 relative flex items-center justify-center p-4 group-hover:bg-primary-50/30 transition-colors">
                                    {med.image ? (
                                        <img src={med.image} alt={med.name} className="max-h-full object-contain mix-blend-multiply" />
                                    ) : (
                                        <Pill className="w-16 h-16 text-slate-300" />
                                    )}
                                    {med.requiresPrescription && (
                                        <span className="absolute top-2 left-2 bg-rose-100 text-rose-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
                                            Rx
                                        </span>
                                    )}
                                </div>
                                
                                <div className="mb-2">
                                    <p className="text-xs font-bold text-primary-600 uppercase tracking-wider mb-1">{med.category}</p>
                                    <h3 className="font-bold text-lg text-slate-800 leading-tight group-hover:text-primary-700 transition-colors line-clamp-2">{med.name}</h3>
                                    <p className="text-xs text-slate-500 mt-1">{med.manufacturer}</p>
                                </div>
                                
                                <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-50">
                                    <p className="text-xl font-bold text-slate-900">${med.price}</p>
                                    <button 
                                        onClick={(e) => handleAddToCart(e, med)}
                                        className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-primary-600 hover:text-white transition-all shadow-sm"
                                    >
                                        <Plus className="w-5 h-5" />
                                    </button>
                                </div>
                            </Link>
                        ))
                    ) : (
                         <div className="col-span-full text-center py-20">
                            <p className="text-slate-500">No medicines found matching your criteria.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default MedicinesPage;
