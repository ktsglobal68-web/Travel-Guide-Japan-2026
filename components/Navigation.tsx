
import React from 'react';

interface NavigationProps {
  currentPage: number;
  totalPages: number;
  onNext: () => void;
  onPrev: () => void;
  onGoTo: (page: number) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ 
  currentPage, 
  totalPages, 
  onNext, 
  onPrev,
  onGoTo
}) => {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 bg-white/80 backdrop-blur-md px-6 py-3 rounded-full shadow-2xl border border-gray-200">
      <button 
        onClick={onPrev}
        disabled={currentPage === 0}
        className="p-2 hover:bg-gray-100 rounded-full disabled:opacity-30 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
      </button>
      
      <div className="flex gap-2">
        {Array.from({ length: totalPages }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => onGoTo(idx)}
            className={`w-3 h-3 rounded-full transition-all ${currentPage === idx ? 'bg-red-600 w-8' : 'bg-gray-300'}`}
          />
        ))}
      </div>

      <button 
        onClick={onNext}
        disabled={currentPage === totalPages - 1}
        className="p-2 hover:bg-gray-100 rounded-full disabled:opacity-30 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
      </button>
    </div>
  );
};
