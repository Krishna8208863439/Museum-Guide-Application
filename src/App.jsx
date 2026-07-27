import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { HeaderNav } from './components/HeaderNav';
import { DashboardView } from './views/DashboardView';
import { ARScannerView } from './views/ARScannerView';
import { ThreeDModelViewer } from './views/ThreeDModelViewer';
import { VRTourView } from './views/VRTourView';
import { IndoorNavView } from './views/IndoorNavView';
import { AIAssistantView } from './views/AIAssistantView';
import { GamificationView } from './views/GamificationView';
import { CuratorDashboardView } from './views/CuratorDashboardView';

import { Volume2, VolumeX, Sparkles, X } from 'lucide-react';

const MainContent = () => {
  const { activeView, audioState, stopAudioGuide } = useApp();

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-950 text-slate-100">
      
      <div>
        {/* Navigation Header */}
        <HeaderNav />

        {/* Dynamic View Switcher */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6">
          {activeView === 'dashboard' && <DashboardView />}
          {activeView === 'ar-scanner' && <ARScannerView />}
          {activeView === '3d-viewer' && <ThreeDModelViewer />}
          {activeView === 'vr-tour' && <VRTourView />}
          {activeView === 'indoor-nav' && <IndoorNavView />}
          {activeView === 'ai-assistant' && <AIAssistantView />}
          {activeView === 'quizzes' && <GamificationView />}
          {activeView === 'curator-portal' && <CuratorDashboardView />}
        </main>
      </div>

      {/* Global Floating Audio Guide Narration Player Bar */}
      {audioState.isPlaying && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 max-w-lg w-[90%] glass-panel border-amber-500/50 p-3 shadow-2xl bg-slate-950/95 backdrop-blur-xl flex items-center justify-between gap-3 animate-fade-in">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400 flex items-center justify-center shrink-0">
            <Volume2 className="w-5 h-5 text-amber-400 animate-pulse" />
          </div>

          <div className="flex-1 space-y-0.5 overflow-hidden">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-bold text-amber-300 truncate">{audioState.title}</span>
              <span className="text-slate-400 font-mono">SPEECH TTS ACTIVE</span>
            </div>
            <p className="text-[10px] text-slate-300 truncate">{audioState.transcript}</p>
          </div>

          <button 
            onClick={stopAudioGuide}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200"
            title="Stop Audio"
          >
            <VolumeX className="w-4 h-4 text-rose-400" />
          </button>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-white/10 py-6 mt-12 bg-slate-950/80 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p>© 2026 ARMuse AI • Intelligent Augmented Reality Museum Guide Platform</p>
          <p className="text-slate-400">Powered by WebGL 3D • Web Speech API • ARCore/ARKit Spatial Twin Engine</p>
        </div>
      </footer>

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
