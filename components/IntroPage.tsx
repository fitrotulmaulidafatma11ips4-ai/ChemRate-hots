
import React from 'react';

interface IntroPageProps {
  onBack: () => void;
  onHome: () => void;
  onNext: () => void;
}

const IntroPage: React.FC<IntroPageProps> = ({ onBack, onHome, onNext }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-6">
      <div className="max-w-4xl w-full border-[5px] border-black bg-black/40 backdrop-blur-xl p-10 md:p-14 rounded-[3rem] animate-in fade-in zoom-in duration-700 relative overflow-hidden shadow-[15px_15px_0px_#000]">
        
        {/* Comic Element Badge */}
        <div className="absolute top-0 right-0 bg-blue-600 text-white px-8 py-3 border-l-4 border-b-4 border-black font-black comic-font text-2xl -rotate-2 z-20 shadow-[4px_4px_0px_#000]">
          NEW ADVENTURE!
        </div>

        <div className="text-center mb-10 pt-6 relative z-10">
          <div className="inline-block px-4 py-1 bg-yellow-400 text-black border-2 border-black font-black uppercase tracking-widest mb-4 -rotate-1 shadow-[4px_4px_0px_#000]">
            Welcome Aboard
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight comic-font uppercase tracking-tight italic action-text">
            Selamat Datang Sobat Chemist! 👋⚗️
          </h2>
        </div>

        <div className="space-y-6 text-slate-200 leading-relaxed text-lg font-bold text-center md:text-left relative z-10">
          <div className="p-5 bg-white/5 backdrop-blur-sm border-2 border-white/20 rounded-2xl group hover:bg-white/10 transition-colors">
            <p>
              Selamat datang di <span className="font-black text-blue-400 italic">ChemRate</span>, 
              pusat komando kimia yang dirancang untuk membantumu menguasai 
              <span className="text-white underline decoration-yellow-400 decoration-4 underline-offset-4"> Laju Reaksi</span> 
              melalui simulasi misi berbasis HOTS! 📘✨
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-6">
             <div className="flex-1 p-6 bg-purple-900/40 backdrop-blur-sm border-4 border-black shadow-[6px_6px_0px_#000] rounded-2xl">
                <h4 className="game-font text-purple-400 mb-2 uppercase tracking-tighter">MISI UTAMA</h4>
                <p className="text-sm text-slate-300">Menyelesaikan 40 tantangan soal tingkat tinggi untuk mengasah intuisi kimia-mu.</p>
             </div>
             <div className="flex-1 p-6 bg-emerald-900/40 backdrop-blur-sm border-4 border-black shadow-[6px_6px_0px_#000] rounded-2xl">
                <h4 className="game-font text-emerald-400 mb-2 uppercase tracking-tighter">POWER UP</h4>
                <p className="text-sm text-slate-300">Gunakan kunci jawaban, pembahasan detail, dan encyclopedia pendukung jika terjebak.</p>
             </div>
          </div>

          <p className="text-center mt-8 italic text-blue-300 drop-shadow-sm">
            Yuk, siapkan fokus dan semangat belajarmu, lalu mulai eksplorasi soal-soal Laju Reaksi bersama ChemRate! ⚗️🔥
          </p>
        </div>

        <div className="flex flex-wrap justify-between items-center mt-12 w-full gap-5 relative z-10">
          <button
            onClick={onBack}
            className="flex-1 sm:flex-none px-10 py-4 bg-white text-black font-black border-4 border-black shadow-[6px_6px_0px_#000] impact-btn uppercase tracking-widest text-sm"
          >
            Kembali
          </button>
          <button
            onClick={onHome}
            className="flex-1 sm:flex-none px-10 py-4 bg-yellow-400 text-black font-black border-4 border-black shadow-[6px_6px_0px_#000] impact-btn uppercase tracking-widest text-sm"
          >
            Home
          </button>
          <button
            onClick={onNext}
            className="flex-1 sm:flex-none px-14 py-4 bg-blue-600 text-white font-black border-4 border-black shadow-[8px_8px_0px_#000] impact-btn uppercase tracking-widest text-sm animate-pulse-glow"
          >
            Lanjut! 🚀
          </button>
        </div>

        {/* Subtle inner glow for depth */}
        <div className="absolute inset-0 border-[1px] border-white/10 rounded-[3rem] pointer-events-none"></div>
      </div>
    </div>
  );
};

export default IntroPage;
