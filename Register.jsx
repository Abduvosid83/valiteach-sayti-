import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';

function Register() {
    const navigate = useNavigate();
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: ''
    });

    const isFormValid = formData.fullName && formData.email && formData.phone;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isFormValid) {
            setShowModal(true);
        }
    };

    const handleCloseModal = () => {
        setShowModal(false);
        navigate('/home');
    };

    return (
        <div className='relative flex items-center justify-center w-full min-h-screen bg-[#0f0c13] bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-[#1d1132] via-[#0f0c13] to-[#0a0a0c] p-5 overflow-hidden'>
            
            <div className={`w-full max-w-[500px] bg-black rounded-[32px] p-10 border border-white/5 shadow-2xl transition-all ${showModal ? 'blur-sm scale-95 opacity-50' : ''}`}>
                <h1 className="text-4xl md:text-5xl font-bold flex items-center justify-center tracking-tight">
                    <span className="text-white">Join the</span>
                    <span className="ml-3 bg-gradient-to-r from-[#22d3ee] via-[#3b82f6] to-[#a855f7] bg-clip-text text-transparent">
                        NEXUS.
                    </span>
                </h1>
                <p className='text-base text-slate-400 text-center mb-10 max-w-[400px] mx-auto leading-relaxed'>Kelajakdagi karerangizning yuqori texnologiyali boshqaruv markaziga qadam qo'ying</p>

                <form onSubmit={handleSubmit} className="flex flex-col space-y-6">
                    <div className="flex flex-col space-y-2.5 ">
                        <label className="text-[#a855f7] text-[11px] font-black tracking-[0.15em] uppercase ml-1">To'liq ism</label>
                        <input
                            type="text"
                            value={formData.fullName}
                            onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                            placeholder="Johnathan Doe"
                            className="bg-black border border-gray-800/50 text-gray-400 p-4 rounded-xl w-full focus:outline-none focus:border-[#a855f7] placeholder:text-gray-700 transition-all"
                        />
                    </div>

                    <div className="flex flex-col space-y-2.5">
                        <label className="text-[#a855f7] text-[11px] font-black tracking-[0.15em] uppercase ml-1">E-pochta manzili</label>
                        <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            placeholder="nexus@valiteach.edu"
                            className="bg-black border border-gray-800/50 text-gray-400 p-4 rounded-xl w-full focus:outline-none focus:border-[#a855f7] placeholder:text-gray-700 transition-all"
                        />
                    </div>

                    <div className="flex flex-row space-x-4">
                        <div className="flex flex-col space-y-2.5 w-[110px]">
                            <label className="text-[#a855f7] text-[11px] font-black tracking-[0.15em] uppercase ml-1">Kod</label>
                            <input type="text" defaultValue="+998" className="bg-black border border-gray-800/50 text-gray-400 p-4 rounded-xl w-full text-center focus:outline-none focus:border-[#a855f7]"/>
                        </div>
                        <div className="flex flex-col space-y-2.5 flex-1">
                            <label className="text-[#a855f7] text-[11px] font-black tracking-[0.15em] uppercase ml-1">Telfon Nomer</label>
                            <input
                                type="text"
                                value={formData.phone}
                                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                placeholder="90 123-45-67"
                                className="bg-black border border-gray-800/50 text-gray-400 p-4 rounded-xl w-full focus:outline-none focus:border-[#a855f7] placeholder:text-gray-700"
                            />
                        </div>
                    </div>

                    <button 
                        type="submit"
                        disabled={!isFormValid}
                        className={`w-full font-bold py-4 px-10 rounded-2xl transition-all uppercase tracking-wider mt-4 ${
                            isFormValid ? 'bg-gradient-to-r from-[#4ef7ff] to-[#00d1ff] text-[#003d4d] shadow-[0_0_20px_rgba(0,209,255,0.4)]' : 'bg-gray-800 text-gray-500 cursor-not-allowed opacity-50'
                        }`}
                    >
                        Hisob yaratish
                    </button>

                    <div className='flex mx-auto gap-2 pt-4'>
                        <h4 className='text-slate-400 text-sm'>Hisobingiz bormi?</h4>
                        <Link to="/" className='text-sm text-sky-500 hover:underline'>Tizimga kirish</Link>
                    </div>
                </form>
            </div>

            {/* NEXUS MODAL */}
            {showModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-md"></div>
                    <div className="relative w-full max-w-sm bg-[#16131c] border border-white/10 rounded-[40px] p-8 shadow-[0_0_50px_rgba(168,85,247,0.2)] text-center animate-in fade-in zoom-in duration-300">
                        <div className="w-20 h-20 bg-gradient-to-tr from-[#22d3ee] to-[#a855f7] rounded-full mx-auto mb-6 flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.3)]">
                            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7"></path>
                            </svg>
                        </div>
                        <h2 className="text-3xl font-black text-white mb-2 uppercase italic tracking-tighter">MUVAFFAQIYAT</h2>
                        <p className="text-slate-400 mb-8 font-medium">Akkount muvaffaqiyatli ochildi!</p>
                        <button 
                            onClick={handleCloseModal}
                            className="w-full bg-white text-black font-black py-4 rounded-2xl hover:bg-cyan-400 transition-colors uppercase tracking-widest"
                        >
                            DASHBOARDGA O'TISH
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Register;