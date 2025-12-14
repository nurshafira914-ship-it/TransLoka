import React, { useState, useEffect } from 'react';
import { Volume2, Send, X, Loader2, WifiOff, ArrowRightLeft } from 'lucide-react';
import { translateText, playSmartAudio } from '../services/gemini';
import { HistoryItem } from '../types';

interface TranslationViewProps {
  onAddToHistory: (item: HistoryItem) => void;
  isOffline: boolean;
  autoPlayEnabled?: boolean;
}

const TranslationView: React.FC<TranslationViewProps> = ({ onAddToHistory, isOffline, autoPlayEnabled = true }) => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const [sourceLang, setSourceLang] = useState('Sarawak');
  const [targetLang, setTargetLang] = useState('Tamil');

  const handleTranslate = async () => {
    // Modified: removed isOffline check to allow local dictionary lookup
    if (!inputText.trim()) return;

    setIsLoading(true);
    try {
      // Pass isOffline to the service
      const result = await translateText(inputText, sourceLang, targetLang, isOffline);
      setOutputText(result);
      
      // Add to history with language direction
      onAddToHistory({
        id: Date.now().toString(),
        original: inputText,
        translated: result,
        timestamp: Date.now(),
        fromLang: sourceLang,
        toLang: targetLang
      });
      
      // Auto play if enabled AND we are online (TTS requires online for high quality, or fallback to browser)
      // Browser fallback handles offline, so we can try calling it.
      if (autoPlayEnabled) {
        setTimeout(() => {
           playAudio(result);
        }, 500);
      }
    } catch (error) {
      console.error("Failed to translate", error);
      setOutputText("Error: Could not translate. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const playAudio = async (text: string) => {
    if (!text || isPlaying) return;
    setIsPlaying(true);
    try {
      // Try to speak only the Tamil part if clearly separated by newline
      const textToSpeak = text.split('\n')[0] || text;
      await playSmartAudio(textToSpeak);
    } catch (e) {
      console.error("Auto play error", e);
    } finally {
      setIsPlaying(false);
    }
  };

  const handleManualPlay = () => {
    playAudio(outputText);
  };

  const clearInput = () => {
    setInputText('');
    setOutputText('');
  };

  const handleSwapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    // Swap text content
    setInputText(outputText);
    setOutputText(inputText);
  };

  return (
    <div className="flex flex-col h-full space-y-4 p-4">
      {/* Language Header */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-3 shadow-sm border border-gray-200 dark:border-gray-700 flex justify-between items-center shrink-0">
        <span className="font-semibold text-gray-700 dark:text-gray-200 w-1/3 text-center">{sourceLang}</span>
        <button 
          onClick={handleSwapLanguages} 
          className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full text-primary hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
        >
          <ArrowRightLeft size={18} />
        </button>
        <span className="font-semibold text-gray-700 dark:text-gray-200 w-1/3 text-center">{targetLang}</span>
      </div>

      {/* Source Language Card (Input) */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 flex flex-col flex-1 relative">
        <div className="flex justify-end mb-1">
          {inputText && (
            <button onClick={clearInput} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
              <X size={18} />
            </button>
          )}
        </div>
        <textarea
          className="flex-1 w-full bg-transparent resize-none outline-none text-xl text-gray-800 dark:text-gray-100 placeholder-gray-400"
          placeholder={`Type ${sourceLang} here...`}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          disabled={isLoading}
        />
        
        {/* Circular Submit Button positioned bottom-right of input card */}
        <div className="absolute bottom-4 right-4">
          <button
            onClick={handleTranslate}
            disabled={!inputText.trim() || isLoading}
            className={`
              flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-all active:scale-95 border-2 border-transparent
              ${!inputText.trim()
                ? 'bg-gray-300 dark:bg-gray-700 cursor-not-allowed text-gray-500' 
                : 'bg-primary text-white hover:bg-sky-600 hover:shadow-xl dark:bg-transparent dark:border-primary dark:text-primary dark:hover:bg-primary/10'}
            `}
          >
            {isLoading ? (
              <Loader2 className="animate-spin" size={24} />
            ) : isOffline ? (
              // Changed icon to Send even if offline, but maybe with a visual cue if needed. 
              // Using Send indicates functionality is available.
              <Send size={24} className="ml-1" />
            ) : (
              <Send size={24} className="ml-1" />
            )}
          </button>
        </div>
      </div>

      {/* Target Language Card (Output) */}
      <div className="bg-primary/5 dark:bg-gray-800 rounded-2xl shadow-sm border border-primary/20 dark:border-gray-700 p-4 flex flex-col flex-1 relative">
        <div className="flex justify-end mb-2">
          {outputText && (
             <button 
             onClick={handleManualPlay}
             disabled={isPlaying}
             className="p-2 bg-primary/10 rounded-full text-primary hover:bg-primary/20 disabled:opacity-50 transition-colors"
           >
             {isPlaying ? <Loader2 size={20} className="animate-spin"/> : <Volume2 size={20} />}
           </button>
          )}
        </div>
        <div className="flex-1 w-full overflow-y-auto text-xl font-medium text-gray-900 dark:text-white leading-relaxed whitespace-pre-wrap">
           {outputText || <span className="text-gray-400 italic font-normal text-base">
             {isOffline ? "Offline mode active. Translation limited to common phrases." : "Translation..."}
           </span>}
        </div>
      </div>
      
      <div className="text-center mt-auto shrink-0 pt-2">
        <p className="text-xs text-gray-400 dark:text-gray-600">Powered by Gemini AI {isOffline && '(Offline Dictionary)'}</p>
      </div>
    </div>
  );
};

export default TranslationView;