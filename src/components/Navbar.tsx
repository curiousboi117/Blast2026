import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Search,
  Sun,
  Moon,
  Menu,
  X,
  User,
  ShieldCheck,
  ChevronDown,
  Globe,
  LogOut
} from 'lucide-react';
import { useApp, AppView } from '../context/AppContext';
import { SYMPOSIUM_DETAILS } from '../data/mockData';

export const Navbar: React.FC = () => {
  const {
    currentView,
    setCurrentView,
    theme,
    toggleTheme,
    user,
    logout,
    setIsSearchOpen
  } = useApp();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isEventsDropdownOpen, setIsEventsDropdownOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: Array<{ label: string; view: AppView }> = [
    { label: 'Home', view: 'home' },
    { label: 'About', view: 'about' },
    { label: 'Workshops', view: 'workshops' },
    { label: 'Schedule', view: 'schedule' },
    { label: 'Registration', view: 'registration' },
    { label: 'Dashboard', view: 'dashboard' },
    { label: 'FAQ', view: 'faq' },
    { label: 'Sponsors', view: 'sponsors' },
    { label: 'Contact', view: 'contact' }
  ];

  const handleNavClick = (view: AppView) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
    setIsEventsDropdownOpen(false);
    setIsUserMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'glass-panel py-3 shadow-2xl border-b border-blue-500/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black shadow-lg shadow-blue-600/30 group-hover:scale-105 transition-all duration-300">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-black font-display tracking-tight text-white group-hover:text-blue-400 transition-colors">
                BLAST
              </span>
              <span className="text-xs px-1.5 py-0.5 rounded bg-blue-600/20 text-blue-400 font-extrabold border border-blue-500/30">
                2026
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium tracking-tight hidden sm:block">
              {SYMPOSIUM_DETAILS.collegeShort} • AI&DS & AI&ML
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1.5 bg-slate-950/80 p-1.5 rounded-full border border-slate-800 backdrop-blur-md">
          <button
            onClick={() => handleNavClick('home')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
              currentView === 'home'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                : 'text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            Home
          </button>

          <button
            onClick={() => handleNavClick('about')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
              currentView === 'about'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                : 'text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            About
          </button>

          {/* Events Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsEventsDropdownOpen(!isEventsDropdownOpen)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1 transition-all ${
                ['events', 'technical', 'non-technical', 'gaming'].includes(currentView)
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-900'
              }`}
            >
              Events <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {isEventsDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 glass-panel rounded-2xl border border-blue-500/30 p-2 shadow-2xl z-50 space-y-1 animate-fadeIn">
                <button
                  onClick={() => handleNavClick('events')}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-200 hover:bg-blue-600/20 hover:text-blue-400 transition-colors"
                >
                  All Events
                </button>
                <button
                  onClick={() => handleNavClick('technical')}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-blue-300 hover:bg-blue-600/20 transition-colors"
                >
                  Technical Events
                </button>
                <button
                  onClick={() => handleNavClick('non-technical')}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-sky-300 hover:bg-sky-500/20 transition-colors"
                >
                  Non Technical Events
                </button>
                <button
                  onClick={() => handleNavClick('gaming')}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-blue-400 hover:bg-blue-500/20 transition-colors"
                >
                  Gaming Tournaments
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => handleNavClick('workshops')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
              currentView === 'workshops'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                : 'text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            Workshops
          </button>

          <button
            onClick={() => handleNavClick('schedule')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
              currentView === 'schedule'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                : 'text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            Schedule
          </button>

          <button
            onClick={() => handleNavClick('registration')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
              currentView === 'registration'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                : 'text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            Register
          </button>

          <button
            onClick={() => handleNavClick('dashboard')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
              currentView === 'dashboard'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                : 'text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            Dashboard
          </button>

          <button
            onClick={() => handleNavClick('faq')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
              currentView === 'faq'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                : 'text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            FAQ
          </button>
        </nav>

        {/* Right Actions Header */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Global Search Button */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="p-2.5 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 hover:text-blue-400 transition-all"
            title="Search events"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 hover:text-amber-400 transition-all"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-blue-400" />}
          </button>

          {/* User Account / Login Button */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="px-3 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-900 border border-blue-500/30 text-white font-semibold text-xs flex items-center gap-2 transition-all shadow-md"
              >
                {user.avatarUrl ? (
                  <img src={user.avatarUrl} alt={user.fullName} className="w-6 h-6 rounded-full object-cover border border-blue-400" />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold">
                    {user.fullName.charAt(0)}
                  </div>
                )}
                <span className="max-w-[100px] truncate">{user.fullName}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {isUserMenuOpen && (
                <div className="absolute top-full right-0 mt-2 w-52 glass-panel rounded-2xl border border-blue-500/30 p-2 shadow-2xl z-50 space-y-1 animate-fadeIn">
                  <div className="px-3 py-2 border-b border-slate-800">
                    <div className="text-xs font-bold text-white truncate">{user.fullName}</div>
                    <div className="text-[10px] text-slate-400 truncate">{user.email}</div>
                  </div>

                  <button
                    onClick={() => handleNavClick('dashboard')}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-200 hover:bg-blue-600/20 hover:text-blue-400 transition-colors flex items-center gap-2"
                  >
                    <User className="w-3.5 h-3.5 text-blue-400" />
                    Participant Dashboard
                  </button>

                  {user.role === 'admin' && (
                    <button
                      onClick={() => handleNavClick('admin')}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-blue-400 hover:bg-blue-600/20 transition-colors flex items-center gap-2"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Admin Control Suite
                    </button>
                  )}

                  <button
                    onClick={() => {
                      logout();
                      setIsUserMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-red-400 hover:bg-red-500/10 transition-colors flex items-center gap-2"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => handleNavClick('login')}
              className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-blue-600/20 transition-all"
            >
              <Globe className="w-4 h-4" /> Google & Email Access
            </button>
          )}

          {/* Mobile Hamburger Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden glass-panel border-b border-slate-800 p-4 mt-2 max-h-[80vh] overflow-y-auto space-y-2 animate-fadeIn">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-800">
            {navItems.map(item => (
              <button
                key={item.view}
                onClick={() => handleNavClick(item.view)}
                className={`p-2.5 rounded-xl text-left text-xs font-bold transition-all ${
                  currentView === item.view
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-950 text-slate-200 hover:bg-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => handleNavClick('technical')}
              className="w-full text-left p-2.5 rounded-xl bg-slate-950 text-blue-300 text-xs font-bold"
            >
              Technical Events
            </button>
            <button
              onClick={() => handleNavClick('non-technical')}
              className="w-full text-left p-2.5 rounded-xl bg-slate-950 text-sky-300 text-xs font-bold"
            >
              Non Technical Events
            </button>
            <button
              onClick={() => handleNavClick('gaming')}
              className="w-full text-left p-2.5 rounded-xl bg-slate-950 text-blue-400 text-xs font-bold"
            >
              Gaming Tournaments
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
