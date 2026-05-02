import React from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const navigate = useNavigate();

  const handleSignIn = (e) => {
    e.preventDefault();
    navigate('/home'); 
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-black p-4 sm:p-8">
      <div className="flex flex-col md:flex-row w-full max-w-6xl bg-white rounded-lg overflow-hidden shadow-2xl min-h-[500px]">
        
        <div className="w-full md:w-1/2 bg-[#242424] p-8 md:p-16 flex flex-col justify-center text-white relative">
          <div className="relative z-10">
            <span className="bg-[#facc15] text-black font-black px-3 py-1 text-[10px] tracking-widest uppercase mb-6 inline-block">
              SIGNAL_SHIFRLANGAN
            </span>
            <h1 className="text-4xl md:text-6xl font-black italic uppercase leading-none mb-6">
              MANTIQIY <br />
              <span className="text-[#facc15]">GEYTLARNI</span> EGALLA.
            </h1>
            <p className="text-gray-300 text-sm md:text-base max-w-md leading-relaxed opacity-80">
              ELECTRIC BLUEPRINT yuqori kuchlanishli muhitiga xush kelibsiz. Raqamli arxitektura markaziga sayohatingiz shu yerdan davom etadi.
            </p>
          </div>
        </div>

        <div className="w-full md:w-1/2 bg-white p-8 md:p-12 flex flex-col justify-between relative">
          <div className="text-right text-[10px] text-gray-400 absolute top-4 right-6 font-mono"></div>
          
          <div className="my-auto">
            <div className="flex items-center gap-2 mb-8">
              <div className="bg-black text-[#facc15] p-1 border border-black">
                <div className="w-3 h-3 bg-[#facc15]"></div>
              </div>
              <span className="text-purple-600 font-bold text-[10px] tracking-widest uppercase italic">Autentifikatsiya Tuguni</span>
            </div>

            <h2 className="text-4xl font-black text-black leading-tight">Xush kelibsiz,</h2>
            <h2 className="text-4xl font-black text-purple-700 mb-2">Dasturchi</h2>
            <p className="text-gray-400 text-[10px] uppercase font-bold tracking-widest mb-10">Dasturchi sessiyasini ishga tushiring</p>

            <form onSubmit={handleSignIn} className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-black tracking-widest uppercase mb-1">Talaba ID / Email</label>
                <input 
                  type="email" 
                  placeholder=""
                  className="w-full border-[3px] border-black p-3 focus:outline-none font-mono text-sm placeholder-gray-300"
                  required
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-[10px] font-black text-black tracking-widest uppercase">Parol</label>
                  <button type="button" className="text-purple-600 font-bold text-[10px] uppercase hover:underline">Kalitni unutdingizmi?</button>
                </div>
                <input 
                  type="password" 
                  placeholder=""
                  className="w-full border-[3px] border-black p-3 focus:outline-none text-sm"
                  required
                />
              </div>

              <div className="flex items-center gap-2">
                <input type="checkbox" id="keep" className="w-4 h-4 accent-black" />
                <label htmlFor="keep" className="text-[10px] font-black text-black uppercase cursor-pointer">Sessiyani saqlab qolish</label>
              </div>

              <button 
                type="submit"
                className="w-full bg-[#dddddd] border-[3px] border-black p-4 text-black font-black uppercase text-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
              >
                KIRISH
              </button>
            </form>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center text-[10px] font-bold uppercase">
            <p className="text-gray-400">
              Profilingiz yo'qmi? <button onClick={() => navigate('/register')} className="text-purple-600 ml-1 hover:underline">RO'YXATDAN O'TISH</button>
            </p>
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-[#facc15]"></div>
              <div className="w-2 h-2 bg-purple-600"></div>
              <div className="w-2 h-2 bg-black"></div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;