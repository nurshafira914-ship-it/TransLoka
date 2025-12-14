import React, { useEffect, useState } from 'react';

interface SplashScreenProps {
  onFinish: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [exiting, setExiting] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    // Show splash for 7 seconds
    const timer = setTimeout(() => {
      setExiting(true);
      // Allow animation to finish before unmounting
      setTimeout(onFinish, 800); 
    }, 7000);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div 
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white transition-transform duration-[800ms] ease-in-out ${
        exiting ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <style>{`
        @keyframes waveMotion {
          0% { transform: translateY(0) rotate(0deg); }
          25% { transform: translateY(-12px) rotate(-2deg); }
          50% { transform: translateY(0) rotate(0deg); }
          75% { transform: translateY(12px) rotate(2deg); }
          100% { transform: translateY(0) rotate(0deg); }
        }
        .animate-logo-wave {
          animation: waveMotion 4s ease-in-out infinite;
        }
      `}</style>

      <div className="flex flex-col items-center z-10 animate-fade-in-up">
        {/* Logo Container with custom wave animation */}
        <div className="w-56 h-56 mb-8 relative flex items-center justify-center animate-logo-wave">
            {/* 
               Primary: logo.png
               Ensure 'logo.png' exists in your public folder.
            */}
            <img 
              src="logo1.png" 
              alt="TransLoka Logo" 
              className={`w-full h-full object-contain drop-shadow-2xl transition-opacity duration-300 ${imageError ? 'opacity-0 absolute' : 'opacity-100'}`}
              onError={() => setImageError(true)}
            />
            
            {/* Fallback: CSS/SVG recreation of the Peacock & Hornbill logo */}
            {imageError && (
               <div className="w-full h-full relative">
                  <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl">
                    {/* Peacock (Left - Green) */}
                    <path 
                      d="M100 180 C 40 180 20 120 40 60 C 45 40 65 30 80 40 C 90 45 85 60 80 65 C 60 100 90 150 100 160 Z" 
                      fill="#047857" 
                    />
                    <circle cx="75" cy="45" r="3" fill="white" /> {/* Eye */}
                    <path d="M65 35 L 60 25 M 75 30 L 75 20 M 85 35 L 90 25" stroke="#047857" strokeWidth="3" strokeLinecap="round" /> {/* Crest */}
                    
                    {/* Peacock Feathers Detail (Orange/Yellow) */}
                    <path d="M50 80 Q 60 90 50 100 Q 40 90 50 80" fill="#F59E0B" />
                    <path d="M60 110 Q 70 120 60 130 Q 50 120 60 110" fill="#F59E0B" />

                    {/* Hornbill (Right - Black) */}
                    <path 
                      d="M100 180 C 160 180 180 120 160 60 C 155 40 135 30 120 40 C 110 45 115 60 120 65 C 140 100 110 150 100 160 Z" 
                      fill="#1F2937" 
                    />
                    
                    {/* Hornbill Beak (Large Orange) */}
                    <path d="M120 40 Q 90 30 90 60 L 120 65" fill="#F97316" />
                    <circle cx="125" cy="45" r="3" fill="red" /> {/* Eye */}
                    <path d="M140 100 Q 150 110 140 120" stroke="#FBBF24" strokeWidth="4" strokeLinecap="round" /> {/* Wing Detail */}
                  </svg>
               </div>
            )}
        </div>
        
        <h1 className="text-4xl font-extrabold text-primary tracking-widest mb-2 font-sans">TransLoka</h1>
        <p className="text-gray-400 text-sm tracking-[0.3em] uppercase">Sarawak • Tamil</p>
        
        {/* Loading Indicator */}
        <div className="mt-8 flex gap-2">
          <div className="w-2.5 h-2.5 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2.5 h-2.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2.5 h-2.5 bg-secondary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>

      {/* Decorative Wave at the Bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none text-sky-100">
         {/* Wave shape */}
        <svg className="relative block w-[calc(100%+1.3px)] h-[150px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="currentColor"></path>
        </svg>
      </div>
    </div>
  );
};

export default SplashScreen;