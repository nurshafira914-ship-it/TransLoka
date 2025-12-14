import React from 'react';
import { Trash2, Clock, ArrowRight } from 'lucide-react';
import { HistoryItem } from '../types';

interface HistoryViewProps {
  history: HistoryItem[];
  onClearHistory: () => void;
  onDeleteItem: (id: string) => void;
}

const HistoryView: React.FC<HistoryViewProps> = ({ history, onClearHistory, onDeleteItem }) => {
  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center text-gray-400">
        <Clock size={48} className="mb-4 opacity-50" />
        <p className="text-lg font-medium">No history yet</p>
        <p className="text-sm">Translated text will appear here.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full p-4 overflow-hidden">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">History</h2>
        <button 
          onClick={onClearHistory}
          className="text-red-500 hover:text-red-600 text-sm font-medium px-3 py-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
        >
          Clear All
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar space-y-3 pb-20">
        {history.map((item) => (
          <div key={item.id} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 relative group">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs text-gray-400 flex items-center gap-2">
                {new Date(item.timestamp).toLocaleDateString()}
                <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                {new Date(item.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
              </span>
            </div>

            {/* Language Direction Badge */}
            <div className="mb-2">
              <span className="inline-flex items-center text-[10px] uppercase font-bold tracking-wider text-gray-500 bg-gray-100 dark:bg-gray-700 dark:text-gray-400 px-2 py-0.5 rounded-md">
                {item.fromLang || 'Sarawak'} 
                <ArrowRight size={10} className="mx-1" />
                {item.toLang || 'Tamil'}
              </span>
            </div>
            
            <div className="flex flex-col gap-1 pb-4">
               <p className="font-medium text-gray-900 dark:text-gray-100 text-lg leading-snug">{item.original}</p>
               <p className="text-primary font-medium text-lg leading-snug mt-1">{item.translated}</p>
            </div>

            {/* Delete Button (Red Circular Bottom Right) */}
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onDeleteItem(item.id);
              }}
              className="absolute bottom-3 right-3 w-8 h-8 flex items-center justify-center bg-red-500 hover:bg-red-600 rounded-full text-white shadow-md transition-transform active:scale-95"
              aria-label="Delete item"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryView;