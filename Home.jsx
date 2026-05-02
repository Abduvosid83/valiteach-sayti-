import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const scrollToCourses = () => {
    const section = document.getElementById('courses-section');
    section?.scrollIntoView({ behavior: 'smooth' });
  };

  const showDetails = (courseName) => {
    alert(`${courseName} kursi bo'yicha to'liq ma'lumot tez orada yuklanadi!`);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-black overflow-x-hidden">
      <nav className="flex items-center justify-between px-4 md:px-6 py-4 border-b-4 border-black bg-white sticky top-0 z-50 w-full">
        <div className="text-xl md:text-2xl font-[1000] italic tracking-tighter shrink-0">
          VALITEACH
        </div>
        <div className="hidden md:flex space-x-6 font-black uppercase text-sm">
          <button onClick={scrollToCourses} className="border-b-4 border-yellow-400 cursor-pointer">Kurslar</button>
          <a href="#" className="hover:opacity-60 transition-opacity">Bootcamplar</a>
          <a href="#" className="hover:opacity-60 transition-opacity">Narxlash</a>
        </div>
        <button 
          onClick={() => navigate('/register')}
          className="bg-yellow-400 border-[3px] border-black px-4 py-2 font-black uppercase text-[10px] md:text-sm shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
        >
          Bepul sinov
        </button>
      </nav>

      <section className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-24 flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden">
        <div className="w-full md:flex-1 space-y-6 md:space-y-8">
          <span className="bg-purple-600 text-white px-3 py-1 text-[10px] md:text-xs font-black uppercase border-2 border-black inline-block">
            Karyerangizni yuqori darajaga ko'taring
          </span>
          <h1 className="text-5xl md:text-8xl font-[1000] leading-[0.9] tracking-tighter uppercase max-w-full">
            Bugun <br />
            <span className="bg-yellow-400 px-3 border-4 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] inline-block my-2 max-w-full">Kelajakni</span>
            <br />kodlash.
          </h1>
          <p className="text-lg md:text-xl font-bold text-gray-800 max-w-md">
            Mantiqingizni professional darajadagi raqamli signallarga aylantirish uchun yuqori kuchlanishli IT loyihasi.
          </p>
          <div className="flex flex-wrap gap-4 md:gap-6">
            <button
              onClick={scrollToCourses}
              className="bg-yellow-400 border-4 border-black px-6 md:px-10 py-3 md:py-4 font-black uppercase text-lg md:text-xl shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
            >
              Kurslarni ko'rib chiqish
            </button>
            <button className="bg-white border-4 border-black px-6 md:px-10 py-3 md:py-4 font-black uppercase text-lg md:text-xl shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all">
              O'quv rejasi ↓
            </button>
          </div>
        </div>
      </section>

      <section id="courses-section" className="bg-slate-400 py-16 md:py-24 px-4 md:px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 md:mb-20">
            <h2 className="text-white text-4xl md:text-7xl font-black uppercase tracking-tighter italic leading-none">
              Trekingizni <span>tanlang</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
            {[
              { id: '01', title: 'Veb-dastur mahorati', desc: 'React, Node va ilg\'or naqshlar bilan to\'liq stekli muhandislik.', color: 'bg-yellow-400', progress: 'w-[94%]' },
              { id: '02', title: 'Ma\'lumotlar fani', desc: 'Python, Machine Learning va Big Data vizualizatsiyasi.', color: 'bg-purple-600', progress: 'w-[89%]' },
              { id: '03', title: 'UI/UX Signal', desc: 'Vizual estetika va foydalanuvchi psixologiyasini o\'zlashtirish.', color: 'bg-cyan-400', progress: 'w-[97%]' }
            ].map((course) => (
              <div key={course.id} className="bg-white border-4 border-black p-6 md:p-8 w-full box-border overflow-hidden">
                <div className={`w-10 h-10 md:w-12 md:h-12 ${course.color} ${course.id === '02' ? 'text-white' : ''} border-4 border-black flex items-center justify-center font-black mb-6 italic`}>
                  {course.id}
                </div>
                <h3 className="text-2xl md:text-3xl font-black uppercase mb-4 tracking-tighter">{course.title}</h3>
                <p className="font-bold text-sm md:text-base text-gray-600 mb-8">{course.desc}</p>
                <div className="h-2 w-full bg-gray-200 border-2 border-black mb-8 overflow-hidden">
                  <div className={`h-full ${course.color} ${course.progress} border-r-2 border-black`}></div>
                </div>
                <button
                  onClick={() => showDetails(course.title)}
                  className="w-full bg-black text-white py-3 font-black uppercase hover:bg-opacity-80 transition-colors"
                >
                  Tafsilotlar
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 md:px-6 py-16 md:py-24 overflow-hidden">
        <div className="bg-[#5d6414] border-4 border-black p-6 md:p-12 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] md:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] w-full box-border">
          <p className="text-white text-xl md:text-4xl font-medium leading-tight mb-8">
            "TECH_SIGNAL miyamni butunlay qayta formatladi. 12 hafta ichida oddiy HTML kodlashdan to to'liq korporativ ilovalar yaratish darajasiga chiqdim. Mentorlar shunchaki dars berishmaydi, ular yo'l ko'rsatishadi."
          </p>
          <div>
            <h4 className="text-yellow-400 font-black text-lg md:text-xl uppercase italic">Abduvosid Raximov</h4>
            <p className="text-gray-300 font-bold text-[10px] md:text-xs uppercase tracking-widest">VALITEACH HUB DA O'RTA DARAJALI DASTURCHI</p>
          </div>
        </div>
      </section>

      <div className='text-center font-bold flex flex-col gap-4 mx-auto justify-center mb-6 text-slate-500 '>
        <h1>Ijtimoiy tarmoqlarimiz:</h1>
        <div className="flex gap-4 justify-center">
          <a href="http://www.instagram.com/vali_teach_kokand/">VALITEACH_TEACH_KOKAND</a>
          <a href="https://www.instagram.com/valiteach.uz/">VALITEACH.UZ</a>
          <a href="https://www.instagram.com/7.raxximov/">SHAXSIY ACCOUNT</a>
        </div>
      </div>
    </div>
  );
};

export default Home;