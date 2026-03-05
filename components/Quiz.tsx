
import React, { useState } from 'react';
import { Question } from '../types';

interface QuizProps {
  question: Question;
  selectedAnswer?: string;
  onAnswer: (id: number, key: string) => void;
  onNext: () => void;
  onBack: () => void;
  onHome: () => void;
  isLast: boolean;
}

const Quiz: React.FC<QuizProps> = ({ question, selectedAnswer, onAnswer, onNext, onBack, onHome, isLast }) => {
  const [showExplanation, setShowExplanation] = useState(false);
  const [showMaterial, setShowMaterial] = useState(false);
  const [showKey, setShowKey] = useState(false);

  const progressPercentage = (question.id / 40) * 100;
  const hasAnswered = !!selectedAnswer;

  const handleNext = () => {
    if (!selectedAnswer) return;
    setShowExplanation(false);
    setShowMaterial(false);
    setShowKey(false);
    onNext();
  };

  const renderQuestionText = (text: string) => {
    const lines = text.split('\n');
    const elements: React.ReactNode[] = [];
    let currentTable: string[][] = [];

    const flushTable = () => {
      if (currentTable.length > 0) {
        const filteredTable = currentTable.filter(row => !row.every(cell => cell.includes('---')));
        
        elements.push(
          <div key={`table-${elements.length}`} className="my-6 overflow-x-auto">
            <table className="w-full border-collapse border-4 border-black bg-black/40 text-sm md:text-base">
              <thead>
                <tr className="bg-blue-600 border-b-4 border-black">
                  {filteredTable[0].map((cell, i) => (
                    <th key={i} className="p-3 border-r-4 border-black font-black italic tracking-tighter text-white">
                      {cell.trim()}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="font-bold">
                {filteredTable.slice(1).map((row, rowIndex) => (
                  <tr key={rowIndex} className="border-b-2 border-black/30 hover:bg-white/5 transition-colors">
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex} className="p-3 border-r-2 border-black/30 text-center text-slate-200">
                        {cell.trim()}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        currentTable = [];
      }
    };

    lines.forEach((line, idx) => {
      const trimmedLine = line.trim();
      if (trimmedLine.match(/\.(jpeg|jpg|gif|png|PNG|JPG|JPEG)(\?.*)?$/) && trimmedLine.startsWith('http')) {
        flushTable();
        elements.push(
          <div key={`img-${idx}`} className="my-8 flex justify-center w-full">
            <div className="relative group">
              <div className="absolute -inset-4 bg-blue-600 rounded-[2rem] blur-xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <img 
                src={trimmedLine} 
                alt="Chemistry Diagram" 
                className="relative border-4 border-black rounded-[2rem] shadow-[10px_10px_0px_#000] bg-white p-6 max-h-[300px] w-auto object-contain"
              />
            </div>
          </div>
        );
      } else if (line.includes('|')) {
        const cleanRow = line.split('|').map(c => c.trim()).filter((c, i, arr) => {
           if (i === 0 && c === '') return false;
           if (i === arr.length - 1 && c === '') return false;
           return true;
        });
        if (cleanRow.length > 0) currentTable.push(cleanRow);
      } else {
        flushTable();
        if (line.trim() !== '') {
          elements.push(
            <div key={idx} className="mb-2 whitespace-pre-wrap leading-relaxed">
              {line}
            </div>
          );
        } else {
          elements.push(<div key={idx} className="h-2"></div>);
        }
      }
    });

    flushTable();
    return elements;
  };

  const getHelperBtnClass = (activeColor: string) => {
    const base = "flex-1 min-w-[150px] py-4 border-4 border-black text-white font-black uppercase text-[10px] md:text-xs transition-all flex items-center justify-center gap-2 ";
    if (!hasAnswered) {
      return base + "bg-slate-800 text-slate-500 opacity-60 cursor-not-allowed grayscale shadow-none";
    }
    return base + activeColor + " shadow-[6px_6px_0px_#000] impact-btn active:translate-x-1 active:translate-y-1 active:shadow-none";
  };

  return (
    <div className="max-w-5xl mx-auto py-6">
      <div className="mb-10 bg-black/50 backdrop-blur-xl border-4 border-black p-6 rounded-3xl shadow-[8px_8px_0px_#000] flex flex-col md:flex-row md:items-center gap-6">
        <div className="flex-shrink-0 flex items-center gap-4">
          <div className="w-16 h-16 bg-blue-600 border-4 border-black rounded-2xl flex items-center justify-center font-black text-2xl text-white shadow-[4px_4px_0px_#000]">
            {question.id}
          </div>
          <div>
            <div className="game-font text-xs uppercase text-blue-400">Current Objective</div>
            <div className="font-black text-xl uppercase tracking-tighter text-white">Mission {question.id} / 40</div>
          </div>
        </div>
        
        <div className="flex-grow">
          <div className="flex justify-between items-center mb-2 text-[10px] font-black uppercase text-slate-300">
            <span>Energy Bar</span>
            <span>{Math.round(progressPercentage)}% Complete</span>
          </div>
          <div className="health-bar-container">
            <div className="health-bar-fill" style={{ width: `${progressPercentage}%` }}></div>
          </div>
        </div>
      </div>

      <div className="relative border-[5px] border-black bg-black/40 backdrop-blur-xl rounded-[3rem] overflow-hidden shadow-[15px_15px_0px_#000]">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-blue-500 to-transparent animate-pulse"></div>

        <div className="p-10 md:p-16 relative z-10">
          <div className="mb-12">
             <div className="inline-block px-4 py-1 bg-yellow-400 text-black border-2 border-black font-black text-xs uppercase mb-6 -rotate-1 shadow-[4px_4px_0px_#000]">
               MISI TERDETEKSI!
             </div>
             <div className="text-2xl md:text-3xl lg:text-4xl text-white font-black leading-tight tracking-tight italic">
              {renderQuestionText(question.text)}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {question.options.map((opt) => {
              const isSelected = selectedAnswer === opt.key;
              const isCorrect = opt.key === question.correctAnswer;
              
              let buttonStyles = "border-black bg-white/5 backdrop-blur-sm hover:bg-white/10 shadow-[4px_4px_0px_#000]";
              let badgeStyles = "bg-slate-100 text-black";
              let textStyles = "text-slate-200";

              if (hasAnswered) {
                if (isCorrect) {
                  buttonStyles = "border-emerald-500 bg-emerald-900/40 shadow-[6px_6px_0px_rgba(16,185,129,0.5)] -translate-y-1";
                  badgeStyles = "bg-emerald-500 text-white rotate-12";
                  textStyles = "text-emerald-300";
                } else if (isSelected && !isCorrect) {
                  buttonStyles = "border-red-500 bg-red-900/40 shadow-[6px_6px_0px_rgba(239,68,68,0.5)] -translate-y-1";
                  badgeStyles = "bg-red-500 text-white -rotate-12";
                  textStyles = "text-red-300";
                } else {
                  buttonStyles = "border-black bg-black/20 opacity-40 shadow-none";
                  badgeStyles = "bg-slate-700 text-slate-400";
                  textStyles = "text-slate-500";
                }
              }

              return (
                <button
                  key={opt.key}
                  disabled={hasAnswered}
                  onClick={() => onAnswer(question.id, opt.key)}
                  className={`w-full text-left p-6 border-4 transition-all duration-150 flex items-center gap-6 group rounded-2xl ${buttonStyles}`}
                >
                  <span className={`w-14 h-14 border-4 border-black flex items-center justify-center font-black text-2xl rounded-xl transition-all ${badgeStyles}`}>
                    {opt.key}
                  </span>
                  <span className={`text-xl font-bold tracking-tight ${textStyles}`}>
                    {opt.text}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-16 pt-8 border-t-2 border-white/10">
            {!hasAnswered && (
              <div className="mb-4 text-center">
                <span className="text-[10px] font-black uppercase text-yellow-400 animate-pulse bg-black/50 px-4 py-1 rounded-full border border-yellow-400/30">
                  ⚠️ PILIHAN JAWABAN TERKUNCI • JAWAB TERLEBIH DAHULU UNTUK MEMBUKA INTEL
                </span>
              </div>
            )}
            <div className="flex flex-wrap gap-4 md:gap-6">
              <button 
                disabled={!hasAnswered}
                onClick={() => setShowExplanation(!showExplanation)}
                className={getHelperBtnClass("bg-emerald-500")}
              >
                {!hasAnswered ? '🔒' : '📜'} INTEL / STRATEGI
              </button>
              <button 
                disabled={!hasAnswered}
                onClick={() => setShowMaterial(!showMaterial)}
                className={getHelperBtnClass("bg-purple-600")}
              >
                {!hasAnswered ? '🔒' : '🧪'} ENCYCLOPEDIA
              </button>
              <button 
                disabled={!hasAnswered}
                onClick={() => setShowKey(!showKey)}
                className={getHelperBtnClass("bg-orange-500")}
              >
                {!hasAnswered ? '🔒' : '🔑'} ACCESS CODE
              </button>
            </div>
          </div>

          {(showExplanation || showMaterial || showKey) && (
            <div className="mt-10 p-8 bg-black/30 border-4 border-black rounded-[2rem] animate-comic-pop shadow-[10px_10px_0px_#000] backdrop-blur-md">
              {showExplanation && (
                <div className="mb-6">
                  <h4 className="font-black text-blue-400 uppercase text-xs tracking-widest mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-400 rounded-full animate-ping"></span> TACTICAL ANALYSIS
                  </h4>
                  <p className="text-white font-bold text-xl italic leading-snug">"{question.explanation}"</p>
                </div>
              )}
              {showMaterial && (
                <div className="p-6 bg-white/5 border-2 border-white/20 rounded-xl">
                  <h4 className="font-black text-purple-400 uppercase text-xs tracking-widest mb-3">SUPPORTING DATA</h4>
                  <p className="text-slate-300 font-bold">{question.supportingMaterial}</p>
                </div>
              )}
              {showKey && (
                <div className="p-6 bg-yellow-400 border-4 border-black text-black text-center rounded-xl">
                  <h4 className="font-black uppercase text-[10px] tracking-widest mb-1">CORRECT SEQUENCE</h4>
                  <div className="text-5xl font-black comic-font">OPTION {question.correctAnswer}</div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="p-10 bg-black/20 flex flex-wrap gap-6 justify-between items-center border-t-4 border-black">
          <button onClick={onBack} className="px-10 py-5 bg-white text-black border-4 border-black font-black uppercase text-sm shadow-[6px_6px_0px_#000] impact-btn">
            RE-ROUTE
          </button>
          <button onClick={onHome} className="px-10 py-5 bg-white text-black border-4 border-black font-black uppercase text-sm shadow-[6px_6px_0px_#000] impact-btn">
            BASE CAMP
          </button>
          <button 
            onClick={handleNext}
            disabled={!selectedAnswer}
            className={`px-16 py-5 border-4 border-black font-black uppercase text-sm shadow-[12px_12px_0px_#000] impact-btn transition-all ${
              !selectedAnswer 
              ? 'bg-slate-700 text-slate-500 opacity-50 cursor-not-allowed shadow-none translate-x-1 translate-y-1 border-slate-800' 
              : 'bg-blue-600 text-white'
            }`}
          >
            {isLast ? 'COMPLETE MISSION!' : 'NEXT ATTACK! →'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
