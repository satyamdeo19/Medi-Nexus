import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';
import axios from 'axios';
import { ShoppingCart, Package, Info, AlertTriangle, Divide, Activity, ArrowLeft, Pill, CheckCircle } from 'lucide-react';

const MedicineDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    
    const [medicine, setMedicine] = useState(null);
    const [loading, setLoading] = useState(true);
    const [qty, setQty] = useState(1);

    useEffect(() => {
        const fetchMedicine = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/medicines/${id}`);
                setMedicine(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchMedicine();
    }, [id]);

    const handleAddToCart = () => {
        dispatch(addToCart({
            medicineId: medicine._id,
            name: medicine.name,
            image: medicine.image,
            price: medicine.price,
            qty
        }));
        alert('Added to cart successfully!');
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    if (!medicine) return <div className="min-h-screen flex items-center justify-center">Medicine not found</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <button onClick={() => navigate(-1)} className="flex items-center text-slate-500 hover:text-primary-600 mb-6 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to store
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Left: Image */}
                <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm flex items-center justify-center h-96">
                    {medicine.image ? (
                        <img src={medicine.image} alt={medicine.name} className="max-h-full object-contain" />
                    ) : (
                        <div className="text-center text-slate-300">
                            <Package className="w-32 h-32 mx-auto mb-4" />
                            <p>No Image Available</p>
                        </div>
                    )}
                </div>

                {/* Right: Info */}
                <div className="space-y-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                             <span className="bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                {medicine.category}
                             </span>
                             {medicine.requiresPrescription && (
                                 <span className="bg-red-50 text-red-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                                     <Activity className="w-3 h-3" /> Prescription Required
                                 </span>
                             )}
                        </div>
                        <h1 className="text-4xl font-bold text-slate-900 mb-2">{medicine.name}</h1>
                        <p className="text-slate-500 font-medium">By {medicine.manufacturer || 'Generic'}</p>
                    </div>

                    <div className="flex items-end gap-2">
                        <span className="text-4xl font-bold text-primary-600">${medicine.price}</span>
                        <span className="text-slate-400 mb-1">/ {medicine.form || 'unit'}</span>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-sm text-slate-600 leading-relaxed">
                        {medicine.description}
                    </div>

                    {/* Quantity & Add to Cart */}
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <div className="flex items-center gap-6 mb-4">
                            <div className="flex items-center border border-slate-300 rounded-lg">
                                <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2 text-slate-600 hover:bg-slate-100">-</button>
                                <span className="px-3 font-medium min-w-[3rem] text-center">{qty}</span>
                                <button onClick={() => setQty(qty + 1)} className="px-3 py-2 text-slate-600 hover:bg-slate-100">+</button>
                            </div>
                            <span className="text-sm text-emerald-600 font-medium flex items-center gap-1">
                                <CheckCircle className="w-4 h-4" /> {medicine.stock > 0 ? 'In Stock' : 'Out of Stock'}
                            </span>
                        </div>
                        <button 
                            onClick={handleAddToCart}
                            disabled={medicine.stock === 0}
                            className="w-full btn-primary py-3 flex items-center justify-center gap-2 text-lg"
                        >
                            <ShoppingCart className="w-5 h-5" /> Add to Cart
                        </button>
                    </div>
                </div>
            </div>

            {/* Detailed Medical Info */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <Info className="w-5 h-5 text-primary-600" />
                        Medical Details
                    </h3>
                    <div className="space-y-4">
                        <div>
                            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-1">Uses / Indication</h4>
                            <p className="text-slate-600 text-sm">{medicine.indication || 'General health support'}</p>
                        </div>
                        <div className="border-t border-slate-100 pt-4">
                            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-1">Active Ingredients</h4>
                            <p className="text-slate-600 text-sm">{medicine.composition || 'Standard composition'}</p>
                        </div>
                         <div className="border-t border-slate-100 pt-4">
                            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-1">Dosage</h4>
                            <p className="text-slate-600 text-sm">{medicine.dosage || 'As directed by physician'}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-rose-50 rounded-2xl border border-rose-100 p-8 shadow-sm">
                     <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-rose-800">
                        <AlertTriangle className="w-5 h-5" />
                        Safety Advice
                    </h3>
                    <div className="space-y-4">
                         <div>
                            <h4 className="text-sm font-bold text-rose-800 uppercase tracking-wider mb-1">Side Effects</h4>
                            <ul className="list-disc list-inside text-rose-700 text-sm">
                                {medicine.sideEffects && medicine.sideEffects.length > 0 ? (
                                    medicine.sideEffects.map((effect, i) => <li key={i}>{effect}</li>)
                                ) : (
                                    <li>Nausea</li>, <li>Dizziness</li> // Fallbacks/Mock if empty
                                )}
                            </ul>
                        </div>
                         <div className="border-t border-rose-200/50 pt-4">
                            <h4 className="text-sm font-bold text-rose-800 uppercase tracking-wider mb-1">Warnings</h4>
                            <p className="text-rose-700 text-sm">
                                {medicine.safetyWarnings && medicine.safetyWarnings.length > 0 
                                ? medicine.safetyWarnings.join('. ') 
                                : 'Keep out of reach of children. Consult a doctor if you are pregnant or breastfeeding.'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MedicineDetailsPage;
