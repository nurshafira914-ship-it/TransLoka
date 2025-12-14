import React, { useState } from 'react';
import { Volume2, ChevronDown, ChevronRight, Loader2 } from 'lucide-react';
import { playSmartAudio } from '../services/gemini';
import { PHRASES } from '../data/phrases';

// Custom order of categories
const CATEGORY_ORDER = ['Emergency', 'Directions', 'Greetings', 'Date & Time', 'Food & Beverages'];

const PhrasebookView: React.FC = () => {
  const [expandedCategory, setExpandedCategory] = useState<string | null>('Greetings');
  const [playingKey, setPlayingKey] = useState<string | null>(null);

  const toggleCategory = (cat: string) => {
    setExpandedCategory(expandedCategory === cat ? null : cat);
  };

  const playPhrase = async (text: string, key: string, localPath: string | undefined, e: React.MouseEvent) => {
    e.stopPropagation();
    if (playingKey) return;
    
    setPlayingKey(key);
    try {
      await playSmartAudio(text, localPath);
    } catch (err) {
      console.error(err);
    } finally {
      setPlayingKey(null);
    }
  };

  return (
    <div className="flex flex-col h-full p-4 overflow-y-auto no-scrollbar pb-20 bg-gray-50 dark:bg-gray-900">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Phrasebook</h2>
      
      <div className="space-y-4">
        {CATEGORY_ORDER.map(category => (
          <div key={category} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
            <button 
              onClick={() => toggleCategory(category)}
              className="w-full flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <span className="font-semibold text-gray-700 dark:text-gray-200">{category}</span>
              {expandedCategory === category ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
            </button>
            
            {expandedCategory === category && (
              <div className="p-4 space-y-4 bg-gray-50 dark:bg-gray-900/50">
                {PHRASES.filter(p => p.category === category).map(phrase => {
                  
                  // AUTOMATION LOGIC:
                  // 1. Check if a manual override exists in data/phrases.ts
                  // 2. If not, automatically look for /audio/{id}_sarawak.mp3
                  const sarawakPath = phrase.audioOriginal || `/audio/${phrase.id}_sarawak.mp3`;
                  const tamilPath = phrase.audioTranslated || `/audio/${phrase.id}_tamil.mp3`;

                  return (
                    <div key={phrase.id} className="rounded-xl overflow-hidden shadow-md border border-gray-200 dark:border-gray-700 relative">
                      
                      {/* Top Part: Sarawak (Light Blue Text) */}
                      <div className="bg-white dark:bg-gray-800 p-4 relative">
                        {/* Helper ID Badge for File Naming */}
                        <span className="absolute top-2 right-2 text-[10px] text-gray-300 dark:text-gray-600 font-mono select-all">
                          #{phrase.id}
                        </span>

                        <div className="flex justify-between items-center mt-1">
                          <p className="font-bold text-primary text-xl flex-1 pr-4">{phrase.original}</p>
                          <button 
                            onClick={(e) => playPhrase(phrase.original, `${phrase.id}-original`, sarawakPath, e)}
                            disabled={playingKey !== null}
                            className="p-2.5 bg-primary/10 rounded-full text-primary hover:bg-primary/20 transition-colors active:scale-95 shrink-0"
                            aria-label="Play Sarawak Audio"
                          >
                            {playingKey === `${phrase.id}-original` ? <Loader2 size={18} className="animate-spin" /> : <Volume2 size={18} />}
                          </button>
                        </div>
                      </div>

                      {/* Divider */}
                      <div className="h-px bg-gray-200 dark:bg-gray-700 w-full" />

                      {/* Bottom Part: Tamil (White Text) - Dark Background */}
                      <div className="bg-slate-800 p-4 flex justify-between items-center relative">
                        <div className="flex flex-col gap-1 flex-1 pr-4">
                          <p className="font-bold text-white text-lg">{phrase.translated}</p>
                          <p className="text-gray-300 italic text-sm">{phrase.romanized}</p>
                        </div>
                        <button 
                          onClick={(e) => playPhrase(phrase.translated, `${phrase.id}-translated`, tamilPath, e)}
                          disabled={playingKey !== null}
                          className="p-2.5 bg-white/10 rounded-full text-white hover:bg-white/20 transition-colors active:scale-95 shrink-0"
                          aria-label="Play Tamil Audio"
                        >
                          {playingKey === `${phrase.id}-translated` ? <Loader2 size={18} className="animate-spin" /> : <Volume2 size={18} />}
                        </button>
                      </div>

                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PhrasebookView;