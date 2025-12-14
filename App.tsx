import React, { useState, useEffect } from 'react';
import { Globe, Book, Clock, Settings, WifiOff, CloudOff, Languages } from 'lucide-react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Tab, HistoryItem, SettingsState } from './types';
import TranslationView from './components/TranslationView';
import PhrasebookView from './components/PhrasebookView';
import HistoryView from './components/HistoryView';
import SettingsView from './components/SettingsView';
import SplashScreen from './components/SplashScreen';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('translate');
  const [history, setHistory] = useLocalStorage<HistoryItem[]>('transloka-history', []);
  const [showSplash, setShowSplash] = useState(true);
  
  // Offline State: Real (Navigator) + Manual (Settings)
  const [realOffline, setRealOffline] = useState(!navigator.onLine);
  const [manualOffline, setManualOffline] = useLocalStorage<boolean>('transloka-offline', false);
  const isOffline = realOffline || manualOffline;
  
  // Settings State
  const [darkMode, setDarkMode] = useLocalStorage<boolean>('transloka-darkmode', false);
  const [fontSize, setFontSize] = useLocalStorage<'small' | 'medium' | 'large'>('transloka-fontsize', 'medium');
  const [autoPlayAudio, setAutoPlayAudio] = useLocalStorage<boolean>('transloka-autoplay', true);

  const settings: SettingsState = {
    darkMode,
    offlineMode: manualOffline,
    fontSize,
    autoPlayAudio
  };

  useEffect(() => {
    // Theme effect
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    // Offline detection
    const handleOnline = () => setRealOffline(false);
    const handleOffline = () => setRealOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleUpdateSettings = (updates: Partial<SettingsState>) => {
    if (updates.darkMode !== undefined) setDarkMode(updates.darkMode);
    if (updates.offlineMode !== undefined) setManualOffline(updates.offlineMode);
    if (updates.fontSize !== undefined) setFontSize(updates.fontSize);
    if (updates.autoPlayAudio !== undefined) setAutoPlayAudio(updates.autoPlayAudio);
  };

  const addToHistory = (item: HistoryItem) => {
    setHistory(prev => [item, ...prev]);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const deleteHistoryItem = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'translate':
        return <TranslationView onAddToHistory={addToHistory} isOffline={isOffline} autoPlayEnabled={autoPlayAudio} />;
      case 'phrasebook':
        return <PhrasebookView />;
      case 'history':
        return <HistoryView history={history} onClearHistory={clearHistory} onDeleteItem={deleteHistoryItem} />;
      case 'settings':
        return <SettingsView settings={settings} onUpdateSettings={handleUpdateSettings} />;
      default:
        return <TranslationView onAddToHistory={addToHistory} isOffline={isOffline} autoPlayEnabled={autoPlayAudio} />;
    }
  };

  // Font size class mapping
  const fontSizeClass = {
    'small': 'text-sm',
    'medium': 'text-base',
    'large': 'text-lg'
  }[fontSize];

  return (
    <>
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
      
      <div className={`h-screen w-full flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors duration-200 overflow-hidden font-sans ${fontSizeClass}`}>
        {/* Mobile-style Status Bar Simulation */}
        <div className="h-safe-top bg-primary w-full" />

        {/* Header */}
        <header className="bg-primary text-white p-4 shadow-md z-10 flex justify-between items-center shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm relative overflow-hidden shrink-0">
              <img 
                src="logo.png" 
                alt="TransLoka" 
                className="w-full h-full object-contain p-0.5"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }} 
              />
              <Languages size={20} className="text-primary hidden absolute" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">TransLoka</h1>
          </div>
          {isOffline && (
            <div className="flex items-center space-x-1 bg-red-500 text-white text-xs px-2 py-1 rounded-full shadow-sm animate-pulse">
              <CloudOff size={14} />
              <span className="font-semibold">Offline</span>
            </div>
          )}
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-hidden relative">
           {renderContent()}
        </main>

        {/* Bottom Navigation */}
        <nav className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] shrink-0 z-20">
          <div className="flex justify-around items-center h-16">
            <NavButton 
              active={activeTab === 'translate'} 
              onClick={() => setActiveTab('translate')} 
              icon={<Languages size={24} />} 
              label="Translate" 
            />
            <NavButton 
              active={activeTab === 'phrasebook'} 
              onClick={() => setActiveTab('phrasebook')} 
              icon={<Book size={24} />} 
              label="Phrases" 
            />
            <NavButton 
              active={activeTab === 'history'} 
              onClick={() => setActiveTab('history')} 
              icon={<Clock size={24} />} 
              label="History" 
            />
            <NavButton 
              active={activeTab === 'settings'} 
              onClick={() => setActiveTab('settings')} 
              icon={<Settings size={24} />} 
              label="Settings" 
            />
          </div>
        </nav>
      </div>
    </>
  );
};

const NavButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
      active ? 'text-primary' : 'text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300'
    }`}
  >
    <div className={`transform transition-transform ${active ? 'scale-110' : ''}`}>
      {icon}
    </div>
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);

export default App;