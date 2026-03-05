
import React from 'react';
import { View } from '../types';

interface DashboardProps {
  onNavigate: (view: View) => void;
  onStartQuiz: () => void;
  onBack: () => void;
  onHome: () => void;
  onNext: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate, onStartQuiz, onBack, onHome, onNext }) => {
  const features = [
    { title: 'PETUNJUK', view: View.GUIDE, color: 'bg-emerald-400', icon: '📖', desc: 'Cara Penggunaan' },
    { title: 'CHAPTER MAP', view: View.CHAPTER_MAP, color: 'bg-blue-400', icon: '🗺️', desc: 'Strategi Visual' },
    { title: 'MISI HOTS', action: onStartQuiz, color: 'bg-red-500', icon: '🔥', desc: 'Uji Kemampuan', textWhite: true },
    { title: 'SKOR AKHIR', view: View.RESULT, color: 'bg-orange-400', icon: '🏆', desc: 'Cek Peringkat' },
    { title: 'GLOSARIUM', view: View.GLOSSARY, color: 'bg-indigo-400', icon: '🔤', desc: 'Kamus Kimia' },
    { title: 'DEVELOPER', view: View.PROFILE, color: 'bg-pink-400', icon: '👤', desc: 'Profil Pengembang' },
  ];

  return (
    <div className="py-8">
      <header className="text-center mb-16 relative">
        <h1 className="text-6xl md:text-8xl font-black comic-font uppercase text-white action-text italic tracking-tighter">
          Dashboard
        </h1>
        <div className="bg-yellow-400 text-black px-6 py-1 inline-block mt-4 border-4 border-black font-black uppercase text-xs tracking-[0.2em] -rotate-2 shadow-[4px_4px_0px_#000]">
          PILIH AREA BELAJARMU!
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {features.map((f, i) => (
          <button
            key={i}
            onClick={() => f.action ? f.action() : onNavigate(f.view as View)}
            className={`${f.color} ${f.textWhite ? 'text-white' : 'text-black'} p-10 rounded-[2.5rem] border-[5px] border-black shadow-[10px_10px_0px_#000] impact-btn group relative overflow-hidden flex flex-col items-center text-center`}
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-black/10 rounded-bl-full -mr-8 -mt-8 group-hover:scale-150 transition-transform"></div>
            
            <span className="text-7xl mb-6 group-hover:scale-125 group-hover:rotate-12 transition-transform drop-shadow-[4px_4px_0px_rgba(0,0,0,0.3)]">
              {f.icon}
            </span>
            <span className="text-2xl font-black game-font uppercase tracking-tight mb-2">{f.title}</span>
            <span className="text-[10px] font-bold uppercase opacity-70 tracking-widest">{f.desc}</span>
            
            <div className="mt-8 bg-black/20 px-6 py-2 rounded-full text-xs font-black group-hover:bg-white group-hover:text-black transition-all">
              SELECT MISSION →
            </div>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap justify-between items-center mt-24 gap-6 bg-white/10 backdrop-blur-md p-8 rounded-[2rem] border-4 border-black">
        <button onClick={onBack} className="bg-white text-black px-12 py-5 border-4 border-black font-black uppercase text-sm shadow-[6px_6px_0px_#000] impact-btn">
          Kembali
        </button>
        <button onClick={onHome} className="bg-yellow-400 text-black px-12 py-5 border-4 border-black font-black uppercase text-sm shadow-[6px_6px_0px_#000] impact-btn">
          Lobi Utama
        </button>
        <button onClick={onNext} className="bg-blue-600 text-white px-16 py-5 border-4 border-black font-black uppercase text-sm shadow-[10px_10px_0px_#000] impact-btn">
          Mulai Belajar! 🚀
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
