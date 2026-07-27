import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Camera, Box, Compass, Bot, Award, Settings, 
  Eye, Volume2, Globe, Heart, Shield, Sparkles, LayoutDashboard, Navigation
} from 'lucide-react';

export const HeaderNav = () => {
  const { 
    userRole, setUserRole, 
    activeView, setActiveView, 
    userLanguage, setUserLanguage,
    accessibility, setAccessibility,
    favorites, userPoints, t
  } = useApp();

  const [showAccessModal, setShowAccessModal] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    { id: 'ar-scanner', label: 'AR Scanner', icon: Camera },
    { id: '3d-viewer', label: '3D Artifacts', icon: Box },
    { id: 'vr-tour', label: 'VR Walk', icon: Compass },
    { id: 'indoor-nav', label: 'AR Nav', icon: Navigation },
    { id: 'ai-assistant', label: 'AI Guide', icon: Bot },
    { id: 'quizzes', label: 'Quizzes & NFTs', icon: Award },
    { id: 'curator-portal', label: 'Curator', icon: Shield, badge: userRole !== 'Visitor' ? userRole : null }
  ];

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-white/10 px-4 py-3 mb-6 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveView('dashboard')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-cyan-500 p-[2px] shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl tracking-tight text-white font-heading">ARMuse <span className="text-amber-400">AI</span></span>
              <span className="badge-cyan text-[10px] uppercase">v2.5 Pro</span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">Intelligent AR & AI Museum Platform</p>
          </div>
        </div>

        {/* Dynamic Navigation Tabs */}
        <nav className="flex items-center gap-1 overflow-x-auto py-1 max-w-full">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-all whitespace-nowrap ${
                  isActive 
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-md shadow-amber-500/10' 
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className="ml-1 text-[9px] bg-indigo-500/30 text-indigo-300 border border-indigo-400/40 px-1.5 py-0.5 rounded-full uppercase">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Controls & Role Switcher */}
        <div className="flex items-center gap-2 ml-auto">
          
          {/* User Points Badge */}
          <div className="hidden lg:flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 rounded-full text-xs font-semibold text-amber-300">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>{userPoints} PTS</span>
          </div>

          {/* Role Switcher */}
          <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-full px-2 py-1">
            <Shield className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={userRole}
              onChange={(e) => setUserRole(e.target.value)}
              className="bg-transparent text-xs font-semibold text-slate-200 outline-none cursor-pointer"
            >
              <option value="Visitor" className="bg-slate-900 text-white">Visitor Role</option>
              <option value="Guide" className="bg-slate-900 text-white">Museum Guide</option>
              <option value="Curator" className="bg-slate-900 text-white">Curator Role</option>
              <option value="Admin" className="bg-slate-900 text-white">Administrator</option>
            </select>
          </div>

          {/* Language Selector */}
          <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-full px-2 py-1">
            <Globe className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={userLanguage}
              onChange={(e) => setUserLanguage(e.target.value)}
              className="bg-transparent text-xs font-semibold text-slate-200 outline-none cursor-pointer"
            >
              <option value="EN" className="bg-slate-900 text-white">EN</option>
              <option value="ES" className="bg-slate-900 text-white">ES</option>
              <option value="FR" className="bg-slate-900 text-white">FR</option>
              <option value="DE" className="bg-slate-900 text-white">DE</option>
            </select>
          </div>

          {/* Accessibility Toggle */}
          <button
            onClick={() => setShowAccessModal(!showAccessModal)}
            title="Accessibility Controls"
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors"
          >
            <Eye className="w-4 h-4 text-cyan-400" />
          </button>
        </div>
      </div>

      {/* Accessibility Controls Modal */}
      {showAccessModal && (
        <div className="absolute right-4 top-16 z-50 glass-panel p-4 w-72 border border-cyan-500/40 shadow-2xl bg-slate-950/95">
          <div className="flex justify-between items-center mb-3">
            <h4 className="text-sm font-bold text-cyan-400 flex items-center gap-2">
              <Eye className="w-4 h-4" /> Accessibility Modes
            </h4>
            <button onClick={() => setShowAccessModal(false)} className="text-slate-400 hover:text-white text-xs">✕</button>
          </div>
          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between p-2 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer">
              <span>High Contrast Theme</span>
              <input 
                type="checkbox"
                checked={accessibility.highContrast}
                onChange={(e) => setAccessibility(prev => ({ ...prev, highContrast: e.target.checked }))}
                className="accent-amber-400 w-4 h-4"
              />
            </label>

            <label className="flex items-center justify-between p-2 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer">
              <span>Large Text Scaling</span>
              <input 
                type="checkbox"
                checked={accessibility.largeText}
                onChange={(e) => setAccessibility(prev => ({ ...prev, largeText: e.target.checked }))}
                className="accent-amber-400 w-4 h-4"
              />
            </label>

            <label className="flex items-center justify-between p-2 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer">
              <span>Auto Speech Synthesis</span>
              <input 
                type="checkbox"
                checked={accessibility.autoSpeak}
                onChange={(e) => setAccessibility(prev => ({ ...prev, autoSpeak: e.target.checked }))}
                className="accent-amber-400 w-4 h-4"
              />
            </label>
          </div>
        </div>
      )}
    </header>
  );
};
