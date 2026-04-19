
import React from 'react';
import { AnalysisResult, RatingCategory } from '../types';

interface ResultCardProps {
  result: AnalysisResult;
  onReset: () => void;
}

const ResultCard: React.FC<ResultCardProps> = ({ result, onReset }) => {
  const getCategoryColor = (category: RatingCategory) => {
    switch (category) {
      case RatingCategory.EXCELLENT: return 'bg-emerald-500 text-white';
      case RatingCategory.GOOD: return 'bg-lime-500 text-white';
      case RatingCategory.AVERAGE: return 'bg-amber-500 text-white';
      case RatingCategory.POOR: return 'bg-red-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getScoreBg = (score: number) => {
    if (score >= 8) return 'text-emerald-600';
    if (score >= 6) return 'text-lime-600';
    if (score >= 4) return 'text-amber-600';
    return 'text-red-600';
  };

  const isPoor = result.ratingCategory === RatingCategory.POOR;
  const needsAlternatives = result.ratingCategory === RatingCategory.POOR || result.ratingCategory === RatingCategory.AVERAGE || result.finalScore <= 5;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-[2rem] shadow-2xl shadow-emerald-100 overflow-hidden border border-emerald-50">
        <div className="bg-emerald-600 p-8 text-white relative">
          <button 
            onClick={onReset}
            className="absolute top-8 right-8 text-white/80 hover:text-white transition-colors"
          >
            <i className="fas fa-times text-xl"></i>
          </button>
          <div className="max-w-xl">
            <h2 className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Analysis Result</h2>
            <h1 className="text-4xl font-black">{result.productName || "Analyzed Product"}</h1>
          </div>
        </div>

        <div className="p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-5 flex flex-col items-center justify-center space-y-4">
              <div className="relative">
                <svg className="w-48 h-48">
                  <circle
                    className="text-gray-100"
                    strokeWidth="12"
                    stroke="currentColor"
                    fill="transparent"
                    r="85"
                    cx="96"
                    cy="96"
                  />
                  <circle
                    className={getScoreBg(result.finalScore)}
                    strokeWidth="12"
                    strokeDasharray={2 * Math.PI * 85}
                    strokeDashoffset={2 * Math.PI * 85 * (1 - result.finalScore / 10)}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="85"
                    cx="96"
                    cy="96"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className={`text-6xl font-black ${getScoreBg(result.finalScore)}`}>{result.finalScore}</span>
                  <span className="text-gray-400 font-bold text-sm">OUT OF 10</span>
                </div>
              </div>
              <div className={`px-6 py-2 rounded-full font-bold text-lg shadow-sm ${getCategoryColor(result.ratingCategory)}`}>
                {result.ratingCategory}
              </div>
            </div>

            <div className="md:col-span-7 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Verdict</h3>
                <p className="text-gray-600 leading-relaxed italic">"{result.explanation}"</p>
                {isPoor && (
                  <p className="mt-4 text-red-600 font-semibold flex items-center gap-2">
                    <i className="fas fa-exclamation-triangle"></i>
                    This product may not be a healthy choice.
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-red-50 border border-red-100 p-4 rounded-2xl">
                  <h4 className="text-red-700 font-bold mb-3 flex items-center gap-2">
                    <i className="fas fa-minus-circle"></i> Deductions
                  </h4>
                  <ul className="space-y-2">
                    {result.deductions.length > 0 ? result.deductions.map((d, i) => (
                      <li key={i} className="text-sm text-red-800/80 flex justify-between">
                        <span>{d.name}</span>
                        <span className="font-bold">{d.impact}</span>
                      </li>
                    )) : (
                      <li className="text-sm text-gray-400 italic">None detected</li>
                    )}
                  </ul>
                </div>
                <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl">
                  <h4 className="text-emerald-700 font-bold mb-3 flex items-center gap-2">
                    <i className="fas fa-plus-circle"></i> Bonuses
                  </h4>
                  <ul className="space-y-2">
                    {result.bonuses.length > 0 ? result.bonuses.map((b, i) => (
                      <li key={i} className="text-sm text-emerald-800/80 flex justify-between">
                        <span>{b.name}</span>
                        <span className="font-bold">+{b.impact}</span>
                      </li>
                    )) : (
                      <li className="text-sm text-gray-400 italic">None detected</li>
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {needsAlternatives && result.suggestedAlternatives && result.suggestedAlternatives.length > 0 && (
            <div className="mt-12 pt-12 border-t border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Healthier Alternatives</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {result.suggestedAlternatives.map((alt, i) => (
                  <div key={i} className="bg-gray-50 p-6 rounded-2xl flex flex-col items-center text-center border border-gray-100 hover:border-emerald-200 hover:bg-emerald-50 transition-all">
                    <div className="w-12 h-12 bg-white shadow-sm rounded-full flex items-center justify-center text-emerald-500 mb-4">
                      <i className="fas fa-check"></i>
                    </div>
                    <span className="font-bold text-gray-800">{alt}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <div className="mt-12 flex justify-center">
            <button
              onClick={onReset}
              className="px-8 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-800 transition-all flex items-center gap-2"
            >
              <i className="fas fa-redo"></i>
              Start New Analysis
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
