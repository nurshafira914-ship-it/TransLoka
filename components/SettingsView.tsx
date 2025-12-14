import React from 'react';
import { Moon, Sun, Wifi, WifiOff, Type, Volume2, VolumeX } from 'lucide-react';
import { SettingsState } from '../types';

interface SettingsViewProps {
  settings: SettingsState;
  onUpdateSettings: (settings: Partial<SettingsState>) => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ settings, onUpdateSettings }) => {
  return (
    <div className="flex flex-col h-full p-4 overflow-y-auto no-scrollbar">
       <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Settings</h2>
       
       <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden divide-y divide-gray-100 dark:divide-gray-700">
         
         {/* Theme Toggle */}
         <div 
           onClick={() => onUpdateSettings({ darkMode: !settings.darkMode })}
           className="p-4 flex items-center justify-between cursor-pointer active:bg-gray-50 dark:active:bg-gray-700/50 transition-colors"
         >
           <div className="flex items-center space-x-3">
             <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg text-purple-600 dark:text-purple-400">
                {settings.darkMode ? <Moon size={20} /> : <Sun size={20} />}
             </div>
             <div>
               <p className="font-medium text-gray-900 dark:text-gray-100">Dark Mode</p>
               <p className="text-xs text-gray-500">Adjust app appearance</p>
             </div>
           </div>
           <div className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ease-in-out ${settings.darkMode ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'}`}>
             <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-300 ${settings.darkMode ? 'translate-x-6' : ''}`} />
           </div>
         </div>

         {/* Offline Mode Toggle */}
         <div 
           onClick={() => onUpdateSettings({ offlineMode: !settings.offlineMode })}
           className="p-4 flex items-center justify-between cursor-pointer active:bg-gray-50 dark:active:bg-gray-700/50 transition-colors"
         >
           <div className="flex items-center space-x-3">
             <div className={`p-2 rounded-lg ${settings.offlineMode ? 'bg-red-100 text-red-600' : 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'}`}>
               {settings.offlineMode ? <WifiOff size={20} /> : <Wifi size={20} />}
             </div>
             <div>
               <p className={`font-medium ${settings.offlineMode ? 'text-red-500' : 'text-gray-900 dark:text-gray-100'}`}>
                 Offline Mode
               </p>
               <p className="text-xs text-gray-500">{settings.offlineMode ? 'Features restricted' : 'Full access'}</p>
             </div>
           </div>
           <div className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ease-in-out ${settings.offlineMode ? 'bg-red-500' : 'bg-gray-300 dark:bg-gray-600'}`}>
             <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-300 ${settings.offlineMode ? 'translate-x-6' : ''}`} />
           </div>
         </div>

         {/* Font Size Dropdown */}
         <div className="p-4 flex items-center justify-between">
           <div className="flex items-center space-x-3">
             <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg text-green-600 dark:text-green-400">
               <Type size={20} />
             </div>
             <div>
               <p className="font-medium text-gray-900 dark:text-gray-100">Font Size</p>
               <p className="text-xs text-gray-500">Adjust text size</p>
             </div>
           </div>
           
           <select 
             value={settings.fontSize}
             onChange={(e) => onUpdateSettings({ fontSize: e.target.value as 'small' | 'medium' | 'large' })}
             className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-600 text-gray-800 dark:text-gray-200 text-sm rounded-lg focus:ring-primary focus:border-primary block p-2 outline-none"
           >
             <option value="small">Small</option>
             <option value="medium">Medium</option>
             <option value="large">Large</option>
           </select>
         </div>

         {/* Auto Play Audio Toggle */}
         <div 
           onClick={() => onUpdateSettings({ autoPlayAudio: !settings.autoPlayAudio })}
           className="p-4 flex items-center justify-between cursor-pointer active:bg-gray-50 dark:active:bg-gray-700/50 transition-colors"
         >
           <div className="flex items-center space-x-3">
             <div className={`p-2 rounded-lg ${settings.autoPlayAudio ? 'bg-green-100 text-green-600' : 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400'}`}>
               {settings.autoPlayAudio ? <Volume2 size={20} /> : <VolumeX size={20} />}
             </div>
             <div>
               <p className="font-medium text-gray-900 dark:text-gray-100">
                 Auto Play Audio
               </p>
               <p className="text-xs text-gray-500">Speak after translation</p>
             </div>
           </div>
           <div className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ease-in-out ${settings.autoPlayAudio ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'}`}>
             <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-300 ${settings.autoPlayAudio ? 'translate-x-6' : ''}`} />
           </div>
         </div>
       </div>

       <div className="mt-8 text-center">
         <p className="text-sm font-semibold text-gray-400">TransLoka v1.2.2</p>
         <p className="text-xs text-gray-300 mt-1">Configurable Settings</p>
       </div>
    </div>
  );
};

export default SettingsView;