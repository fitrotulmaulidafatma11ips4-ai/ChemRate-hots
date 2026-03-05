
import React, { useState } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ChapterMapProps {
  onBack: () => void;
  onHome: () => void;
  onNext: () => void;
}

const definitions: Record<string, string> = {
  "LAJU REAKSI": "Perubahan konsentrasi reaktan atau produk terhadap waktu. Didefinisikan sebagai laju pengurangan reaktan atau penambahan produk per satuan waktu.",
  "Konsep Laju Reaksi": "Pemahaman dasar mengenai bagaimana kecepatan suatu reaksi kimia diukur dan dinyatakan secara kuantitatif.",
  "Pengertian Laju Reaksi": "Besarnya perubahan perubahan konsentrasi per satuan waktu (Δ[C]/Δt). Menurut Raymond Chang, laju reaksi adalah perubahan konsentrasi reaktan atau produk terhadap waktu.",
  "Hukum Laju Reaksi": "Persamaan yang menyatakan hubungan antara laju reaksi dengan konstanta laju dan konsentrasi reaktan.",
  "Persamaan Laju Reaksi": "Hubungan antara laju reaksi dengan konstanta laju dan konsentrasi reaktan yang dipangkatkan dengan orde reaksinya.",
  "Konstanta Laju Reaksi": "Tetapan perbandingan antara laju reaksi dan hasil kali konsentrasi reaktan.",
  "Orde Reaksi 0": "Laju reaksi tidak bergantung pada konsentrasi reaktan.",
  "Orde Reaksi 1": "Laju reaksi berbanding lurus dengan konsentrasi reaktan.",
  "Orde Reaksi 2": "Laju reaksi berbanding lurus dengan kuadrat konsentrasi reaktan.",
  "Grafik Orde": "Visualisasi matematis yang menunjukkan karakteristik masing-masing orde reaksi.",
  "Teori Tumbukan": "Model yang menjelaskan bahwa reaksi kimia terjadi karena adanya tumbukan antar partikel yang efektif.",
  "Tumbukan Efektif": "Tumbukan yang memiliki energi cukup dan orientasi yang tepat untuk menghasilkan reaksi.",
  "Energi Aktivasi": "Energi minimum yang diperlukan agar molekul dapat bereaksi saat bertumbukan.",
  "Faktor Yang Mempengaruhi Laju Reaksi": "Berbagai kondisi yang dapat mempercepat atau memperlambat jalannya reaksi kimia.",
  "Konsentrasi": "Semakin besar konsentrasi, semakin banyak partikel, sehingga peluang tumbukan efektif semakin besar.",
  "Suhu": "Peningkatan suhu meningkatkan energi kinetik rata-rata partikel, memperbanyak jumlah tumbukan efektif.",
  "Luas Permukaan": "Semakin luas permukaan bidang sentuh zat padat, semakin banyak peluang partikel untuk bertumbukan.",
  "Katalis": "Zat yang mempercepat laju reaksi dengan cara menurunkan energi aktivasi.",
  "Katalis Homogen": "Katalis yang memiliki fase yang sama dengan reaktan (misal: gas dengan gas).",
  "Katalis Heterogen": "Katalis yang memiliki fase berbeda dengan reaktan (misal: padat dengan cair)."
};

const ChapterMap: React.FC<ChapterMapProps> = ({ onBack, onHome, onNext }) => {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  const Node = ({ label, className = "", tall = false }: { label: string, className?: string, tall?: boolean }) => (
    <button
      onClick={(e) => {
        e.stopPropagation();
        setSelectedNode(label);
      }}
      className={cn(
        "bg-white border-[3px] border-black text-black font-black rounded-lg shadow-[3px_3px_0px_#000] transition-all duration-200 flex items-center justify-center text-center leading-tight hover:bg-slate-50 active:scale-95 hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[6px_6px_0px_#000]",
        tall ? 'h-36 w-24 px-2' : 'px-3 py-2 min-w-[120px] text-[10px] md:text-[11px]',
        selectedNode === label ? 'ring-3 ring-yellow-400 border-yellow-500 scale-105 z-30' : 'z-10',
        className
      )}
    >
      {label}
    </button>
  );

  const LineV = ({ h = "h-6", color = "bg-white/40" }) => <div className={`w-[2px] ${h} ${color} flex-shrink-0 mx-auto shadow-[1px_0_2px_rgba(0,0,0,0.3)]`} />;
  const LineH = ({ w = "w-full", color = "bg-white/40" }) => <div className={`h-[2px] ${w} ${color} shadow-[0_1px_2px_rgba(0,0,0,0.3)]`} />;

  return (
    <div className="min-h-screen py-6 flex flex-col items-center select-none bg-transparent" onClick={() => setSelectedNode(null)}>
      
      {/* Background Vignette */}
      <div className="fixed inset-0 bg-black/20 pointer-events-none -z-10"></div>

      {/* Top Header Label - Smaller */}
      <div className="mb-6 text-center animate-comic-pop">
        <div className="bg-blue-600 border-[3px] border-black px-8 py-3 shadow-[8px_8px_0px_#000] inline-block mb-2 -rotate-1">
            <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-widest italic comic-font action-text">
              CHAPTER MAP
            </h2>
        </div>
        <div>
          <p className="text-yellow-400 text-[10px] font-black uppercase tracking-[0.2em] drop-shadow-md bg-black/40 px-4 py-1 rounded-full inline-block">
            Peta Intelijen Materi 🕵️‍♂️
          </p>
        </div>
      </div>

      {/* Scrollable Container - Adjusted for viewability */}
      <div className="w-full overflow-x-auto overflow-y-visible pb-40 custom-scrollbar">
        <div className="flex flex-col items-center min-w-[1000px] pt-4 px-10">
          
          {/* Level 0: Root */}
          <div className="flex flex-col items-center">
            <Node label="LAJU REAKSI" className="text-xl px-12 py-6 border-[4px] !bg-yellow-400 italic comic-font" />
            <LineV h="h-12" color="bg-yellow-400/60" />
          </div>

          {/* Reverted Horizontal Connector (Previous Version) */}
          <div className="w-[85%] flex flex-col items-center">
            <LineH w="w-full" color="bg-white/60" />
            <div className="flex justify-between w-full">
              <LineV h="h-10" color="bg-white/60" />
              <LineV h="h-10" color="bg-white/60" />
              <LineV h="h-10" color="bg-white/60" />
            </div>
          </div>

          {/* Level 1: Three Pillars Content */}
          <div className="w-full flex justify-between items-start gap-4 px-2">
            
            {/* COLUMN 1: Konsep Laju Reaksi */}
            <div className="flex-1 flex flex-col items-center">
              <Node label="Konsep Laju Reaksi" className="text-sm px-6 py-3 bg-emerald-400" />
              <LineV h="h-8" color="bg-emerald-400/40" />
              
              <div className="w-[90%] flex flex-col items-center">
                <LineH w="w-full" color="bg-emerald-400/40" />
                <div className="flex justify-between w-full">
                  <LineV h="h-8" color="bg-emerald-400/40" />
                  <LineV h="h-8" color="bg-emerald-400/40" />
                  <LineV h="h-8" color="bg-emerald-400/40" />
                </div>
              </div>

              <div className="flex justify-between w-full items-start gap-2">
                <div className="flex flex-col items-center">
                  <Node label="Pengertian Laju Reaksi" tall={true} className="border-emerald-700" />
                </div>
                <div className="flex flex-col items-center">
                  <Node label="Hukum Laju Reaksi" className="border-emerald-700" />
                  <div className="flex items-start">
                    <div className="w-[2px] h-24 bg-emerald-400/40"></div>
                    <div className="flex flex-col gap-3 pt-4">
                      <div className="flex items-center">
                        <div className="w-4 h-[2px] bg-emerald-400/40"></div>
                        <Node label="Persamaan Laju Reaksi" className="min-w-[130px]" />
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-[2px] bg-emerald-400/40"></div>
                        <Node label="Konstanta Laju Reaksi" className="min-w-[130px]" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-center">
                  <Node label="Hukum Laju Reaksi" className="border-emerald-700" />
                  <div className="flex items-start">
                    <div className="w-[2px] h-40 bg-emerald-400/40"></div>
                    <div className="flex flex-col gap-2 pt-4">
                      <div className="flex items-center">
                        <div className="w-4 h-[2px] bg-emerald-400/40"></div>
                        <Node label="Orde Reaksi 0" className="min-w-[110px]" />
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-[2px] bg-emerald-400/40"></div>
                        <Node label="Orde Reaksi 1" className="min-w-[110px]" />
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-[2px] bg-emerald-400/40"></div>
                        <Node label="Orde Reaksi 2" className="min-w-[110px]" />
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-[2px] bg-emerald-400/40"></div>
                        <Node label="Grafik Orde" className="min-w-[110px]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* COLUMN 2: Teori Tumbukan */}
            <div className="flex-[0.6] flex flex-col items-center">
              <Node label="Teori Tumbukan" className="text-sm px-6 py-3 bg-purple-500 text-white" />
              <LineV h="h-8" color="bg-purple-500/40" />
              <div className="w-[70%] flex flex-col items-center">
                <LineH w="w-full" color="bg-purple-500/40" />
                <div className="flex justify-between w-full">
                  <LineV h="h-8" color="bg-purple-500/40" />
                  <LineV h="h-8" color="bg-purple-500/40" />
                </div>
              </div>
              <div className="flex gap-4">
                <Node label="Tumbukan Efektif" className="bg-purple-50 border-purple-700 min-w-[110px]" />
                <Node label="Energi Aktivasi" className="bg-purple-50 border-purple-700 min-w-[110px]" />
              </div>
            </div>

            {/* COLUMN 3: Faktor Yang Mempengaruhi Laju Reaksi */}
            <div className="flex-1 flex flex-col items-center">
              <Node label="Faktor Yang Mempengaruhi Laju Reaksi" className="text-sm px-6 py-3 bg-orange-500 text-white" />
              <LineV h="h-8" color="bg-orange-500/40" />
              
              <div className="w-[90%] flex flex-col items-center">
                <LineH w="w-full" color="bg-orange-500/40" />
                <div className="flex justify-between w-full">
                  <LineV h="h-8" color="bg-orange-500/40" />
                  <LineV h="h-8" color="bg-orange-500/40" />
                  <LineV h="h-8" color="bg-orange-500/40" />
                  <LineV h="h-8" color="bg-orange-500/40" />
                </div>
              </div>

              <div className="flex justify-between w-full items-start gap-2">
                <Node label="Konsentrasi" tall={true} className="border-orange-700" />
                <Node label="Suhu" tall={true} className="border-orange-700" />
                <Node label="Luas Permukaan" tall={true} className="border-orange-700" />
                <div className="flex flex-col items-center">
                  <Node label="Katalis" className="border-orange-700" />
                  <div className="flex items-start">
                    <div className="w-[2px] h-24 bg-orange-500/40"></div>
                    <div className="flex flex-col gap-3 pt-4">
                      <div className="flex items-center">
                        <div className="w-4 h-[2px] bg-orange-500/40"></div>
                        <Node label="Katalis Homogen" className="min-w-[130px]" />
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-[2px] bg-orange-500/40"></div>
                        <Node label="Katalis Heterogen" className="min-w-[130px]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Popup Definition Panel */}
      {selectedNode && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-[90%] max-w-xl animate-comic-pop z-[100]">
          <div className="bg-white p-6 rounded-[2rem] border-[6px] border-black shadow-[15px_15px_0px_rgba(0,0,0,0.8)] relative">
            <button 
              onClick={(e) => { e.stopPropagation(); setSelectedNode(null); }}
              className="absolute -top-5 -right-5 bg-red-600 text-white border-[4px] border-black w-12 h-12 flex items-center justify-center font-black text-xl hover:scale-110 transition-transform shadow-[4px_4px_0px_#000] rotate-12"
            >
              ✕
            </button>
            <h3 className="text-xl font-black text-blue-600 mb-4 uppercase tracking-tighter flex items-center gap-2 comic-font italic">
              <div className="w-3 h-6 bg-yellow-400 border-2 border-black -rotate-12"></div>
              {selectedNode}
            </h3>
            <div className="bg-slate-50 border-[2px] border-black p-4 rounded-xl italic text-slate-900 text-base leading-relaxed font-bold">
              "{definitions[selectedNode] || "Data intelijen sedang dienkripsi..."}"
            </div>
          </div>
        </div>
      )}

      {/* Navigation Buttons - Smaller and stickier */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent z-40 pointer-events-none">
        <div className="max-w-4xl mx-auto flex justify-between items-center pointer-events-auto">
          <button onClick={onBack} className="bg-white text-black px-6 py-3 rounded-xl font-black border-[3px] border-black shadow-[4px_4px_0px_#000] impact-btn uppercase text-xs tracking-widest italic">
            ← KEMBALI
          </button>
          <button onClick={onHome} className="bg-yellow-400 text-black px-6 py-3 rounded-xl font-black border-[3px] border-black shadow-[4px_4px_0px_#000] impact-btn uppercase text-xs tracking-widest italic">
            MENU UTAMA
          </button>
          <button onClick={onNext} className="bg-blue-600 text-white px-8 py-3 rounded-xl font-black border-[3px] border-black shadow-[6px_6px_0px_#000] impact-btn uppercase text-xs tracking-widest italic animate-pulse-glow">
            LANJUT KUIS! 🚀
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChapterMap;
