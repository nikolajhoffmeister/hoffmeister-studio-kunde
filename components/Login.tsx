import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTheme } from './ThemeContext';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showLoading, setShowLoading] = useState(false);
  const [loadingFading, setLoadingFading] = useState(false);
  const navigate = useNavigate();
  const { darkMode, toggleDarkMode } = useTheme();

  // Midlertidige login credentials
  const VALID_USERNAME = 'kunde';
  const VALID_PASSWORD = 'hoff2024';

  const bgColor = darkMode ? 'bg-[#1b1b1b]' : 'bg-white';
  const textColor = darkMode ? 'text-white' : 'text-black';
  const borderColor = darkMode ? 'border-white/20' : 'border-[#EBE9E9]';
  const inputBgColor = darkMode ? 'bg-[#2a2a2a]' : 'bg-white';
  const inputBorderColor = darkMode ? 'border-white/20' : 'border-black';
  const labelColor = darkMode ? 'text-gray-400' : 'text-gray-600';
  const selectionClass = darkMode ? 'selection:bg-white selection:text-black' : 'selection:bg-black selection:text-white';
  const gridColor = darkMode ? '#ffffff' : '#1b1b1b';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    // Simuler en lille delay for bedre UX
    await new Promise(resolve => setTimeout(resolve, 300));

    if (username.trim() === VALID_USERNAME && password === VALID_PASSWORD) {
      // Gem login status i localStorage
      localStorage.setItem('isAuthenticated', 'true');
      
      // Vis loading skærm
      setShowLoading(true);
      
      // Start fade-out efter 0.8 sekunder (hurtigere og mere snappy)
      setTimeout(() => {
        setLoadingFading(true);
      }, 800);
      
      // Naviger til dashboard efter fade-out (1.2 sekunder total)
      setTimeout(() => {
        navigate('/dashboard');
      }, 1200);
    } else {
      setError('Forkert brugernavn eller adgangskode');
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Loading Overlay - ligner intro animationen */}
      {showLoading && (
        <div 
          className={`fixed inset-0 z-[100] bg-[#1b1b1b] flex items-center justify-center transition-opacity duration-700 ${loadingFading ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        >
          <div className="flex flex-col items-start leading-none animate-intro-logo">
            <span className="text-4xl md:text-6xl font-black tracking-[-0.05em] uppercase text-white -mb-1">
              Hoffmeister
            </span>
            <div className="flex items-center gap-4">
              <span className="text-4xl md:text-6xl font-black tracking-[-0.05em] uppercase text-white">
                Studio
              </span>
              <img 
                src="/assets/LogoDarkmode.png" 
                alt="Hoffmeister Logo" 
                className="w-10 h-10 md:w-14 md:h-14 object-contain"
              />
            </div>
          </div>
        </div>
      )}

      <div className={`min-h-screen flex flex-col ${bgColor} ${textColor} ${selectionClass} transition-colors duration-300 relative ${showLoading ? 'opacity-0' : 'opacity-100'}`}>
        {/* Grid baggrund */}
        <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0 transition-colors duration-300" 
             style={{ 
                 backgroundImage: `linear-gradient(${gridColor} 1px, transparent 1px), linear-gradient(90deg, ${gridColor} 1px, transparent 1px)`, 
                 backgroundSize: '40px 40px' 
             }}>
        </div>
      
      {/* Header med Logo og Dark Mode toggle */}
      <header className={`w-full h-24 flex items-center justify-center relative z-20`}>
        <Link to="/" className="flex flex-col items-start leading-none group hover:opacity-70 transition-opacity">
          <span className="text-3xl font-black tracking-[-0.05em] uppercase -mb-1">
            Hoffmeister
          </span>
          <div className="flex items-center gap-2">
            <span className="text-3xl font-black tracking-[-0.05em] uppercase">
              Studio
            </span>
            {/* Logo - Click to toggle dark mode */}
            <div 
              className="relative group/logo"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleDarkMode();
              }}
            >
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleDarkMode();
                }}
                className="w-10 h-10 flex items-center justify-center hover:opacity-70 transition-all duration-300 hover:scale-110 flex-shrink-0"
              >
                <img 
                  src={darkMode ? '/assets/LogoDarkmode.png' : '/assets/Logo.png'} 
                  alt="Hoffmeister Logo" 
                  className="w-full h-full object-contain"
                />
              </button>
              {/* Tooltip - positioned to the right */}
              <div className={`absolute top-1/2 -translate-y-1/2 left-full ml-3 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap opacity-0 group-hover/logo:opacity-100 transition-all duration-200 translate-x-1 group-hover/logo:translate-x-0 pointer-events-none ${darkMode ? 'bg-white text-black' : 'bg-black text-white'}`}>
                {darkMode ? 'LIGHT MODE' : 'DARK MODE'}
                {/* Arrow pointing left */}
                <div className={`absolute top-1/2 -translate-y-1/2 right-full w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-r-[5px] ${darkMode ? 'border-r-white' : 'border-r-black'}`}></div>
              </div>
            </div>
          </div>
        </Link>
      </header>

      <div className="flex-1 flex items-center justify-center px-6 relative z-10 pb-[127px]">
        <div className={`w-full max-w-[400px] ${bgColor} border ${borderColor} p-8 shadow-lg`}>
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-black uppercase tracking-[-0.05em] mb-2">Login</h1>
            <p className={`text-sm ${labelColor} font-medium`}>Indtast dine loginoplysninger</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className={`block text-xs font-bold uppercase tracking-widest ${labelColor}`}>
                Brugernavn
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Indtast brugernavn"
                className={`w-full px-4 py-3 border ${inputBorderColor} ${inputBgColor} ${textColor} text-sm font-medium placeholder-gray-400 focus:outline-none ${darkMode ? 'focus:border-white focus:bg-[#333]' : 'focus:border-black focus:bg-gray-50'} transition-colors`}
                autoFocus
                disabled={isSubmitting}
              />
            </div>

            <div className="space-y-2">
              <label className={`block text-xs font-bold uppercase tracking-widest ${labelColor}`}>
                Adgangskode
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Indtast adgangskode"
                className={`w-full px-4 py-3 border ${inputBorderColor} ${inputBgColor} ${textColor} text-sm font-medium placeholder-gray-400 focus:outline-none ${darkMode ? 'focus:border-white focus:bg-[#333]' : 'focus:border-black focus:bg-gray-50'} transition-colors`}
                disabled={isSubmitting}
              />
            </div>

            {error && (
              <div className={`p-3 ${darkMode ? 'bg-red-900/30 border-red-700 text-red-400' : 'bg-red-50 border-red-200 text-red-600'} border text-sm font-medium`}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting || !username.trim() || !password}
              className={`w-full py-3 bg-[#1b1b1b] text-white font-bold uppercase tracking-[-0.05em] text-sm transition-colors disabled:cursor-not-allowed ${darkMode ? 'border border-white/20 hover:bg-black' : 'hover:bg-[#333]'}`}
            >
              {isSubmitting ? 'Logger ind...' : 'Log ind'}
            </button>
          </form>

          <div className={`mt-6 pt-6 border-t ${borderColor} text-center`}>
            <p className={`text-xs ${labelColor} font-medium`}>
              Brugernavn: <span className="font-bold">{VALID_USERNAME}</span>
            </p>
            <p className={`text-xs ${labelColor} font-medium mt-1`}>
              Adgangskode: <span className="font-bold">{VALID_PASSWORD}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default Login;

